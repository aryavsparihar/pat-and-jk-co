import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

import { deleteSealed } from '@/contact/store'
import { deleteHelpAttachments } from '@/help/attachments'
import { purgeKyc } from '@/kyc/service'
import type { Application, Enquiry, HelpTicket, Member } from '@/payload-types'
import { normaliseEmail } from '@/security/constants'
import { logSecurityEvent } from '@/security/events'
import { execute } from '@/utilities/sql'

/**
 * The wipe before launch (the founder's brief of 25 November 2026, section 8: "Wipe all test data
 * before launch so that every ID starts fresh"). Unlike deleting someone (src/people/erase.ts),
 * which keeps an emptied record so their ID is never given again, this removes the rows outright:
 * no test ID stays taken.
 *
 * Everything that came from people goes, except what belongs to an address on the keep list:
 *
 *   members         with their applications, pictures, identity and payout details, signed
 *                   agreements (files included), sessions and sign-in codes
 *   guest curators  their applications and sealed files
 *   messages        contact and enquiry messages with their files, Help Center tickets with
 *                   theirs (a ticket is kept when its member ID belongs to someone kept), and the
 *                   older form submissions
 *   counters        rate limits and unused sign-in codes
 *
 * Kept: staff accounts and their access requests, the site's content and settings, and the
 * security log, which is an audit record and records this wipe itself.
 *
 * Nothing here runs by itself. src/scripts/test-data-wipe.ts shows the plan, and deletes only
 * with --apply and a typed confirmation, after the list has been agreed. In production it runs
 * from the admin panel instead (src/launch/wipeEndpoints.ts), where the storage keys are.
 */

export type WipePlan = {
  keep: string[]
  members: { id: number; email: string | null; ids: string[]; applications: string[] }[]
  keptMembers: { id: number; email: string | null; ids: string[] }[]
  curators: { id: number; reference: string; email: string | null }[]
  enquiries: { id: number; email: string | null }[]
  helpTickets: { id: number; ticket: string; memberCode: string | null }[]
  formSubmissions: number[]
}

export type WipeResult = {
  members: number
  applications: number
  pictures: number
  enquiries: number
  helpTickets: number
  formSubmissions: number
  failed: string[]
}

const all = { depth: 0, limit: 0, pagination: false, overrideAccess: true } as const
const quiet = { overrideAccess: true, context: { disableRevalidate: true, erasing: true } }

/** What a wipe would delete, and whom it keeps. Only reads. */
export const planWipe = async (payload: Payload, keepList: string[]): Promise<WipePlan> => {
  const keep = [...new Set(keepList.map((e) => normaliseEmail(e)).filter(Boolean))]
  const kept = (email: string | null | undefined) =>
    Boolean(email && keep.includes(normaliseEmail(email)))

  const members = (await payload.find({ collection: 'members', ...all, showHiddenFields: true }))
    .docs as Member[]
  const applications = (
    await payload.find({ collection: 'applications', ...all, showHiddenFields: true })
  ).docs as Application[]
  const memberOf = (a: Application) => (typeof a.member === 'object' ? a.member?.id : a.member)
  const idsOf = (m: Member) => [m.artistId, m.partnerId].filter((v): v is string => Boolean(v))

  const plan: WipePlan = {
    keep,
    members: [],
    keptMembers: [],
    curators: [],
    enquiries: [],
    helpTickets: [],
    formSubmissions: [],
  }
  for (const m of members) {
    if (kept(m.email)) {
      plan.keptMembers.push({ id: m.id, email: m.email ?? null, ids: idsOf(m) })
      continue
    }
    plan.members.push({
      id: m.id,
      email: m.email ?? null,
      ids: idsOf(m),
      applications: applications.filter((a) => memberOf(a) === m.id).map((a) => a.reference),
    })
  }
  for (const a of applications)
    if (a.type === 'curator' && !memberOf(a) && !kept(a.curator?.email))
      plan.curators.push({ id: a.id, reference: a.reference, email: a.curator?.email ?? null })

  const enquiries = (await payload.find({ collection: 'enquiries', ...all })).docs as Enquiry[]
  for (const e of enquiries)
    if (!kept(e.email)) plan.enquiries.push({ id: e.id, email: e.email ?? null })

  const keptIds = new Set(plan.keptMembers.flatMap((m) => m.ids))
  const tickets = (await payload.find({ collection: 'help-tickets', ...all })).docs as HelpTicket[]
  for (const t of tickets)
    if (!t.memberCode || !keptIds.has(t.memberCode.toUpperCase()))
      plan.helpTickets.push({ id: t.id, ticket: t.ticket, memberCode: t.memberCode ?? null })

  // The older form builder's submissions: kept when any answer is a kept address
  const submissions = await execute<{ id: number; emails: string[] | null }>(
    payload,
    sql`SELECT s.id, array_agg(d.value) FILTER (WHERE d.value LIKE '%@%') AS emails
        FROM form_submissions s
        LEFT JOIN form_submissions_submission_data d ON d._parent_id = s.id
        GROUP BY s.id`,
  )
  for (const s of submissions)
    if (!(s.emails ?? []).some((e) => kept(e))) plan.formSubmissions.push(s.id)

  return plan
}

