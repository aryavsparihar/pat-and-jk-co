import type { Block, Field } from 'payload'

import { linkFields } from '@/site/chromeFields'

import { BRAND_MARKS } from './brandMarks'
import { houseLexical } from './richText'
import { SCHEMES } from './schemes'

/*
 * The sections every page of the house is built from, in the design of November 2026 (the
 * founder's email of 9 December 2026: add, remove, edit and move anything on any page). Each
 * section has its label in the margin, then what it holds, then where it sits: the garland
 * thread above it, its background and a name a link can open it at. Every label and note is
 * written for the founder, who edits them himself.
 */

const label: Field = {
  name: 'label',
  label: 'Label in the margin',
  type: 'text',
  admin: {
    description:
      'The small capitals beside the section, such as “Our story”. Leave empty for none.',
  },
}

const heading = (description?: string): Field => ({
  name: 'heading',
  type: 'text',
  admin: { description },
})

const lead: Field = {
  name: 'lead',
  label: 'Opening paragraph',
  type: 'textarea',
  admin: { description: 'Optional. Set larger than the text under it.' },
}

const body = (name = 'body', fieldLabel = 'Text'): Field => ({
  name,
  label: fieldLabel,
  type: 'richText',
  editor: houseLexical,
  admin: {
    description:
      'Select words to make them bold or italic, to link them, or to change their face, size or ink (the Aa button). Add a picture with the + at the start of an empty line, or with /picture.',
  },
})

/** Links under a section: each a text link or a button */
const links = (max = 4): Field => ({
  name: 'links',
  labels: { singular: 'Link', plural: 'Links' },
  type: 'array',
  maxRows: max,
  admin: {
    initCollapsed: true,
    components: { RowLabel: '@/site/ChromeRowLabel#LinkRowLabel' },
  },
  fields: [
    ...linkFields(),
    {
      name: 'style',
      label: 'Shown as',
      type: 'select',
      defaultValue: 'link',
      options: [
        { label: 'Underlined words', value: 'link' },
        { label: 'A button', value: 'button' },
        { label: 'Plain words', value: 'plain' },
      ],
    },
  ],
})

const picture = (name: string, fieldLabel: string, description: string): Field => ({
  name,
  label: fieldLabel,
  type: 'upload',
  relationTo: 'media',
  admin: { description },
})

/** Where the section sits: the thread above it, its background, and a name to link to */
const placement = (threadByDefault = true): Field => ({
  type: 'collapsible',
  label: 'Thread, background and link name',
  admin: { initCollapsed: true },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'thread',
          label: 'Show the garland thread above this section',
          type: 'checkbox',
          defaultValue: threadByDefault,
          admin: { width: '50%' },
        },
        {
          name: 'scheme',
          label: 'Background',
          type: 'select',
          defaultValue: 'page',
          options: [...SCHEMES],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'anchor',
      label: 'Link name',
      type: 'text',
      validate: (value: unknown) =>
        !value || /^[a-z0-9-]+$/.test(String(value))
          ? true
          : 'Use small letters, numbers and hyphens only, such as “trade”.',
      admin: {
        description:
          'Optional. A link can then open the page at this section: name it “trade”, and link to /collaborate#trade.',
      },
    },
  ],
})

const block = (
  slug: string,
  singular: string,
  description: string,
  fields: Field[],
  threadByDefault = true,
): Block => ({
  slug,
  interfaceName: `${slug[0]!.toUpperCase()}${slug.slice(1)}Block`,
  labels: { singular, plural: singular },
  admin: {
    group: 'Sections',
    custom: { description },
    disableBlockName: true,
    components: { Label: '@/blocks/house/SectionLabel#SectionLabel' },
  },
  fields: [...fields, placement(threadByDefault)],
})

