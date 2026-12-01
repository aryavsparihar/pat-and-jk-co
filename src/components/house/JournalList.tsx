'use client'

import React, { useState } from 'react'

type Entry = { id: number | string; categories: string[]; node: React.ReactNode }

/** The Journal's categories, in the founder's order (his brief, section 6) */
export const JOURNAL_CATEGORIES = [
  { slug: 'news', title: 'News' },
  { slug: 'artists', title: 'Artists' },
  { slug: 'notes', title: 'Notes' },
] as const

/**
 * Every entry, with All and a tab for each category above them. A category's tab appears as soon
 * as one entry is filed under it, and the row appears with the first such tab (the founder, 1
 * December 2026: they "should appear once a post in that category is added"). The page is the
 * same for everyone and stays cached; choosing a category only hides the others.
 */
export const JournalList: React.FC<{ entries: Entry[] }> = ({ entries }) => {
  const [chosen, setChosen] = useState<string | null>(null)
  const used = JOURNAL_CATEGORIES.filter((c) => entries.some((e) => e.categories.includes(c.slug)))
  const tabs = used.length > 0
  const shown = chosen ? entries.filter((e) => e.categories.includes(chosen)) : entries
  const tab = (slug: string | null, title: string) => (
    <li key={title}>
      <button
        aria-pressed={chosen === slug}
        className="house-small border-b border-transparent pb-1 transition-colors hover:border-[var(--gold)] aria-pressed:border-[var(--primary)] aria-pressed:text-[var(--primary)]"
        onClick={() => setChosen(slug)}
        type="button"
      >
        {title}
      </button>
    </li>
  )
  return (
    <>
      {tabs && (
        <ul aria-label="Categories" className="mb-7 flex flex-wrap gap-x-6 gap-y-2.5">
          {tab(null, 'All')}
          {used.map((c) => tab(c.slug, c.title))}
        </ul>
      )}
      {shown.length > 0 ? (
        <ul>
          {shown.map((entry) => (
            <li className="-mt-px" key={entry.id}>
              {entry.node}
            </li>
          ))}
        </ul>
      ) : (
        <p className="house-p">Nothing here yet.</p>
      )}
    </>
  )
}
