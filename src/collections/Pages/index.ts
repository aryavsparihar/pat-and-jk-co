import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { pageBlocks } from '../../blocks'
import { PAGE_BACKGROUNDS } from '../../blocks/house/schemes'
import { HOUSE_BLOCK_SLUGS } from '../../blocks/house/config'
import { seoTab } from '../../fields/seo'
import { tenantSlugField } from '../../fields/slug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { revalidateFrontend, revalidateFrontendAfterDelete } from '../../hooks/revalidateFrontend'
import { generatePreviewPath } from '../../utilities/previewPath'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // What's populated when a page is referenced from a link
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description:
      'Every page of the site, built from sections you can add, edit, move and remove. The page named “home” is the home page; the others open at their slug, such as /about. Preview shows the page before you publish it.',
    group: 'Website',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({ slug: data?.slug, collection: 'pages', tenant: data?.tenant, req }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        tenant: data?.tenant as number,
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Sections',
              labels: { singular: 'Section', plural: 'Sections' },
              blocks: pageBlocks,
              required: true,
              // The sections of the November design, and plain text for legal pages. The older
              // designs' blocks stay only on a page that still has one, so it can be saved
              filterOptions: ({ siblingData }) => {
                const present = (
                  (siblingData as { layout?: { blockType: string }[] })?.layout ?? []
                ).map((b) => b.blockType)
                return [...new Set([...HOUSE_BLOCK_SLUGS, 'content', ...present])]
              },
              admin: {
                initCollapsed: true,
                description:
                  'The page from top to bottom. Add a section with the button at the end, drag one by its handle to move it, or use its menu (⋯) to copy or remove it. Save, then Publish to put the changes on the site.',
              },
            },
          ],
        },
        seoTab,
      ],
    },
    {
      name: 'background',
      label: 'Page background',
      type: 'select',
      defaultValue: 'page',
      options: PAGE_BACKGROUNDS.map(({ label, value }) => ({ label, value })),
      admin: {
        position: 'sidebar',
        description: 'Behind the whole page. Each section can still have its own.',
      },
    },
    {
      name: 'officeAddress',
      label: 'Registered office',
      type: 'group',
      admin: {
        position: 'sidebar',
        description:
          'End this page with the registered office from Site settings, for the privacy policy, terms or a contact page.',
      },
      fields: [
        { name: 'show', label: 'Show at the end of this page', type: 'checkbox' },
        {
          name: 'label',
          type: 'text',
          admin: {
            condition: (_, siblingData) => Boolean(siblingData?.show),
            description:
              'The label in the margin, e.g. “Data controller”. Defaults to “Registered office”.',
          },
        },
        {
          name: 'note',
          type: 'textarea',
          admin: {
            condition: (_, siblingData) => Boolean(siblingData?.show),
            description: 'Optional. A sentence or two above the address.',
          },
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    tenantSlugField('pages'),
  ],
  indexes: [{ fields: ['tenant', 'slug'], unique: true }],
  hooks: {
    afterChange: [revalidateFrontend],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateFrontendAfterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 200, // keeps live preview responsive
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
