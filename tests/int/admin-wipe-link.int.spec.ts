// @vitest-environment node
import { describe, expect, it } from 'vitest'

import { WipeNavLink } from '@/components/admin/WipeNavLink'

/*
 * The founder runs the wipe before launch himself (his email of 9 December 2026), so super admins
 * find it in the menu. Nobody else sees it; the page and its endpoint refuse them anyway.
 */
const link = (user: unknown) => WipeNavLink({ user } as never)

describe('the Wipe test data link', () => {
  it('shows for a super admin', () => {
    expect(link({ collection: 'users', roles: ['super-admin'] })).not.toBeNull()
  })

  it('is hidden from other staff, from members and when signed out', () => {
    expect(link({ collection: 'users', roles: ['editor'] })).toBeNull()
    expect(link({ collection: 'members', roles: ['super-admin'] })).toBeNull()
    expect(link(null)).toBeNull()
  })
})
