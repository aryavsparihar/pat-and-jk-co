import type { Metadata } from 'next'

import React from 'react'

import { aboutLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * About, as in the founder's design (About.html; his brief, section 4). Its sections are edited in
 * the admin (Website, Pages, "about").
 */
export default async function Page({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={aboutLayout} slug="about" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'about',
    '/about',
    'About',
    'A house in Kathua, in India’s far north, for ventures in art and craft, and for the people whose work they carry.',
  )
}
