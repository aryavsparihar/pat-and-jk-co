import type { Metadata } from 'next'

import React from 'react'

import { venturesLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * Ventures, as in the founder's design (Ventures.html; his brief, section 5). Its sections are
 * edited in the admin (Website, Pages, "ventures").
 */
export default async function Page({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={venturesLayout} slug="ventures" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'ventures',
    '/ventures',
    'Ventures',
    'The ventures of PAT & J.K. Co., in the order they open. The first is Phulhaar Gallery, for fine art and craft.',
  )
}
