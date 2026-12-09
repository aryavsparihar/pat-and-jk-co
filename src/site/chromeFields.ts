import type { Field } from 'payload'

import { OTHER_ADDRESS, SITE_AREAS, SITE_PAGES, validAddress } from './chrome'

/**
 * The admin fields of the Header and Footer tabs of Site settings (src/site/chrome.ts). Every
 * label and note is written for the founder, who edits them himself.
 */

/** One link: its words, and a page from the list or an address typed in */
export const linkFields = (labelDescription?: string): Field[] => [
  {
    type: 'row',
    fields: [
      {
        name: 'label',
        label: 'Words shown',
        type: 'text',
        required: true,
        admin: { width: '40%', description: labelDescription },
      },
      {
        name: 'page',
        label: 'Opens',
        type: 'select',
        required: true,
        defaultValue: '/about',
        options: [
          ...SITE_PAGES.map((p) => ({ label: p.label, value: p.value })),
          { label: 'Another address…', value: OTHER_ADDRESS },
        ],
        admin: { width: '60%' },
      },
    ],
  },
  {
    name: 'url',
    label: 'Address',
    type: 'text',
    validate: (value: unknown, { siblingData }: { siblingData: unknown }) =>
      (siblingData as { page?: string })?.page === OTHER_ADDRESS ? validAddress(value) : true,
    admin: {
      condition: (_, siblingData) => siblingData?.page === OTHER_ADDRESS,
      description:
        'A page on this site starting / (for example /journal/introducing-pat-and-jk-co or /contact?about=working-for-pjk), a section of this page starting # (for example #trade), or a full link starting https://. Links to other websites open in a new tab.',
    },
  },
]

export const headerFields: Field[] = [
  {
    name: 'siteHeader',
    label: false,
    type: 'group',
    fields: [
      {
        name: 'links',
        label: 'Menu links',
        labels: { singular: 'Link', plural: 'Links' },
        type: 'array',
        maxRows: 8,
        admin: {
          initCollapsed: true,
          description:
            'The links across the top of every page, in this order; on a phone they are in the Menu. Drag a link by its handle to move it. Your account and Sign in are always there.',
          components: { RowLabel: '@/site/ChromeRowLabel#LinkRowLabel' },
        },
        fields: linkFields(),
      },
      {
        name: 'menuEmail',
        label: 'Show the general enquiries address at the foot of the phone menu',
        type: 'checkbox',
        defaultValue: true,
      },
    ],
  },
]

