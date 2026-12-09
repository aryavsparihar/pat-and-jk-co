import { FOUNDER_NAME, FOUNDER_TITLES } from '@/components/house/founder'
import type { Page, SiteSetting } from '@/payload-types'
import { OTHER_ADDRESS } from '@/site/chrome'

import { paragraph, paragraphs, richText } from '../lexical'

/*
 * About, Leadership, Ventures, the Journal and Contact as the founder designed them (his brief of
 * 25 November 2026, sections 4, 5, 6 and 8), as sections of the admin, word for word.
 */

const to = (label: string, page: string, style = 'link') => ({ label, page, style })
const at = (label: string, url: string, style = 'link') => ({
  label,
  page: OTHER_ADDRESS,
  url,
  style,
})
const plain = { thread: false, scheme: 'page' }
const threaded = { thread: true, scheme: 'page' }

const title = (label: string, heading: string, lead: string) => ({
  blockType: 'houseTitle',
  label,
  heading,
  lead,
  ...plain,
})

export const aboutLayout = (): Page['layout'] =>
  [
    title(
      'About',
      'About PAT & J.K. Co.',
      'A house in Kathua, in India’s far north, for ventures in art and craft, and for the people whose work they carry.',
    ),
    {
      blockType: 'houseText',
      label: 'Our story',
      heading: 'How it began',
      lead: `PAT & J.K. Co. was founded in Kathua by ${FOUNDER_NAME}, from a plain observation: good work made far from the large cities is too often sold without its maker’s name, or any record of where it came from.`,
      body: paragraphs(
        'The answer lies in the name of the house’s first venture. A phulhaar is a garland: every flower distinct, all of them held by a single thread. Phulhaar Gallery works the same way. The artists remain themselves; the gallery is the thread, choosing with care, describing honestly and keeping a record that stays with each work.',
        'Before a single work was offered for sale, that thread was put in place: agreements that are fair to artists, certificates signed by the artist, and a recorded provenance for every work.',
      ),
      ...threaded,
    },
    {
      blockType: 'houseText',
      label: 'The house',
      heading: 'How the house is run',
      lead: 'PJK is the house. Each venture is a business within it, trading under its own name; Phulhaar Gallery is the first.',
      body: paragraphs(
        'The house holds what every venture depends on and the public seldom sees: the agreements, the accounts, the systems behind each website, and the principles set out below. Those principles apply to every venture, and to every artist, partner and client each one deals with.',
        'Whichever name you deal with, your agreement is with PAT & J.K. Co., and the house answers for it. New ventures are added only once the one before is established.',
        'The house also works with guest curators, one project at a time, on collections for Phulhaar. Curatorial support is offered beyond the gallery too, for a private collection or an event, and for a film, stage or photography set, from choosing the work to deciding where it goes.',
      ),
      links: [
        to('See our ventures', '/ventures'),
        to('Curate with us', '/collaborate/curators'),
        at('Ask about curatorial support', '/contact?about=curatorial-collection'),
      ],
      ...threaded,
    },
    {
      blockType: 'houseRows',
      label: 'Principles',
      heading: 'What we hold to',
      numbering: 'roman',
      rows: [
        {
          title: 'New names beside established ones.',
          text: 'Phulhaar shows artists early in their careers alongside names that are already established, and gives both the same care and the same terms. We judge the work in front of us rather than the list of shows behind it, and every piece comes with an account of who made it and why we chose it.',
        },
        {
          title: 'Care in the small things.',
          text: 'The paper of a certificate, the wording on a label, the way a work is photographed and described.',
        },
        {
          title: 'A record that travels with every work.',
          text: 'Each work carries a certificate signed by its artist, a digital record and a reference number of its own, so its history goes wherever it goes.',
        },
        {
          title: 'Plain dealing.',
          text: 'We say what we mean, price fairly and keep our word, with artists, partners and collectors alike.',
        },
      ],
      ...threaded,
    },
    {
      blockType: 'housePerson',
      label: 'Leadership',
      size: 'small',
      name: FOUNDER_NAME,
      body: paragraphs(
        'Proprietor of PAT & J.K. Co., and Founder and Creative Director of Phulhaar Gallery.',
      ),
      links: [to('Leadership', '/leadership', 'button'), to('Contact us', '/contact')],
      ...threaded,
    },
  ] as unknown as Page['layout']

export const leadershipLayout = (): Page['layout'] =>
  [
    title(
      'Leadership',
      'Who leads the house',
      'PAT & J.K. Co. is led from Kathua, in India’s far north, by its proprietor.',
    ),
    {
      blockType: 'housePerson',
      label: 'Proprietor',
      size: 'large',
      name: FOUNDER_NAME,
      titles: FOUNDER_TITLES.join('\n'),
      body: paragraphs(
        `${FOUNDER_NAME} founded PJK in Kathua and owns it as its proprietor. He came to art from the sciences and brought one habit with him: a work’s history should be written down before its price is agreed. Much of the art trade still rests on a dealer’s word and a story told at the point of sale, so at PJK each work is recorded from the day it leaves the studio, and whoever owns it later can trace it back to its artist.`,
        'Phulhaar Gallery, the house’s first venture, which he founded and leads as Creative Director, takes its name from the garland, and from the way he believes a gallery should work: each artist kept distinct, the gallery the thread that holds them together. There he makes sure every piece leaves its maker’s studio with its provenance on record and a fair price paid to the artist.',
      ),
      ...plain,
    },
    {
      blockType: 'houseText',
      label: 'Join us',
      heading: 'We are a small team, and we grow carefully.',
      links: [to('See current openings →', '/collaborate#openings')],
      ...plain,
    },
  ] as unknown as Page['layout']