export const HouseOpening = block(
  'houseOpening',
  'Home opening',
  'The centred opening of the home page: the mark, the heading, a paragraph and a link.',
  [
    picture('mark', 'Mark', 'Leave empty for the PJK monogram.'),
    {
      name: 'heading',
      type: 'textarea',
      required: true,
      admin: { description: 'Press Return where a new line should start.' },
    },
    { name: 'text', label: 'Paragraph', type: 'textarea' },
    links(2),
    {
      name: 'animate',
      label: 'Draw the mark in, then bring in the lines one after another',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
  false,
)

export const HouseVentureOpening = block(
  'houseVentureOpening',
  'Venture opening',
  'The centred opening of a venture’s page: its name, a line under it, its logo and a paragraph.',
  [
    {
      name: 'breadcrumb',
      label: 'Show “Ventures ›” above, linking back to the ventures',
      type: 'checkbox',
      defaultValue: true,
    },
    { name: 'heading', label: 'Name', type: 'text', required: true },
    {
      name: 'shortName',
      label: 'Name in the breadcrumb',
      type: 'text',
      admin: {
        condition: (_, s) => Boolean(s?.breadcrumb),
        description: 'Optional. A shorter name, such as Phulhaar Gallery.',
      },
    },
    { name: 'subtitle', label: 'Line under the name', type: 'text' },
    {
      name: 'brandMark',
      label: 'Logo',
      type: 'select',
      options: BRAND_MARKS.map(({ label, value }) => ({ label, value })),
      admin: { description: 'One of the house’s marks, or upload one below.' },
    },
    picture('logo', 'Logo picture', 'Optional. Used in place of the mark above.'),
    { name: 'small', label: 'Small line under the logo', type: 'text' },
    body('text', 'Paragraph'),
    body('note', 'Closing line'),
  ],
  false,
)

export const HouseTitle = block(
  'houseTitle',
  'Page opening',
  'The opening of a page: its label, its heading and a paragraph.',
  [label, heading(), lead],
  false,
)

export const HouseText = block('houseText', 'Text', 'A heading and text, with links.', [
  label,
  heading(),
  lead,
  body(),
  picture('picture', 'Picture', 'Optional. Shown beside the text, or above it on a phone.'),
  {
    name: 'pictureSide',
    label: 'Picture on the',
    type: 'select',
    defaultValue: 'right',
    options: [
      { label: 'Right', value: 'right' },
      { label: 'Left', value: 'left' },
    ],
    admin: { condition: (_, s) => Boolean(s?.picture) },
  },
  links(),
  {
    name: 'leadSize',
    label: 'Opening paragraph',
    type: 'select',
    defaultValue: 'normal',
    options: [
      { label: 'Usual size', value: 'normal' },
      { label: 'Larger, in the display face', value: 'large' },
    ],
  },
  {
    name: 'facts',
    labels: { singular: 'Fact', plural: 'Facts' },
    type: 'array',
    maxRows: 8,
    admin: {
      initCollapsed: true,
      description:
        'Optional. Short facts in a column beside the text, such as Stage: Opening in early 2027.',
      components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
    },
    fields: [
      { name: 'title', label: 'Label', type: 'text', required: true },
      { name: 'value', type: 'text', required: true },
    ],
  },
  {
    name: 'socials',
    label: 'Social accounts under the text',
    type: 'select',
    defaultValue: 'none',
    options: [
      { label: 'None', value: 'none' },
      { label: 'Phulhaar’s (set in Site settings)', value: 'phulhaar' },
    ],
  },
])

export const HouseRows = block(
  'houseRows',
  'Numbered list',
  'A heading, then a list of short titles, each with a sentence or two.',
  [
    label,
    heading(),
    { name: 'intro', label: 'Paragraph under the heading', type: 'textarea' },
    {
      name: 'introInk',
      label: 'Colour of the paragraph',
      type: 'select',
      defaultValue: 'ink',
      options: [
        { label: 'The text’s own', value: 'ink' },
        { label: 'Muted, for a note', value: 'muted' },
      ],
      admin: { condition: (_, s) => Boolean(s?.intro) },
    },
    {
      name: 'numbering',
      type: 'select',
      defaultValue: 'roman',
      options: [
        { label: 'Roman numerals (I, II, III)', value: 'roman' },
        { label: 'Numbers (1, 2, 3)', value: 'numbers' },
        { label: 'None', value: 'none' },
        { label: 'None, with larger titles and no rules', value: 'headings' },
      ],
    },
    {
      name: 'rows',
      labels: { singular: 'Item', plural: 'Items' },
      type: 'array',
      minRows: 1,
      maxRows: 12,
      admin: {
        initCollapsed: true,
        components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
    links(),
    body('after', 'Text beside the links'),
    {
      name: 'panel',
      label: 'Panel under the list',
      type: 'group',
      admin: {
        description:
          'Optional. A boxed note with a gold rule, such as “Show your work with Phulhaar”.',
      },
      fields: [
        { name: 'show', label: 'Show the panel', type: 'checkbox', defaultValue: false },
        {
          type: 'collapsible',
          label: 'The panel',
          admin: { condition: (_, s) => Boolean(s?.show) },
          fields: [
            { name: 'label', label: 'Small heading', type: 'text' },
            { name: 'heading', type: 'text' },
            { name: 'text', type: 'textarea' },
            links(2),
          ],
        },
      ],
    },
  ],
)

export const HouseFeature = block(
  'houseFeature',
  'Feature with picture',
  'A picture beside a title, text and a button, with an optional list beneath.',
  [
    label,
    picture('picture', 'Picture', 'Leave empty for the Phulhaar Gallery logo in its carved frame.'),
    {
      name: 'pictureSide',
      label: 'Picture on the',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
    { name: 'title', type: 'text' },
    { name: 'subtitle', label: 'Line under the title', type: 'text' },
    body(),
    links(),
    { name: 'listHeading', label: 'Heading of the list beneath', type: 'text' },
    {
      name: 'list',
      label: 'List beneath',
      labels: { singular: 'Item', plural: 'Items' },
      type: 'array',
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
      ],
    },
  ],
)

export const HouseLetter = block(
  'houseLetter',
  'Letter',
  'A portrait, a heading in italics, a letter in the large face, and the signature.',
  [
    label,
    picture('portrait', 'Portrait', 'Leave empty for the founder’s portrait.'),
    { name: 'showPortrait', label: 'Show the portrait', type: 'checkbox', defaultValue: true },
    heading(),
    body('letter', 'Letter'),
    {
      name: 'signature',
      label: 'Sign it with the founder’s signature',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'credit',
      label: 'Then his name and titles',
      type: 'checkbox',
      defaultValue: true,
    },
    links(2),
  ],
)

export const HousePerson = block(
  'housePerson',
  'Person',
  'A round portrait beside a name, titles and text.',
  [
    label,
    picture('portrait', 'Portrait', 'Leave empty for the founder’s portrait.'),
    {
      name: 'size',
      label: 'Portrait size',
      type: 'select',
      defaultValue: 'large',
      options: [
        { label: 'Large', value: 'large' },
        { label: 'Small', value: 'small' },
      ],
    },
    { name: 'name', type: 'text' },
    {
      name: 'titles',
      type: 'textarea',
      admin: { description: 'In small capitals. Press Return for a new line.' },
    },
    body(),
    links(),
  ],
)

export const HouseCards = block(
  'houseCards',
  'Cards',
  'A heading, then cards side by side, each with its own background.',
  [
    label,
    heading(),
    { name: 'intro', label: 'Paragraph under the heading', type: 'textarea' },
    {
      name: 'look',
      label: 'Cards',
      type: 'select',
      defaultValue: 'plain',
      options: [
        { label: 'Title in small capitals, text left-aligned', value: 'plain' },
        { label: 'Large title, centred, with a mark at the top', value: 'centred' },
      ],
    },
    {
      name: 'cards',
      labels: { singular: 'Card', plural: 'Cards' },
      type: 'array',
      minRows: 1,
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
      },
      fields: [
        {
          name: 'brandMarks',
          label: 'The house’s marks at the top',
          type: 'select',
          hasMany: true,
          options: BRAND_MARKS.map((m) => ({ label: m.label, value: m.value })),
          admin: {
            condition: (data, s, { blockData }) => blockData?.look === 'centred',
            description: 'One or two, side by side with a fine line between.',
          },
        },
        {
          name: 'marks',
          label: 'Or marks of your own',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          maxRows: 2,
          admin: {
            condition: (data, s, { blockData }) => blockData?.look === 'centred',
            description: 'Pictures from the media library, shown before the house’s marks.',
          },
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        {
          name: 'note',
          label: 'Small note',
          type: 'text',
          admin: {
            description: 'Optional, in small capitals, such as “Free · About five minutes”.',
          },
        },
        links(2),
        {
          name: 'scheme',
          label: 'Background',
          type: 'select',
          defaultValue: 'linen',
          options: SCHEMES.filter((s) => s.value !== 'page').map((s) => ({ ...s })),
        },
      ],
    },
    body('after', 'Text under the cards'),
  ],
)

export const HouseJournal = block(
  'houseJournal',
  'Journal entries',
  'The latest entries from the Journal, or all of them with the subject filter.',
  [
    label,
    heading(),
    {
      name: 'show',
      type: 'select',
      defaultValue: 'latest',
      options: [
        { label: 'The latest entries', value: 'latest' },
        { label: 'Every entry, with the subject filter', value: 'all' },
      ],
    },
    {
      name: 'count',
      label: 'How many',
      type: 'number',
      defaultValue: 1,
      min: 1,
      max: 12,
      admin: { condition: (_, s) => s?.show !== 'all' },
    },
    {
      name: 'pictures',
      label: 'Show each entry’s picture',
      type: 'checkbox',
      defaultValue: false,
    },
    links(2),
  ],
)

export const HouseVentures = block(
  'houseVentures',
  'Ventures list',
  'The ventures, one row each, numbered.',
  [
    label,
    {
      name: 'ventures',
      labels: { singular: 'Venture', plural: 'Ventures' },
      type: 'array',
      minRows: 1,
      maxRows: 12,
      admin: {
        initCollapsed: true,
        components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'subtitle', label: 'Line under the name', type: 'text' },
        { name: 'note', label: 'Note at the end', type: 'text' },
        picture('mark', 'Ornament', 'Leave empty for the flowered P.'),
        ...linkFields(),
        {
          name: 'highlight',
          label: 'Phulhaar cream, with a gold rule',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
  ],
)

export const HouseContact = block(
  'houseContact',
  'Contact details and form',
  'The addresses to write to, the office, and the enquiry form.',
  [
    label,
    heading(),
    body(),
    {
      name: 'addresses',
      label: 'List the three addresses from Site settings',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'office',
      label: 'Then the office, from Site settings',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'officeNote',
      label: 'Note under the office',
      type: 'text',
      defaultValue: 'Visits by appointment',
      admin: { condition: (_, s) => Boolean(s?.office) },
    },
    { name: 'form', label: 'Show the enquiry form', type: 'checkbox', defaultValue: true },
  ],
  false,
)

export const HouseOpenings = block(
  'houseOpenings',
  'Openings',
  'Roles and collaborations open now, one row each.',
  [
    label,
    heading(),
    {
      name: 'openings',
      labels: { singular: 'Opening', plural: 'Openings' },
      type: 'array',
      maxRows: 12,
      admin: {
        initCollapsed: true,
        components: { RowLabel: '@/site/ChromeRowLabel#TitleRowLabel' },
      },
      fields: [
        {
          name: 'kind',
          label: 'Kind',
          type: 'text',
          admin: { description: 'Such as “Collaboration”.' },
        },
        {
          name: 'terms',
          label: 'Terms',
          type: 'text',
          admin: { description: 'Such as “Project-based, remote”.' },
        },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        links(1),
      ],
    },
    {
      name: 'none',
      label: 'When there are none',
      type: 'text',
      defaultValue: 'There are no openings just now.',
    },
  ],
)

export const HousePicture = block(
  'housePicture',
  'Picture',
  'A picture on its own, with a caption.',
  [
    label,
    { ...picture('picture', 'Picture', 'From the media library.'), required: true } as Field,
    { name: 'caption', type: 'text' },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'column',
      options: [
        { label: 'The width of the text', value: 'column' },
        { label: 'The width of the page', value: 'wide' },
      ],
    },
  ],
)

/** Every section, in the order the admin offers them */
export const houseBlocks: Block[] = [
  HouseOpening,
  HouseTitle,
  HouseVentureOpening,
  HouseText,
  HouseRows,
  HouseFeature,
  HouseLetter,
  HousePerson,
  HouseCards,
  HouseJournal,
  HouseVentures,
  HouseOpenings,
  HouseContact,
  HousePicture,
]

export const HOUSE_BLOCK_SLUGS = houseBlocks.map((b) => b.slug)
