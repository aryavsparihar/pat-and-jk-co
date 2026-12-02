import type { AdminViewServerProps } from 'payload'
import React from 'react'

import { isSuperAdmin } from '@/access/roles'

import { WipePanel } from './WipePanel'

/**
 * Wipe test data (/admin/wipe-test-data): the one wipe before launch, run on the live server
 * (src/launch/wipeEndpoints.ts). Not in the navigation; super admins open it by its address.
 */
export const WipeView: React.FC<AdminViewServerProps> = ({ initPageResult }) => (
  <div className="gutter--left gutter--right" style={{ maxWidth: 820, padding: '2rem 0 4rem' }}>
    <h1>Wipe test data</h1>
    {isSuperAdmin(initPageResult.req.user) ? (
      <WipePanel />
    ) : (
      <p style={{ marginTop: '1rem' }}>Only a super admin can wipe the test data.</p>
    )}
  </div>
)

export default WipeView
