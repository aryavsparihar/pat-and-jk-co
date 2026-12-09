import type { Metadata } from 'next'

import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { schemeClass } from '@/blocks/house/schemes'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import type { Page, SiteSetting } from '@/payload-types'
import { HOUSE_PAGES } from '@/blocks/house/layouts'
import { docPath } from '@/utilities/docHref'
import { generateMeta } from '@/utilities/meta'
import { getPageBySlug } from '@/utilities/queries'
import { getTenantContext } from '@/utilities/tenant'
import { cn } from '@/utilities/ui'

export type HouseLayout = (settings: SiteSetting | null) => Page['layout']

/**
 * A page of the house as the founder has built it in the admin (Website, Pages): its sections, in
 * order. Until a brand has the page in the admin as sections, the sections it was designed with
 * are shown, the same ones the migration that brought the pages into the admin wrote for PJK.
 */
export async function HousePage({
  host,
  slug,
  layout,
  about,
  background,
}: {
  host: string
  slug: string
  layout: HouseLayout
  about?: string
  /** The background it was designed with, until the page is in the admin */
  background?: string
}) {
  const { isEnabled: draft } = await draftMode()
  const ctx = await getTenantContext(host)
  if (!ctx) notFound()
  const page = await getPageBySlug(ctx.tenant.id, slug, draft)
  // A page still holding the older design's blocks shows the house's sections until the
  // migration has written them into the admin
  const built = page?.layout?.some((b) => b.blockType.startsWith('house'))
  const blocks = built ? page!.layout : layout(ctx.settings)
  return (
    <div className={cn('house', schemeClass(built ? page!.background : background))}>
      {draft && <LivePreviewListener />}
      <RenderBlocks
        blocks={blocks}
        ctx={{ tenantId: ctx.tenant.id, settings: ctx.settings, draft, about }}
      />
    </div>
  )
}

/** The page's title and description: from its SEO tab in the admin, or as designed */
export async function housePageMetadata(host: string, slug: string): Promise<Metadata> {
  const designed = HOUSE_PAGES[slug]!
  const path = docPath('pages', slug)
  const title = designed.browserTitle ?? designed.title
  const ctx = await getTenantContext(host)
  const page = ctx ? await getPageBySlug(ctx.tenant.id, slug, false) : null
  return generateMeta({
    ctx,
    doc: {
      title: page?.meta?.title || title,
      meta: {
        title: path === '/' ? page?.meta?.title || title : page?.meta?.title || undefined,
        description: page?.meta?.description || designed.description,
        image: page?.meta?.image,
      },
    },
    path,
  })
}