export const footerFields: Field[] = [
  {
    name: 'siteFooter',
    label: false,
    type: 'group',
    fields: [
      {
        name: 'ornament',
        label: 'Ornament above the footer',
        type: 'group',
        admin: {
          description:
            'The small mark between two gold lines just above the green footer. You can change it, take it away, or show it on some pages only.',
        },
        fields: [
          {
            type: 'row',
            fields: [
              {
                name: 'style',
                label: 'Mark',
                type: 'select',
                required: true,
                defaultValue: 'wreath',
                options: [
                  { label: 'The flowered P', value: 'wreath' },
                  { label: 'The garland thread (line, beads and ring)', value: 'thread' },
                  { label: 'A picture of my own', value: 'image' },
                  { label: 'Nothing', value: 'none' },
                ],
                admin: { width: '50%' },
              },
              {
                name: 'lines',
                label: 'Gold lines on either side',
                type: 'checkbox',
                defaultValue: true,
                admin: {
                  width: '50%',
                  style: { alignSelf: 'flex-end' },
                  condition: (_, s) => s?.style === 'wreath' || s?.style === 'image',
                },
              },
            ],
          },
          {
            name: 'image',
            label: 'Picture',
            type: 'upload',
            relationTo: 'media',
            admin: {
              condition: (_, s) => s?.style === 'image',
              description:
                'Shown 44 pixels wide, as the flowered P is. A picture with a transparent background (PNG or SVG) looks best.',
            },
            validate: (value: unknown, { siblingData }: { siblingData: unknown }) =>
              (siblingData as { style?: string })?.style === 'image' && !value
                ? 'Please choose the picture, or another mark.'
                : true,
          },
          {
            name: 'where',
            label: 'Shown on',
            type: 'radio',
            defaultValue: 'every',
            options: [
              { label: 'Every page', value: 'every' },
              { label: 'Only the pages ticked below', value: 'only' },
              { label: 'Every page except those ticked below', value: 'except' },
            ],
            admin: { condition: (_, s) => s?.style !== 'none', layout: 'vertical' },
          },
          {
            name: 'pages',
            label: 'Pages',
            type: 'select',
            hasMany: true,
            options: SITE_AREAS.map((a) => ({ label: a.label, value: a.value })),
            admin: {
              condition: (_, s) => s?.style !== 'none' && s?.where && s.where !== 'every',
            },
          },
        ],
      },
      {
        name: 'logo',
        label: 'Mark at the top of the footer',
        type: 'upload',
        relationTo: 'media',
        admin: {
          description:
            'Leave empty for the PJK monogram. It sits on dark green, so a light picture with a transparent background works best.',
        },
      },
      {
        name: 'blurb',
        label: 'Line under the mark',
        type: 'textarea',
        admin: { description: 'Leave empty to show no line.' },
      },
      {
        name: 'showSocials',
        label: 'Show the social accounts (set under Contact & social)',
        type: 'checkbox',
        defaultValue: true,
      },
      {
        name: 'office',
        label: 'Office',
        type: 'group',
        admin: {
          description: 'The address itself is set under Contact & social, Registered office.',
        },
        fields: [
          {
            name: 'show',
            label: 'Show the office address',
            type: 'checkbox',
            defaultValue: true,
          },
          {
            type: 'row',
            fields: [
              {
                name: 'heading',
                label: 'Heading',
                type: 'text',
                defaultValue: 'Office',
                admin: { width: '50%', condition: (_, s) => s?.show !== false },
              },
              {
                name: 'note',
                label: 'Note under the address',
                type: 'text',
                defaultValue: 'Visits by appointment',
                admin: {
                  width: '50%',
                  condition: (_, s) => s?.show !== false,
                  description: 'Leave empty to show no note.',
                },
              },
            ],
          },
          {
            name: 'directions',
            label: 'Show “Get directions”',
            type: 'checkbox',
            defaultValue: true,
            admin: { condition: (_, s) => s?.show !== false },
          },
        ],
      },
      {
        name: 'columns',
        label: 'Link columns',
        labels: { singular: 'Column', plural: 'Columns' },
        type: 'array',
        maxRows: 4,
        admin: {
          initCollapsed: true,
          description:
            'The columns of links in the footer, in this order. Drag a column or a link by its handle to move it.',
          components: { RowLabel: '@/site/ChromeRowLabel#ColumnRowLabel' },
        },
        fields: [
          { name: 'heading', label: 'Heading', type: 'text', required: true },
          {
            name: 'links',
            label: 'Links',
            labels: { singular: 'Link', plural: 'Links' },
            type: 'array',
            maxRows: 10,
            admin: {
              initCollapsed: true,
              components: { RowLabel: '@/site/ChromeRowLabel#LinkRowLabel' },
            },
            fields: linkFields(),
          },
        ],
      },
      {
        name: 'contact',
        label: 'Get in touch',
        type: 'group',
        fields: [
          {
            name: 'heading',
            label: 'Heading',
            type: 'text',
            defaultValue: 'Get in touch',
            admin: { description: 'Leave empty, with no lines below, to leave this part out.' },
          },
          {
            name: 'lines',
            label: 'Lines',
            labels: { singular: 'Line', plural: 'Lines' },
            type: 'array',
            maxRows: 6,
            admin: {
              initCollapsed: true,
              components: { RowLabel: '@/site/ChromeRowLabel#ContactRowLabel' },
            },
            fields: [
              {
                type: 'row',
                fields: [
                  {
                    name: 'label',
                    label: 'Small heading',
                    type: 'text',
                    required: true,
                    admin: { width: '50%' },
                  },
                  {
                    name: 'value',
                    label: 'Email address or link',
                    type: 'text',
                    required: true,
                    validate: (value: unknown) =>
                      typeof value === 'string' && /^\S+@\S+\.\S+$/.test(value.trim())
                        ? true
                        : validAddress(value),
                    admin: {
                      width: '50%',
                      description:
                        'An email address, a page on this site starting /, or a full link starting https://.',
                    },
                  },
                ],
              },
              {
                name: 'text',
                label: 'Words shown',
                type: 'text',
                admin: { description: 'Leave empty to show the address itself.' },
              },
            ],
          },
        ],
      },
      {
        name: 'copyright',
        label: 'Name after © and the year',
        type: 'text',
        admin: { description: 'Leave empty for the site name.' },
      },
      {
        name: 'bottomLinks',
        label: 'Links at the very bottom',
        labels: { singular: 'Link', plural: 'Links' },
        type: 'array',
        maxRows: 4,
        admin: {
          initCollapsed: true,
          components: { RowLabel: '@/site/ChromeRowLabel#LinkRowLabel' },
        },
        fields: linkFields(),
      },
      {
        name: 'backToTop',
        label: 'Show “Back to top”',
        type: 'checkbox',
        defaultValue: true,
      },
    ],
  },
]
