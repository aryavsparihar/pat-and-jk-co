import type { Metadata } from 'next'

import React from 'react'

import { journalLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * The Journal, as in the founder's design (Journal.html; his brief, section 6). Posts stay in
 * Journal in the admin. Its sections are edited in the admin (Website, Pages, "journal").
 */
export default async function Page({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={journalLayout} slug="journal" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'journal',
    '/journal',
    'Journal',
    'News and notes from the house, and from the artists and ventures it works with.',
  )
}
