import type { Page } from '@/payload-types'

import { paragraph, paragraphs, richText } from '../lexical'

const to = (label: string, page: string, style = 'link') => ({ label, page, style })

/**
 * The home page as the founder designed it (Main.html; his brief of 25 November 2026, section 3,
 * with his line breaks of 1 December), as sections of the admin.
 */
export const homeLayout = (): Page['layout'] =>
  [
    {
      blockType: 'houseOpening',
      // The space before the break keeps the words apart for screen readers; the no-break space
      // keeps "it" from standing on a line of its own on a phone
      heading: 'A House for Art and Craft, and \nfor the names behind it',
      text: 'PAT & J.K. Co. was founded in Kathua, Jammu and Kashmir, in India’s far north, to give good work, and the people who make it, their due. Each venture trades under its own name. The first is Phulhaar Gallery.',
      links: [to('About the house', '/about')],
      animate: true,
      thread: false,
      scheme: 'page',
    },
    {
      blockType: 'houseFeature',
      label: 'Our first venture',
      pictureSide: 'left',
      title: 'Phulhaar Gallery by PJK',
      subtitle: 'Fine art and craft',
      body: richText(
        paragraph(
          'Works chosen to be lived with, and placed with care. Opening in early 2027 at ',
          { text: 'phulhaar.com', href: 'https://phulhaar.com', newTab: true },
          '.',
        ),
      ),
      links: [to('Discover the gallery', '/ventures/phulhaar-gallery', 'button')],
      listHeading: 'With every work',
      list: [
        { title: 'Original work only', text: 'No prints, reproductions or work made with AI.' },
        {
          title: 'Signed by its artist',
          text: 'A certificate of authenticity, signed by the maker, travels with each work.',
        },
        {
          title: 'Provenance on record',
          text: 'Each work is given its own reference number, so anyone can confirm its provenance online.',
        },
        {
          title: 'Fair to artists',
          text: 'Clear terms, agreed in writing before a single work is sold.',
        },
      ],
      thread: true,
      scheme: 'page',
    },
    {
      blockType: 'houseLetter',
      label: 'From the proprietor',
      showPortrait: true,
      heading: 'A single flower is easily missed.',
      letter: paragraphs(
        'Strung with others on one thread, it becomes a phulhaar, a garland, and is given with meaning.',
        'Much of the finest work in this country is that single flower: made in small towns and quiet studios, sold without its maker’s name or any record of where it came from, and seldom seen by the people who would value it most.',
        'PJK means to be the thread. Each work keeps its own colour and its maker’s name. What we add is the care that holds them together, and a record that stays with every piece.',
      ),
      signature: true,
      credit: true,
      links: [to('Read more under Leadership', '/leadership')],
      thread: true,
      scheme: 'page',
    },
    {
      blockType: 'houseJournal',
      label: 'Journal',
      heading: 'From the Journal',
      show: 'latest',
      count: 1,
      pictures: false,
      links: [to('Read the Journal', '/journal')],
      thread: true,
      scheme: 'page',
    },
    {
      blockType: 'houseCards',
      label: 'Work with us',
      heading: 'If you make, collect, curate or place art, we would like to hear from you.',
      look: 'plain',
      cards: [
        {
          title: 'Artists and craftspeople',
          text: 'Show us your work. Applications are open, and they are free.',
          links: [to('Apply as an artist →', '/collaborate/artists')],
          scheme: 'cream',
        },
        {
          title: 'Designers, architects and art advisers',
          text: 'A trade account and designer catalogues for your projects, and curatorial advice, quoted separately, whenever a project calls for it.',
          links: [to('Apply for a trade account →', '/collaborate/partners')],
          scheme: 'linen',
        },
        {
          title: 'Curators',
          text: 'Shape a collection with us, one project at a time.',
          links: [to('Apply as a guest curator →', '/collaborate/curators')],
          scheme: 'linen',
        },
        {
          title: 'Collectors',
          text: 'Looking for a particular work, or one made to commission? Phulhaar Gallery will help.',
          links: [to('Visit Phulhaar Gallery →', '/ventures/phulhaar-gallery')],
          scheme: 'linen',
        },
      ],
      thread: true,
      scheme: 'page',
    },
  ] as unknown as Page['layout']
