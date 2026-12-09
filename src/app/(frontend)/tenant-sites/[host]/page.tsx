import type { Metadata } from 'next'

import React from 'react'

import { homeLayout } from '@/blocks/house/layouts/home'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'

type Args = { params: Promise<{ host: string }> }

/**
 * Home, as the founder builds it in the admin (Website, Pages, "home"); its sections were his
 * design of 25 November 2026 (Main.html; his brief, section 3). The opening keeps the site's
 * first animation, which he asked to keep (Ticket #15, point 1): the monogram is wiped in like
 * ink, then the lines under it rise one after another (globals.css, .intro-mark and .intro-line).
 */
export default async function HomePage({ params }: Args) {
  const { host } = await params
  return <HousePage host={host} layout={homeLayout} slug="home" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'home',
    '/',
    'PAT & J.K. Co. | A House for Art and Craft',
    'A house for art and craft from Kathua, Jammu and Kashmir, in India’s far north. Its first venture is Phulhaar Gallery.',
  )
}
