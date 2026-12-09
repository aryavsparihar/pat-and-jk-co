'use client'

import { useRowLabel } from '@payloadcms/ui'
import React from 'react'

/** The admin's name for each kind of section (src/blocks/house/config.ts) */
const KINDS: Record<string, string> = {
  houseOpening: 'Home opening',
  houseTitle: 'Page opening',
  houseVentureOpening: 'Venture opening',
  houseText: 'Text',
  houseRows: 'Numbered list',
  houseFeature: 'Feature with picture',
  houseLetter: 'Letter',
  housePerson: 'Person',
  houseCards: 'Cards',
  houseJournal: 'Journal entries',
  houseVentures: 'Ventures list',
  houseOpenings: 'Openings',
  houseContact: 'Contact details and form',
  housePicture: 'Picture',
}

/**
 * What each section of a page is called in the admin while it is closed: its number, its kind,
 * and its label or heading ("03 Letter · From the proprietor"), so the founder can find one
 * without opening them all.
 */
export const SectionLabel: React.FC = () => {
  const { data, rowNumber } = useRowLabel<{
    blockType?: string
    label?: string
    heading?: string
    title?: string
    name?: string
  }>()
  const name = data?.label || data?.heading?.split('\n')[0] || data?.title || data?.name
  return (
    <span>
      <span style={{ opacity: 0.55, marginRight: '0.6em' }}>
        {String((rowNumber ?? 0) + 1).padStart(2, '0')}
      </span>
      <strong>{KINDS[data?.blockType ?? ''] ?? 'Section'}</strong>
      {name ? ` · ${name}` : ''}
    </span>
  )
}
