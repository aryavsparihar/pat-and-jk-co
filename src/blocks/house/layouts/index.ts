import type { Payload, PayloadRequest } from 'payload'

import { FOUNDER_NAME } from '@/components/house/founder'
import type { HouseLayout } from '@/components/house/HousePage'

import { homeLayout } from './home'
import {
  aboutLayout,
  collaborateLayout,
  contactLayout,
  journalLayout,
  leadershipLayout,
  phulhaarLayout,
  venturesLayout,
} from './pages'

export type HousePageSpec = {
  /** Its title in the admin, and in the browser unless `browserTitle` is set */
  title: string
  browserTitle?: string
  /** For search engines and link previews, written into its SEO tab */
  description: string
  layout: HouseLayout
  background?: string
}

/** The pages of the house built from sections, by slug */
export const HOUSE_PAGES: Record<string, HousePageSpec> = {
  home: {
    title: 'Home',
    browserTitle: 'PAT & J.K. Co. | A House for Art and Craft',
    description:
      'A house for art and craft from Kathua, Jammu and Kashmir, in India’s far north. Its first venture is Phulhaar Gallery.',
    layout: homeLayout,
  },
  about: {
    title: 'About',
    description:
      'A house in Kathua, in India’s far north, for ventures in art and craft, and for the people whose work they carry.',
    layout: aboutLayout,
  },
  leadership: {
    title: 'Leadership',
    description: `PAT & J.K. Co. is led from Kathua, in India’s far north, by its proprietor, ${FOUNDER_NAME}.`,
    layout: leadershipLayout,
  },
  ventures: {
    title: 'Ventures',
    description:
      'The ventures of PAT & J.K. Co., in the order they open. The first is Phulhaar Gallery, for fine art and craft.',
    layout: venturesLayout,
  },
  journal: {
    title: 'Journal',
    description: 'News and notes from the house, and from the artists and ventures it works with.',
    layout: journalLayout,
  },
  contact: {
    title: 'Contact',
    description:
      'Write to PAT & J.K. Co. about the house, Phulhaar Gallery, or anything else. Every message is read and answered by a person.',
    layout: contactLayout,
  },
  collaborate: {
    title: 'Work with us',
    description:
      'Three ways to begin with PAT & J.K. Co.: as an artist, as a trade partner, or as a guest curator.',
    layout: collaborateLayout,
  },
  'phulhaar-gallery': {
    title: 'Phulhaar Gallery',
    browserTitle: 'Phulhaar Gallery by PJK',
    description:
      'Phulhaar is a gallery for fine art and craft, and the first venture of PAT & J.K. Co. Opening in early 2027 at phulhaar.com.',
    layout: phulhaarLayout,
    background: 'phulhaar',
  },
}

const isHouse = (layout: { blockType: string }[] | null | undefined) =>
  Boolean(layout?.some((b) => b.blockType.startsWith('house')))

/**
 * Writes the pages named into the admin as their sections, for PJK (the founder's email of 9
 * December 2026: the admin should hold what the site shows). A page whose sections are already
 * the house's is left as it is, so this can run again. A page that held one of the older designs
 * is replaced and published; the older design stays in its version history.
 */
export async function bringPagesIntoAdmin(
  payload: Payload,
  slugs: string[],
  req?: Partial<PayloadRequest>,
  /** Only these brands, by id; otherwise PJK */
  only?: number[],
): Promise<void> {
  const tenants = await payload.find({
    collection: 'tenants',
    limit: 100,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
  })
  for (const tenant of tenants.docs) {
    if (
      only ? !only.includes(tenant.id) : tenant.slug !== 'pjk' && tenant.name !== 'PAT & J.K. Co.'
    )
      continue
    const settings =
      (
        await payload.find({
          collection: 'site-settings',
          where: { tenant: { equals: tenant.id } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
          req,
        })
      ).docs[0] ?? null
    for (const slug of slugs) {
      const house = HOUSE_PAGES[slug]
      if (!house) throw new Error(`No sections are written for the page "${slug}"`)
      const existing = (
        await payload.find({
          collection: 'pages',
          where: { and: [{ tenant: { equals: tenant.id } }, { slug: { equals: slug } }] },
          limit: 1,
          depth: 0,
          overrideAccess: true,
          req,
        })
      ).docs[0]
      if (existing && isHouse(existing.layout)) continue
      const data = {
        title: existing?.title ?? house.title,
        layout: house.layout(settings),
        background: house.background ?? 'page',
        // The SEO tab says what the site says: the older design's wording does not come back
        meta: { title: null, description: house.description, image: null },
        _status: 'published' as const,
      }
      if (existing)
        await payload.update({
          collection: 'pages',
          id: existing.id,
          data: data as never,
          draft: false,
          overrideAccess: true,
          context: { disableRevalidate: true },
          req,
        })
      else
        await payload.create({
          collection: 'pages',
          data: {
            ...data,
            slug,
            tenant: tenant.id,
            publishedAt: new Date().toISOString(),
          } as never,
          draft: false,
          overrideAccess: true,
          context: { disableRevalidate: true },
          req,
        })
      payload.logger.info(
        `The ${house.title} page of ${tenant.name} is now its sections in the admin.`,
      )
    }
  }
}
