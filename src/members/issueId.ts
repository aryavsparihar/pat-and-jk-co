import type { Payload } from 'payload'

import type { Member } from '@/payload-types'
import { logSecurityEvent } from '@/security/events'

import { memberIdForReference, newMemberId, type MemberKind } from './ids'

/**
 * Member IDs (AT-, PT-) are issued once, when the agreement is signed (founder's brief of 25
 * November 2026, section 11), and never by hand: the Members collection refuses any change to an
 * ID that does not come through here (context.issuingMemberId).
 *
 * Approval no longer issues one. Between approval and signing the applicant is known by their
 * application number (AA-, PA-), confirms who they are, and waits for the team to check it. The
 * ID they will be given carries the same five characters (AA-7K3Q9, then AT-7K3Q9), so the approval
 * email can tell them what it will be (the founder, 1 December 2026).
 */

export const idFieldOf = (kind: MemberKind) => (kind === 'artist' ? 'artistId' : 'partnerId')

/**
 * Draws a new random member ID of a kind (AT-X63G8) that no one has, deleted people included.
 * With 20 million IDs of each kind a clash is rare; ten in a row means something is wrong, so it
 * stops rather than loop. The unique index on the column is the final word if two are drawn at
 * once: issueMemberId tries again.
 */
export const nextMemberId = async (payload: Payload, kind: MemberKind): Promise<string> => {
  for (let attempt = 0; attempt < 10; attempt++) {
    const candidate = newMemberId(kind)
    if (await memberIdFree(payload, kind, candidate)) return candidate
  }
  throw new Error(`Could not find an unused ${kind} member ID`)
}

const memberIdFree = async (payload: Payload, kind: MemberKind, id: string): Promise<boolean> => {
  const taken = await payload.count({
    collection: 'members',
    where: { [idFieldOf(kind)]: { equals: id } },
    overrideAccess: true,
  })
  return taken.totalDocs === 0
}

/**
 * The ID an approved applicant will be given on signing: their application number's, if no one
 * has it (AA-7K3Q9, then AT-7K3Q9). Null when there is none to promise: an application number of
 * the older format, or one whose ID someone already holds, gets a random ID on signing instead.
 */
export const memberIdToIssue = async (
  payload: Payload,
  kind: MemberKind,
  reference: string | null | undefined,
): Promise<string | null> => {
  const id = memberIdForReference(kind, reference)
  return id && (await memberIdFree(payload, kind, id)) ? id : null
}

/**
 * Gives the member their ID of this kind, if they have none yet, and returns it. Someone who
 * already has one (an artist signing again after a new agreement version) keeps it. Labels their
 * identity record with it and logs the issue.
 */
export const issueMemberId = async (
  payload: Payload,
  member: Member,
  kind: MemberKind,
  { reference }: { reference?: string | null } = {},
): Promise<{ id: string; member: Member; issued: boolean }> => {
  const field = idFieldOf(kind)
  if (member[field]) return { id: member[field]!, member, issued: false }

  // The application number's own ID first, as the approval email promised; a random one only if
  // that is taken, or was drawn by someone else in the same moment
  const promised = await memberIdToIssue(payload, kind, reference)
  for (let attempt = 0; ; attempt++) {
    const candidate = attempt === 0 && promised ? promised : await nextMemberId(payload, kind)
    try {
      const updated = await payload.update({
        collection: 'members',
        id: member.id,
        data: { [field]: candidate },
        overrideAccess: true,
        context: { issuingMemberId: field, disableRevalidate: true },
      })
      const { labelKycRecord } = await import('@/kyc/service')
      await labelKycRecord(payload, updated)
      await logSecurityEvent(payload, {
        event: 'member-id-issued',
        email: updated.email,
        subject: candidate,
        detail: reference ? `${reference}, on signing the agreement` : 'On signing the agreement',
      })
      return { id: candidate, member: updated, issued: true }
    } catch (error) {
      // Drawn by someone else in the same moment: draw again
      if (attempt < 4 && /unique|duplicate/i.test(String((error as Error)?.message))) continue
      throw error
    }
  }
}
