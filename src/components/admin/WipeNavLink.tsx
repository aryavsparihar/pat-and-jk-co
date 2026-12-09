import type { ServerProps } from 'payload'
import Link from 'next/link'
import React from 'react'

import { isSuperAdmin } from '@/access/roles'

/**
 * Adds "Wipe test data" to the admin sidebar, for super admins only (the founder, 9 December
 * 2026: he runs the wipe himself). Anyone else still cannot open or run it.
 */
export const WipeNavLink: React.FC<ServerProps> = ({ user }) =>
  isSuperAdmin(user) ? (
    <Link
      className="nav__link"
      href="/admin/wipe-test-data"
      style={{ marginTop: 'calc(var(--base) * 0.5)' }}
    >
      <span className="nav__link-label">Wipe test data</span>
    </Link>
  ) : null

export default WipeNavLink
