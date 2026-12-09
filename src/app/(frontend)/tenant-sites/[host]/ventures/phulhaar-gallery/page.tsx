import type { Metadata } from 'next'

import React from 'react'

import { phulhaarLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * Phulhaar Gallery, as in the founder's design (Phulhaar.html; his brief, section 5), on
 * Phulhaar's own cream. There is no buying on PJK: buying, commissions, orders and provenance
 * questions go to phulhaar.com. Its sections are edited in the admin (Website, Pages,
 * "phulhaar-gallery"), and take the place of the venture page built from the Ventures collection
 * for this one venture.
 */
export default async function PhulhaarPage({ params }: Args) {
  const { host } = await params
  return (
    <HousePage background="phulhaar" host={host} layout={phulhaarLayout} slug="phulhaar-gallery" />
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'phulhaar-gallery',
    '/ventures/phulhaar-gallery',
    'Phulhaar Gallery by PJK',
    'Phulhaar is a gallery for fine art and craft, and the first venture of PAT & J.K. Co. Opening in early 2027 at phulhaar.com.',
  )
}
