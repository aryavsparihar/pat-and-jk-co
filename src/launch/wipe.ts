import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

import { deleteSealed } from '@/contact/store'
import { deleteHelpAttachments } from '@/help/attachments'
import { purgeKyc, purgeKycDocument } from '@/kyc/service'
import type { Application, HelpTicket, Member } from '@/payload-types'
import { normaliseEmail } from '@/security/constants'
import { logSecurityEvent } from '@/security/events'
import { execute } from '@/utilities/sql'

/**
 * The wipe before launch (the founder's brief of 25 November 2026, section 8: "Wipe all test data
 * before launch so that every ID starts fresh"), to the list he gave in Ticket #15, point 6, on
 * 3 December 2026. Unlike deleting someone (src/people/erase.ts), which keeps an emptied record so
 * their ID is never given again, this removes the rows outright: no test ID stays taken.
 *
 *   members         everyone, deleted applicants included, except the addresses on the keep list,
 *                   with their applications, pictures, identity and payout details, signed
 *                   agreements (files included), sessions and sign-in codes
 *   applications    every one not belonging to someone kept, those without an account included
 *                   (guest curators), with their sealed files
 *   pictures        every one not belonging to someone kept
 *   identity        every identity check and document, a kept person's too. A signed agreement
 *                   rests on the identity documents it was signed against, so it goes with them
 *   Help Center     every ticket, with its files
 *   counters        rate limits and unused sign-in codes
 *
 * Kept: everyone on the keep list with their account, applications and pictures; every contact
 * and enquiry message and every older form submission; staff accounts and their access requests;
 * the site's content and settings; and the security log, which is an audit record and records
 * this wipe itself.
 *
 * Nothing here runs by itself. In production it runs from the admin panel
 * (src/launch/wipeEndpoints.ts), where the storage keys are; src/scripts/test-data-wipe.ts does the
 * same from a terminal.
 */

export type WipePlan = {
  keep: string[]
  /** Addresses on the keep list that no account has: the wipe will not run while there are any */
  keepUnmatched: string[]
  members: { id: number; email: string | null; ids: string[]; applications: string[] }[]
  keptMembers: {
    id: number
    email: string | null
    ids: string[]
    applications: string[]
    pictures: number
    /** Whether they have an identity check or documents, which go all the same */
    identity: boolean
    /** Signed agreements, which go with the identity documents they rest on */
    agreements: number
  }[]
  /** Applications without an account (guest curators), and any left over from deleted accounts */
  unlinked: { id: number; reference: string; email: string | null }[]
  /** Pictures that belong to no one */
  strayPictures: number[]
  /** Identity documents and checks that belong to no one */
  strayIdentity: { documents: number[]; records: number[] }
  helpTickets: { id: number; ticket: string; memberCode: string | null }[]
  /** Never deleted; counted so the page can say so */
  messagesKept: { enquiries: number; formSubmissions: number }
}

export type WipeResult = {
  members: number
  applications: number
  pictures: number
  identity: number
  helpTickets: number
  failed: string[]
}

const all = { depth: 0, limit: 0, pagination: false, overrideAccess: true } as const
const quiet = { overrideAccess: true, context: { disableRevalidate: true, erasing: true } }

/** The keep list as typed: one address per line or comma, any case, each once */
export const parseKeep = (keepList: string[]) => [
  ...new Set(
    keepList
      .flatMap((line) => line.split(/[\s,;]+/))
      .map((e) => normaliseEmail(e))
      .filter(Boolean),
  ),
]

