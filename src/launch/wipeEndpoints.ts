import type { Endpoint, PayloadRequest } from 'payload'

import { isSuperAdmin } from '@/access/roles'
import { refuse } from '@/security/refused'

import type { WipePlan } from './wipe'

/** What a super admin types to carry out the wipe */
export const WIPE_CONFIRM = 'WIPE'

/** The plan as the admin page shows it: the people by name and ID, the rest as counts */
export type WipeSummary = Pick<
  WipePlan,
  'keep' | 'keepUnmatched' | 'members' | 'keptMembers' | 'unlinked' | 'messagesKept'
> & {
  strayPictures: number
  strayIdentity: number
  helpTickets: number
}

const summarise = (plan: WipePlan): WipeSummary => ({
  keep: plan.keep,
  keepUnmatched: plan.keepUnmatched,
  members: plan.members,
  keptMembers: plan.keptMembers,
  unlinked: plan.unlinked,
  messagesKept: plan.messagesKept,
  strayPictures: plan.strayPictures.length,
  strayIdentity: plan.strayIdentity.documents.length + plan.strayIdentity.records.length,
  helpTickets: plan.helpTickets.length,
})

const sameIds = (a: number[], b: number[]) =>
  a.length === b.length && [...a].sort().every((id, i) => id === [...b].sort()[i])

const NOT_ALLOWED = 'Only a super admin can wipe the test data.'

/**
 * The wipe before launch, from the admin panel (src/launch/wipe.ts; docs/LAUNCH.md, section 9).
 * It runs on the live server because that is where the storage keys are: run from a computer,
 * the pictures and identity documents could not be deleted, since Vercel never hands out its
 * secret settings. Whom to keep is typed on the page, not written here, since the code is public
 * (Ticket #15, point 6, keeps one artist's account).
 *
 *   GET  /api/test-data-wipe?keep=a@b.c     what would go; only reads
 *   POST /api/test-data-wipe                { confirm: 'WIPE', keep, members, unlinked }: does it
 *
 * Super admins only, and refused attempts are logged. The POST names the people the admin was
 * shown; if anyone has appeared or gone since, nothing is deleted and the page asks to look
 * again. An address to keep that no account has stops it too, so a typing slip cannot delete the
 * person it was meant to keep. This is for the one wipe at launch, and comes out of the code once
 * it is done.
 */
export const wipeEndpoints: Endpoint[] = [
  {
    path: '/test-data-wipe',
    method: 'get',
    handler: async (req: PayloadRequest) => {
      if (!isSuperAdmin(req.user)) return refuse(req, NOT_ALLOWED)
      const keep = new URL(req.url ?? '', 'http://localhost').searchParams.get('keep') ?? ''
      const { planWipe } = await import('./wipe')
      return Response.json(summarise(await planWipe(req.payload, [keep])))
    },
  },
  {
    path: '/test-data-wipe',
    method: 'post',
    handler: async (req: PayloadRequest) => {
      if (!isSuperAdmin(req.user)) return refuse(req, NOT_ALLOWED)
      const body = (await req.json?.().catch(() => ({}))) as {
        confirm?: string
        keep?: string[]
        members?: number[]
        unlinked?: number[]
      }
      if (body?.confirm !== WIPE_CONFIRM)
        return Response.json({ message: `Type ${WIPE_CONFIRM} to confirm.` }, { status: 400 })

      const { planWipe, runWipe } = await import('./wipe')
      const plan = await planWipe(req.payload, Array.isArray(body.keep) ? body.keep : [])
      if (plan.keepUnmatched.length)
        return Response.json(
          {
            message: `No account has ${plan.keepUnmatched.join(', ')}. Nothing has been deleted. Check the addresses to keep.`,
          },
          { status: 400 },
        )
      if (
        !sameIds(
          plan.members.map((m) => m.id),
          body.members ?? [],
        ) ||
        !sameIds(
          plan.unlinked.map((a) => a.id),
          body.unlinked ?? [],
        )
      )
        return Response.json(
          {
            message:
              'The list has changed since this page was opened. Nothing has been deleted. Look at it again before wiping.',
          },
          { status: 409 },
        )

      const user = req.user as { id: number; email?: string }
      const result = await runWipe(req.payload, plan, { actor: user.id, email: user.email })
      return Response.json({ ok: result.failed.length === 0, ...result })
    },
  },
]
