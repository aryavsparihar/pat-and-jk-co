import type { Metadata } from 'next'

import React from 'react'

import { collaborateLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * Work with us, still at /collaborate, which the agreements cite (the founder's design,
 * WorkWithUs.html; his brief, section 7): three ways to begin, what a trade account brings, the
 * four steps, the openings and where to write when unsure. Its sections are edited in the admin
 * (Website, Pages, "collaborate").
 */
export default async function CollaborateIndex({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={collaborateLayout} slug="collaborate" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'collaborate',
    '/collaborate',
    'Work with us',
    'Three ways to begin with PAT & J.K. Co.: as an artist, as a trade partner, or as a guest curator.',
  )
}