/** What a wipe would delete, and whom it keeps. Only reads. */
export const planWipe = async (payload: Payload, keepList: string[]): Promise<WipePlan> => {
  const keep = parseKeep(keepList)
  const kept = (email: string | null | undefined) =>
    Boolean(email && keep.includes(normaliseEmail(email)))

  const members = (await payload.find({ collection: 'members', ...all, showHiddenFields: true }))
    .docs as Member[]
  const applications = (
    await payload.find({ collection: 'applications', ...all, showHiddenFields: true })
  ).docs as Application[]
  const memberOf = (a: Application) => (typeof a.member === 'object' ? a.member?.id : a.member)
  const idsOf = (m: Member) => [m.artistId, m.partnerId].filter((v): v is string => Boolean(v))

  const pictures = await execute<{ id: number; owner_id: number | null }>(
    payload,
    sql`SELECT id, owner_id FROM portfolio_images`,
  )
  const identityRecords = await execute<{ id: number; member_id: number | null }>(
    payload,
    sql`SELECT id, member_id FROM kyc_records`,
  )
  const identityDocuments = await execute<{ id: number; member_id: number | null }>(
    payload,
    sql`SELECT id, member_id FROM kyc_documents`,
  )
  const identityOwners = new Set([...identityRecords, ...identityDocuments].map((r) => r.member_id))
  const agreements = await execute<{ member_id: number | null }>(
    payload,
    sql`SELECT member_id FROM agreement_executions`,
  )

  const plan: WipePlan = {
    keep,
    keepUnmatched: keep.filter(
      (e) => !members.some((m) => m.email && normaliseEmail(m.email) === e),
    ),
    members: [],
    keptMembers: [],
    unlinked: [],
    strayPictures: [],
    strayIdentity: { documents: [], records: [] },
    helpTickets: [],
    messagesKept: { enquiries: 0, formSubmissions: 0 },
  }
  const referencesOf = (id: number) =>
    applications.filter((a) => memberOf(a) === id).map((a) => a.reference)
  for (const m of members) {
    if (kept(m.email)) {
      plan.keptMembers.push({
        id: m.id,
        email: m.email ?? null,
        ids: idsOf(m),
        applications: referencesOf(m.id),
        pictures: pictures.filter((p) => p.owner_id === m.id).length,
        identity: identityOwners.has(m.id),
        agreements: agreements.filter((a) => a.member_id === m.id).length,
      })
      continue
    }
    plan.members.push({
      id: m.id,
      email: m.email ?? null,
      ids: idsOf(m),
      applications: referencesOf(m.id),
    })
  }
  const memberIds = new Set(members.map((m) => m.id))
  for (const a of applications) {
    const owner = memberOf(a)
    if (owner && memberIds.has(owner)) continue
    if (kept(a.curator?.email)) continue
    plan.unlinked.push({ id: a.id, reference: a.reference, email: a.curator?.email ?? null })
  }
  const stray = (row: { member_id: number | null }) =>
    !row.member_id || !memberIds.has(row.member_id)
  plan.strayPictures = pictures
    .filter((p) => !p.owner_id || !memberIds.has(p.owner_id))
    .map((p) => p.id)
  plan.strayIdentity = {
    documents: identityDocuments.filter(stray).map((d) => d.id),
    records: identityRecords.filter(stray).map((r) => r.id),
  }

  const tickets = (await payload.find({ collection: 'help-tickets', ...all })).docs as HelpTicket[]
  plan.helpTickets = tickets.map((t) => ({
    id: t.id,
    ticket: t.ticket,
    memberCode: t.memberCode ?? null,
  }))

  plan.messagesKept = {
    enquiries: (await payload.count({ collection: 'enquiries', overrideAccess: true })).totalDocs,
    formSubmissions: (await payload.count({ collection: 'form-submissions', overrideAccess: true }))
      .totalDocs,
  }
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
    identity: 0,
    helpTickets: 0,
    failed: [],
  }
  // A mistyped address would otherwise delete the very person it was meant to keep
  if (plan.keepUnmatched.length) {
    result.failed.push(`no account has ${plan.keepUnmatched.join(', ')}; nothing was deleted`)
    return result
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

  // A kept person keeps their account, applications and pictures, but not their identity check
  for (const m of plan.keptMembers)
    if (m.identity || m.agreements)
      await attempt(`identity check of ${m.ids.join(', ') || m.email}`, async () => {
        await purgeKyc(payload, {
          memberId: m.id,
          reason: 'every identity check removed before launch',
        })
        result.identity++
      })

  for (const a of plan.unlinked)
    await attempt(`application ${a.reference}`, async () => {
      const application = (await payload.findByID({
        collection: 'applications',
        id: a.id,
        depth: 0,
        overrideAccess: true,
        showHiddenFields: true,
      })) as Application
      if (application.curatorFiles?.length) await deleteSealed(application.curatorFiles)
      await payload.delete({ collection: 'applications', id: a.id, ...quiet })
      result.applications++
    })

  if (plan.strayPictures.length)
    await attempt('pictures that belong to no one', async () => {
      const removed = await payload.delete({
        collection: 'portfolio-images',
        where: { id: { in: plan.strayPictures } },
        ...quiet,
      })
      if (removed.errors.length) throw new Error(removed.errors[0]!.message)
      result.pictures += removed.docs.length
    })

  // Identity details with no account to purge them through
  for (const id of plan.strayIdentity.documents)
    await attempt(`identity document ${id}`, () => purgeKycDocument(payload, id))
  for (const id of plan.strayIdentity.records)
    await attempt(`identity check ${id}`, async () => {
      await payload.delete({ collection: 'kyc-records', id, ...quiet })
      result.identity++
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
      `application(s), ${result.pictures} picture(s), ${result.identity} identity check(s), ` +
      `${result.helpTickets} Help Center ticket(s); ${plan.keptMembers.length} member(s) kept, ` +
      `and every contact message and form submission` +
      (result.failed.length ? `; ${result.failed.length} failed` : ''),
  })
  return result
}