/** One member, with everything of theirs; files before rows, as the KYC purge does */
const wipeMember = async (payload: Payload, memberId: number, email: string | null) => {
  await purgeKyc(payload, { memberId, reason: 'test data wiped before launch' })
  const removed = await payload.delete({
    collection: 'applications',
    where: { member: { equals: memberId } },
    ...quiet,
  })
  if (removed.errors.length) throw new Error(removed.errors[0]!.message)
  // Application pictures and the profile portrait alike belong to their owner
  const pictures = await payload.delete({
    collection: 'portfolio-images',
    where: { owner: { equals: memberId } },
    ...quiet,
  })
  if (pictures.errors.length) throw new Error(pictures.errors[0]!.message)
  await execute(payload, sql`DELETE FROM member_sessions WHERE member_id = ${memberId}`)
  if (email) await execute(payload, sql`DELETE FROM login_challenges WHERE email = ${email}`)
  await payload.delete({ collection: 'members', id: memberId, ...quiet })
  return { applications: removed.docs.length, pictures: pictures.docs.length }
}

/** Carries out a plan from planWipe. One failure is reported and the rest carries on. */
export const runWipe = async (
  payload: Payload,
  plan: WipePlan,
  /** The super admin who ran it from the admin panel; none when run from a terminal */
  by: { actor?: number; email?: string } = {},
): Promise<WipeResult> => {
  const result: WipeResult = {
    members: 0,
    applications: 0,
    pictures: 0,
    enquiries: 0,
    helpTickets: 0,
    formSubmissions: 0,
    failed: [],
  }
  const attempt = async (label: string, work: () => Promise<void>) => {
    try {
      await work()
    } catch (error) {
      result.failed.push(`${label}: ${(error as Error).message}`)
    }
  }

  for (const m of plan.members)
    await attempt(`member ${m.ids.join(', ') || m.id}`, async () => {
      const done = await wipeMember(payload, m.id, m.email)
      result.members++
      result.applications += done.applications
      result.pictures += done.pictures
    })

  for (const c of plan.curators)
    await attempt(`curator ${c.reference}`, async () => {
      const application = (await payload.findByID({
        collection: 'applications',
        id: c.id,
        depth: 0,
        overrideAccess: true,
        showHiddenFields: true,
      })) as Application
      if (application.curatorFiles?.length) await deleteSealed(application.curatorFiles)
      await payload.delete({ collection: 'applications', id: c.id, ...quiet })
      result.applications++
    })

  for (const e of plan.enquiries)
    await attempt(`message ${e.id}`, async () => {
      const enquiry = (await payload.findByID({
        collection: 'enquiries',
        id: e.id,
        depth: 0,
        overrideAccess: true,
        showHiddenFields: true,
      })) as Enquiry
      if (enquiry.attachments?.length) await deleteSealed(enquiry.attachments)
      await payload.delete({ collection: 'enquiries', id: e.id, ...quiet })
      result.enquiries++
    })

  for (const t of plan.helpTickets)
    await attempt(`ticket ${t.ticket}`, async () => {
      const ticket = (await payload.findByID({
        collection: 'help-tickets',
        id: t.id,
        depth: 0,
        overrideAccess: true,
        showHiddenFields: true,
      })) as HelpTicket
      if (ticket.attachments?.length) await deleteHelpAttachments(ticket.attachments)
      await payload.delete({ collection: 'help-tickets', id: t.id, ...quiet })
      result.helpTickets++
    })

  if (plan.formSubmissions.length)
    await attempt('older form submissions', async () => {
      await payload.delete({
        collection: 'form-submissions',
        where: { id: { in: plan.formSubmissions } },
        ...quiet,
      })
      result.formSubmissions = plan.formSubmissions.length
    })

  // Counters and unused codes say nothing worth keeping; a kept person's codes stay
  await attempt('counters', async () => {
    await execute(payload, sql`DELETE FROM rate_limits`)
    const keptEmails = plan.keep.length ? plan.keep : ['']
    await execute(
      payload,
      sql`DELETE FROM login_challenges WHERE email NOT IN (${sql.join(
        keptEmails.map((e) => sql`${e}`),
        sql`, `,
      )})`,
    )
  })

  await logSecurityEvent(payload, {
    event: 'record-deleted',
    subject: 'test data',
    actor: by.actor ?? null,
    email: by.email,
    detail:
      `Test data wiped before launch: ${result.members} member(s), ${result.applications} ` +
      `application(s), ${result.pictures} picture(s), ${result.enquiries} message(s), ` +
      `${result.helpTickets} Help Center ticket(s), ${result.formSubmissions} older form ` +
      `submission(s); ${plan.keptMembers.length} member(s) kept` +
      (result.failed.length ? `; ${result.failed.length} failed` : ''),
  })
  return result
}
