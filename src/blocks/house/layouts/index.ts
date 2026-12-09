import type { Payload, PayloadRequest } from 'payload'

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

/** The pages of the house built from sections, by slug, with the title each has in the admin */
export const HOUSE_PAGES: Record<
  string,
  { title: string; layout: HouseLayout; background?: string }
> = {
  home: { title: 'Home', layout: homeLayout },
  about: { title: 'About', layout: aboutLayout },
  leadership: { title: 'Leadership', layout: leadershipLayout },
  ventures: { title: 'Ventures', layout: venturesLayout },
  journal: { title: 'Journal', layout: journalLayout },
  contact: { title: 'Contact', layout: contactLayout },
  collaborate: { title: 'Work with us', layout: collaborateLayout },
  'phulhaar-gallery': { title: 'Phulhaar Gallery', layout: phulhaarLayout, background: 'phulhaar' },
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
