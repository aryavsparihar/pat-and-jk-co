import type { Metadata } from 'next'

import React from 'react'

import { leadershipLayout } from '@/blocks/house/layouts/pages'
import { FOUNDER_NAME } from '@/components/house/founder'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * Leadership, as in the founder's design (Leadership.html; his brief, section 6). Its sections are
 * edited in the admin (Website, Pages, "leadership").
 */
export default async function Page({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={leadershipLayout} slug="leadership" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'leadership',
    '/leadership',
    'Leadership',
    `PAT & J.K. Co. is led from Kathua, in India’s far north, by its proprietor, ${FOUNDER_NAME}.`,
  )
}
