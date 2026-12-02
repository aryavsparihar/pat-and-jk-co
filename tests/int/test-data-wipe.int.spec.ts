// @vitest-environment node
import { sql } from '@payloadcms/db-postgres'
import { getPayload, type Payload } from 'payload'
import sharp from 'sharp'
import config from '@/payload.config'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { planWipe, runWipe } from '@/launch/wipe'
import { wipeEndpoints } from '@/launch/wipeEndpoints'
import { ensureApplication } from '@/members/accounts'
import { newApplicationReference } from '@/members/ids'
import { ingestPortfolioImage } from '@/members/portfolio'
import { createSession } from '@/security/memberSession'
import { execute } from '@/utilities/sql'

import { openApplicationsForTests } from '../helpers/applicationsOpen'

/*
 * The wipe before launch removes test people outright, with everything of theirs, so no test ID
 * stays taken; anyone on the keep list is left exactly as they were. Everyone here is made up
 * (@wipe.example.test), and the wipe is planned with only them in view.
 */

let payload: Payload
let closeApplications: () => Promise<void>
const DOMAIN = '@wipe.example.test'
const unique = (label: string) => `${label}-${Math.random().toString(36).slice(2, 10)}${DOMAIN}`
const ours = <T extends { email?: string | null }>(rows: T[]) =>
  rows.filter((r) => r.email?.endsWith(DOMAIN))

const picture = () =>
  sharp({ create: { width: 900, height: 700, channels: 3, background: { r: 40, g: 90, b: 60 } } })
    .jpeg()
    .toBuffer()

const count = async (table: string, where: ReturnType<typeof sql>) =>
  Number(
    (
      await execute<{ n: string }>(
        payload,
        sql`SELECT count(*) AS n FROM ${sql.raw(table)} WHERE ${where}`,
      )
    )[0]?.n ?? 0,
  )

const cleanup = async () => {
  const like = `%${DOMAIN}`
  await execute(payload, sql`DELETE FROM applications WHERE curator_email LIKE ${like}`)
  await execute(payload, sql`DELETE FROM enquiries WHERE email LIKE ${like}`)
  await execute(payload, sql`DELETE FROM help_tickets WHERE member_code LIKE 'AT-WIP%'`)
  await execute(
    payload,
    sql`DELETE FROM applications WHERE member_id IN (SELECT id FROM members WHERE email LIKE ${like})`,
  )
  await execute(
    payload,
    sql`DELETE FROM portfolio_images WHERE owner_id IN (SELECT id FROM members WHERE email LIKE ${like})`,
  )
  await execute(
    payload,
    sql`DELETE FROM member_sessions WHERE member_id IN (SELECT id FROM members WHERE email LIKE ${like})`,
  )
  await execute(payload, sql`DELETE FROM members WHERE email LIKE ${like}`)
}

beforeAll(async () => {
  payload = await getPayload({ config: await config })
  await cleanup()
  closeApplications = await openApplicationsForTests(payload)
})

afterAll(async () => {
  await cleanup()
  await closeApplications()
})

