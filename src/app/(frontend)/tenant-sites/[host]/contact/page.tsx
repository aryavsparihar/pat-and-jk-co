import type { Metadata } from 'next'

import React from 'react'

import { contactLayout } from '@/blocks/house/layouts/pages'
import { HousePage, housePageMetadata } from '@/components/house/HousePage'
import { topicFor } from '@/contact/topics'

type Args = {
  params: Promise<{ host: string }>
  searchParams: Promise<{ about?: string | string[] }>
}

// A fresh form token for every visit
export const dynamic = 'force-dynamic'

/**
 * Contact, as in the founder's design (Contact.html; his brief, section 8): the addresses to
 * write to and the office, and the form whose subject decides which inbox a message reaches.
 * Its sections are edited in the admin (Website, Pages, "contact"). A link may choose the
 * subject for the visitor: /contact?about=working-for-pjk.
 */
export default async function ContactPage({ params, searchParams }: Args) {
  const { host } = await params
  const { about } = await searchParams
  const chosen = topicFor(Array.isArray(about) ? about[0] : about)?.value ?? ''
  return <HousePage about={chosen} host={host} layout={contactLayout} slug="contact" />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { host } = await params
  return housePageMetadata(
    host,
    'contact',
    '/contact',
    'Contact',
    'Write to PAT & J.K. Co. about the house, Phulhaar Gallery, or anything else. Every message is read and answered by a person.',
  )
}
