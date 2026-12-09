'use client'

import { useRowLabel } from '@payloadcms/ui'
import React from 'react'

import { OTHER_ADDRESS, SITE_PAGES } from './chrome'

/**
 * What each collapsed row of the Header and Footer tabs is called in the admin: "About → About"
 * rather than "Link 01", so the founder can find a link without opening every row.
 */

const pageName = (page?: string | null, url?: string | null) =>
  page === OTHER_ADDRESS
    ? url || 'another address'
    : SITE_PAGES.find((p) => p.value === page)?.label

export const LinkRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ label?: string; page?: string; url?: string }>()
  const where = pageName(data?.page, data?.url)
  return (
    <span>
      {data?.label || `Link ${(rowNumber ?? 0) + 1}`}
      {where ? ` → ${where}` : ''}
    </span>
  )
}

export const ColumnRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ heading?: string; links?: unknown[] }>()
  const count = data?.links?.length ?? 0
  return (
    <span>
      {data?.heading || `Column ${(rowNumber ?? 0) + 1}`} ({count} {count === 1 ? 'link' : 'links'})
    </span>
  )
}

export const ContactRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ label?: string; value?: string }>()
  return (
    <span>
      {data?.label || `Line ${(rowNumber ?? 0) + 1}`}
      {data?.value ? `: ${data.value}` : ''}
    </span>
  )
}

/** A row of a page section (an item, card, venture or opening), named by its title */
export const TitleRowLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{ title?: string }>()
  return <span>{data?.title || `Item ${(rowNumber ?? 0) + 1}`}</span>
}