export const venturesLayout = (): Page['layout'] =>
  [
    title('Ventures', 'Our ventures', 'The ventures of PAT & J.K. Co., in the order they open.'),
    {
      blockType: 'houseVentures',
      label: 'Index',
      ventures: [
        {
          title: 'Phulhaar Gallery by PJK',
          subtitle: 'Fine art and craft',
          note: 'Opening early 2027 →',
          label: 'Phulhaar Gallery by PJK',
          page: '/ventures/phulhaar-gallery',
          highlight: true,
        },
      ],
      ...plain,
    },
  ] as unknown as Page['layout']

export const journalLayout = (): Page['layout'] =>
  [
    title(
      'Journal',
      'Journal',
      'News and notes from the house, and from the artists and ventures it works with.',
    ),
    {
      blockType: 'houseJournal',
      label: 'All entries',
      show: 'all',
      pictures: true,
      ...plain,
    },
  ] as unknown as Page['layout']

export const contactLayout = (settings: SiteSetting | null): Page['layout'] => {
  const business = settings?.businessEmail || 'business@pjk.co.in'
  return [
    title(
      'Contact',
      'Contact',
      'Write to us about the house, Phulhaar Gallery, or anything else. Every message is read and answered by a person.',
    ),
    {
      blockType: 'houseContact',
      label: 'Enquiries',
      heading: 'Send us a message',
      body: richText(
        paragraph(
          'Choose the subject that fits best, and your message will reach the right person. For trade and business matters, you can also write directly to ',
          { text: business, href: `mailto:${business}` },
          '. We reply within two working days, Indian Standard Time (IST, UTC+5:30).',
        ),
      ),
      addresses: true,
      office: true,
      officeNote: 'Visits by appointment',
      form: true,
      ...plain,
    },
  ] as unknown as Page['layout']
}

/** Phulhaar Gallery, on Phulhaar's cream (his brief, section 5). Buying happens on phulhaar.com. */
export const phulhaarLayout = (): Page['layout'] =>
  [
    {
      blockType: 'houseVentureOpening',
      breadcrumb: true,
      heading: 'Phulhaar Gallery by PJK',
      shortName: 'Phulhaar Gallery',
      subtitle: 'Fine art and craft',
      brandMark: 'phulhaar',
      small: 'Phulhaar · said “phool-haar”',
      text: richText(
        paragraph(
          'The name joins two Hindi words: ',
          { text: 'phool', italic: true },
          ', a flower, and ',
          { text: 'haar', italic: true },
          ', a garland. Every artist it gathers is a bloom of their own, and the gallery is the thread that draws them into a single piece of work.',
        ),
      ),
      note: richText(
        paragraph(
          'Opening in early 2027 at ',
          { text: 'phulhaar.com', href: 'https://phulhaar.com', newTab: true },
          '.',
        ),
      ),
      ...plain,
    },
    {
      blockType: 'houseText',
      label: 'About',
      lead: 'Phulhaar is a gallery for fine art and craft, and the first venture of PAT & J.K. Co. It does two things, and gives each the same care.',
      leadSize: 'large',
      body: paragraphs(
        'The first is curation: finding work we believe in, and showing it properly. The second is placement, which is a different craft altogether. A painting’s life does not end on a gallery wall. It begins in earnest in a room, with a light above it, a colour behind it and a life going on around it.',
        'So we work alongside curators, interior designers, architects and stylists as a matter of course. Together we settle not only what is bought, but where it should go, what it should sit beside, and how the room should feel once it is there. The advice is ours; framing and hanging are left to you or your designer.',
        'Some collections will be shaped with a guest curator, invited for that collection alone and credited by name.',
      ),
      facts: [
        { title: 'Stage', value: 'Opening in early 2027' },
        { title: 'Field', value: 'Fine art and craft' },
        { title: 'Website', value: 'phulhaar.com (from early 2027)' },
        { title: 'Part of', value: 'PAT & J.K. Co.' },
      ],
      ...plain,
    },
    {
      blockType: 'houseRows',
      label: 'Who it is for',
      numbering: 'headings',
      rows: [
        {
          title: 'For collectors',
          text: 'Help choosing work you will still want to live with in twenty years, and, if nothing suits, a work made to commission by one of our artists. Every piece arrives with a certificate signed by its artist and a record of where it came from.',
        },
        {
          title: 'For designers, architects and art advisers',
          text: 'A trade account, with 10% trade pricing on works bought through it and designer catalogues for your clients. Curatorial advice for a project is offered as a separate service, quoted in advance.',
        },
        {
          title: 'For collections, events and sets',
          text: 'Curatorial support for a private collection or an event, and for a film, stage or photography set: from choosing the work to deciding where it goes, on terms agreed in writing for each project.',
        },
        {
          title: 'For artists',
          text: 'A gallery that takes your work seriously, presents it with care, and sets out its terms plainly, including your share of each sale, before you sign.',
        },
      ],
      panel: {
        show: true,
        label: 'For artists',
        heading: 'Show your work with Phulhaar',
        text: 'Applications are open, and they are free. Tell us about your practice and send a few images of your work; you can stop and come back at any time.',
        links: [to('Apply as an artist →', '/collaborate/artists')],
      },
      ...plain,
    },
    {
      blockType: 'houseText',
      label: 'Enquiries',
      heading: 'Write to us about Phulhaar Gallery. Every message is answered personally.',
      body: richText(
        paragraph(
          'Buying a work, commissioning one, and questions about an order are handled on Phulhaar’s own site, ',
          { text: 'phulhaar.com', href: 'https://phulhaar.com', newTab: true },
          ', which opens in early 2027.',
        ),
      ),
      links: [to('Make an enquiry', '/contact', 'button'), to('All ventures', '/ventures')],
      socials: 'phulhaar',
      ...plain,
    },
  ] as unknown as Page['layout']