describe('the wipe before launch', () => {
  it('removes a test person with everything of theirs, and leaves a kept person as they were', async () => {
    const testEmail = unique('tester')
    const keptEmail = unique('real')
    const tester = await ensureApplication(payload, { email: testEmail, type: 'artist' })
    const real = await ensureApplication(payload, { email: keptEmail, type: 'artist' })
    await execute(
      payload,
      sql`UPDATE members SET artist_id = 'AT-WIPE2' WHERE id = ${real.member.id}`,
    )
    const testPicture = await ingestPortfolioImage(payload, tester.member, await picture())
    const realPicture = await ingestPortfolioImage(payload, real.member, await picture())
    await createSession(payload, { memberId: tester.member.id })
    await execute(
      payload,
      sql`INSERT INTO applications (reference, type, stage, curator_email, created_at, updated_at)
          VALUES (${newApplicationReference('curator')}, 'curator', 'submitted', ${unique('curator')}, now(), now())`,
    )
    for (const email of [testEmail, keptEmail])
      await execute(
        payload,
        sql`INSERT INTO enquiries (name, email, topic, inbox, message, status, created_at, updated_at)
            VALUES ('A made-up sender', ${email}, 'general', 'business', 'Hello', 'active', now(), now())`,
      )
    for (const code of ['AT-WIPE1', 'AT-WIPE2'])
      await execute(
        payload,
        sql`INSERT INTO help_tickets (ticket, request_type, nature, member_code, status, created_at, updated_at)
            VALUES (${code.slice(-5)}, 'artist', 'technical', ${code}, 'active', now(), now())`,
      )

    const plan = await planWipe(payload, [keptEmail.toUpperCase()])
    // Only this test's people are wiped: everything else in the database is kept
    const mine = (email: string | null) => Boolean(email?.endsWith(DOMAIN))
    plan.members = plan.members.filter((m) => mine(m.email))
    plan.curators = plan.curators.filter((c) => mine(c.email))
    plan.enquiries = plan.enquiries.filter((e) => mine(e.email))
    plan.helpTickets = plan.helpTickets.filter((t) => t.memberCode?.startsWith('AT-WIP'))
    plan.formSubmissions = []

    expect(plan.members.map((m) => m.email)).toEqual([testEmail])
    expect(ours(plan.keptMembers).map((m) => m.email)).toEqual([keptEmail])
    expect(plan.curators).toHaveLength(1)
    expect(plan.enquiries.map((e) => e.email)).toEqual([testEmail])
    expect(plan.helpTickets.map((t) => t.memberCode)).toEqual(['AT-WIPE1'])

    const result = await runWipe(payload, plan)
    expect(result.failed).toEqual([])
    expect(result.members).toBe(1)

    // The test person is gone, row and all
    expect(await count('members', sql`id = ${tester.member.id}`)).toBe(0)
    expect(await count('applications', sql`id = ${tester.application.id}`)).toBe(0)
    expect(await count('portfolio_images', sql`id = ${testPicture.id}`)).toBe(0)
    expect(await count('member_sessions', sql`member_id = ${tester.member.id}`)).toBe(0)
    expect(await count('applications', sql`curator_email LIKE ${`curator-%${DOMAIN}`}`)).toBe(0)
    expect(await count('enquiries', sql`email = ${testEmail}`)).toBe(0)
    expect(await count('help_tickets', sql`member_code = 'AT-WIPE1'`)).toBe(0)

    // The kept person is untouched
    expect(await count('members', sql`id = ${real.member.id}`)).toBe(1)
    expect(await count('applications', sql`id = ${real.application.id}`)).toBe(1)
    expect(await count('portfolio_images', sql`id = ${realPicture.id}`)).toBe(1)
    expect(await count('enquiries', sql`email = ${keptEmail}`)).toBe(1)
    expect(await count('help_tickets', sql`member_code = 'AT-WIPE2'`)).toBe(1)

    // And the security log says what happened
    const logged = await payload.find({
      collection: 'security-events',
      where: { subject: { equals: 'test data' } },
      sort: '-createdAt',
      limit: 1,
      overrideAccess: true,
    })
    expect(logged.docs[0]?.detail).toMatch(/^Test data wiped before launch: 1 member/)
  })
})

/*
 * The admin panel's way in (src/launch/wipeEndpoints.ts). Only its refusals are run here: a wipe
 * that went through would empty the test database every other test file shares, and what it
 * deletes is the wipe above.
 */
describe('the wipe from the admin panel', () => {
  const [view, carryOut] = wipeEndpoints
  const request = (roles: string[] | null, body: unknown = {}) =>
    ({
      payload,
      user: roles ? { email: 'admin@wipe.example.test', collection: 'users', roles } : null,
      headers: new Headers(),
      url: 'http://localhost:3000/api/test-data-wipe',
      method: 'POST',
      json: async () => body,
    }) as never

  it('is refused to anyone but a super admin', async () => {
    for (const roles of [null, ['editor'], ['admin']]) {
      expect((await view!.handler(request(roles))).status).toBe(403)
      expect((await carryOut!.handler(request(roles, { confirm: 'WIPE' }))).status).toBe(403)
    }
  })

  it('shows a super admin the plan, and deletes nothing without WIPE typed', async () => {
    const shown = await view!.handler(request(['super-admin']))
    expect(shown.status).toBe(200)
    const plan = (await shown.json()) as { members: { id: number }[]; curators: { id: number }[] }
    expect(Array.isArray(plan.members) && Array.isArray(plan.curators)).toBe(true)

    const unconfirmed = await carryOut!.handler(
      request(['super-admin'], {
        confirm: 'wipe',
        members: plan.members.map((m) => m.id),
        curators: plan.curators.map((c) => c.id),
      }),
    )
    expect(unconfirmed.status).toBe(400)
  })

  it('deletes nothing when the list has changed since it was shown', async () => {
    const before = await count('members', sql`true`)
    const stale = await carryOut!.handler(
      request(['super-admin'], { confirm: 'WIPE', members: [-1], curators: [] }),
    )
    expect(stale.status).toBe(409)
    expect(await count('members', sql`true`)).toBe(before)
  })
})
