import type { AdminViewServerProps } from 'payload'
import Link from 'next/link'
import React from 'react'

import { isSuperAdmin } from '@/access/roles'

type Section = { title: string; steps: string[] }

/*
 * The founder edits the whole site himself from December 2026 (his email of 9 December). This
 * says, in the panel's own words, where each thing is and how it is done.
 */
const sections: Section[] = [
  {
    title: 'Changing what a page says',
    steps: [
      'Open Website → Pages and choose the page. Home is the page called “home”; Work with us is “collaborate”.',
      'The page is a list of sections, from the top of the page to the bottom. Each closed bar names its kind and its heading, such as “03 Letter · From the proprietor”.',
      'Click a bar to open the section, and change its wording.',
      'Your changes save as a draft as you type, and only signed-in staff can see a draft. Press Publish changes to put them on the website. They show within seconds.',
      'The eye button at the top shows the page as it will look, before you publish.',
    ],
  },
  {
    title: 'Bold, fonts, colours and pictures in text',
    steps: [
      'Select some words in a text box, and a small toolbar appears. B is bold, I is italic, U is underlined, and the chain makes a link.',
      'The type menu in the toolbar sets the face (Cormorant, EB Garamond, Marcellus, or spaced small capitals), the size (larger or smaller) and the ink (house green, gold, Phulhaar rose or soft grey-green).',
      'The toolbar above the box adds headings, lists and alignment. Its + button puts in a picture from Media.',
    ],
  },
  {
    title: 'Adding, moving and removing sections',
    steps: [
      'Press “Add Section” under the last section, and choose a kind. Each kind is drawn as the November pages are: a page opening, text, a numbered list, a feature with a picture, the letter, a person, cards, Journal entries, the ventures, openings, contact details and the form, a picture, and a venture’s opening.',
      'Drag a section by the handle on its left to move it up or down.',
      'The ⋯ menu on a section copies it or removes it. Nothing is lost until you publish, and every published version is kept.',
    ],
  },
  {
    title: 'The thread, colours and link names',
    steps: [
      'Every section has “Thread, background and link name” at its foot.',
      'Untick the garland thread to take away the line of beads above the section.',
      'Choose its background: ivory, linen, Phulhaar cream with a gold rule, white, or house green with light text. Cards each have their own.',
      'Give the section a link name, such as trade, and a link to /collaborate#trade will open the page at that section.',
      'The whole page’s background is in the column on the right of the page, under Page background.',
    ],
  },
  {
    title: 'A new page',
    steps: [
      'In Website → Pages, press Create new. Give it a title and an address (its slug, such as exhibitions for /exhibitions), then add its sections and publish.',
      'To put it in the menu, open Site settings → Header and add a link to it. The footer’s links are under Site settings → Footer.',
    ],
  },
  {
    title: 'The header, the footer and the ornament',
    steps: [
      'Site settings → Header holds the menu’s links, in order, and the address shown at the foot of the phone menu.',
      'Site settings → Footer holds everything in the green footer: the line about the house, the office, the link columns, Get in touch and the links at the very bottom.',
      'Ornament above the footer is the small mark between two gold lines. Choose the flowered P, the garland thread, a picture of your own, or nothing. Under Shown on, choose every page, only some, or every page except some.',
    ],
  },
  {
    title: 'The application pages',
    steps: [
      'Site settings → Applications opens and closes applications from artists and trade partners, and holds the note shown while they are closed.',
      'Background of each application page sets the colour behind the artists’, trade partners’ and guest curators’ forms.',
    ],
  },
  {
    title: 'Publishing later, or undoing',
    steps: [
      'Beside Publish changes, the arrow offers Schedule publish, to put the changes on the website at a time you choose.',
      'The Versions tab at the top of a page keeps every version. Open an earlier one and press Restore to bring it back.',
    ],
  },
  {
    title: 'The Journal and photographs',
    steps: [
      'Write and publish Journal entries under Website → Journal. The newest appears on the home page by itself.',
      'Upload pictures under Website → Media, or from the section you are editing. Always fill in Alt text: one short sentence describing the picture, for people who cannot see it.',
      'Large photographs are fine. The site makes its own smaller copies.',
    ],
  },
  {
    title: 'Messages from the website',
    steps: [
      'Every message sent from the contact page is under Enquiries → Contact messages, and was also emailed to the inbox it names, so it can be answered with Reply. Set it to Resolved once it is dealt with.',
      'Help Center tickets are under Enquiries → Help Center tickets.',
    ],
  },
  {
    title: 'The people who can sign in',
    steps: [
      'Only @pjk.co.in addresses can have an account, and every sign-in needs a one-time code emailed to that address.',
      'Someone new should go to /admin-access and press “Request access”.',
      'Their request appears under Administration → Access requests. Setting it to “Approved” creates their account and emails them a link to choose a password.',
      'To stop someone signing in, set their account to “Suspended” under Administration → Users. Nothing they made is lost.',
    ],
  },
]

const wipe: Section = {
  title: 'Wiping the test data',
  steps: [
    'Before launch, the test members, applications, pictures, identity checks and Help Center tickets are wiped once, by a super admin, so every ID starts fresh.',
    'Open Wipe test data in the menu. Name anyone to keep, and it lists what will be deleted before anything is. Type WIPE to go ahead.',
    'The wipe cannot be undone. The pages, the Journal, Site settings, contact messages and staff accounts are not touched.',
  ],
}

const List: React.FC<{ section: Section }> = ({ section }) => (
  <section style={{ marginBottom: '2.25rem' }}>
    <h2 style={{ marginBottom: '0.75rem' }}>{section.title}</h2>
    <ol style={{ paddingLeft: '1.25rem', lineHeight: 1.7 }}>
      {section.steps.map((step) => (
        <li key={step} style={{ marginBottom: '0.35rem' }}>
          {step}
        </li>
      ))}
    </ol>
  </section>
)

/** A plain-language guide, inside the panel itself, at /admin/guide */
export const GuideView: React.FC<AdminViewServerProps> = ({ initPageResult }) => (
  <div className="gutter--left gutter--right" style={{ maxWidth: 820, padding: '2rem 0 4rem' }}>
    <h1>How to use this panel</h1>
    <p style={{ opacity: 0.75, marginTop: '0.5rem', marginBottom: '2rem' }}>
      Everything on the website is edited here: every page, the header and the footer. Changes you
      publish appear on the live site within seconds. Nothing needs to be rebuilt, and no code has
      to change.
    </p>

    {sections.map((section) => (
      <List key={section.title} section={section} />
    ))}
    {isSuperAdmin(initPageResult.req.user) && (
      <>
        <List section={wipe} />
        <p style={{ marginTop: '-1.5rem', marginBottom: '2.25rem' }}>
          <Link href="/admin/wipe-test-data">Open Wipe test data</Link>
        </p>
      </>
    )}

    <p style={{ opacity: 0.75 }}>
      Stuck, or something looks wrong? Tell the technical director rather than experimenting on the
      live site. Every published version is kept, so a page can always be put back.
    </p>
  </div>
)

export default GuideView
