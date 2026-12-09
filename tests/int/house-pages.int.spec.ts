// @vitest-environment node
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { HOUSE_BLOCK_SLUGS } from '@/blocks/house/config'
import { bringPagesIntoAdmin, HOUSE_PAGES } from '@/blocks/house/layouts'

/*
 * The house's pages as sections the founder edits in the admin (his email of 9 December 2026):
 * the migration writes each page as the site showed it, leaves a page he has already changed
 * alone, and publishes it, so the site and the admin agree.
 */

let payload: Payload
let tenantId: number
let homeId: number

// A brand of its own, whose home page is still in the older design, as production's was
beforeAll(async () => {
  payload = await getPayload({ config })
  tenantId = (
    await payload.create({
      collection: 'tenants',
      data: {
        name: 'Pages test brand',
        slug: `pages-${Math.random().toString(36).slice(2, 10)}`,
      } as never,
      overrideAccess: true,
    })
  ).id
  homeId = (
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Home',
        slug: 'home',
        tenant: tenantId,
        _status: 'published',
        layout: [{ blockType: 'pageIntro', heading: 'Older design', align: 'left' }],
      } as never,
      draft: false,
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
  ).id
})

afterAll(async () => {
  await payload.delete({
    collection: 'pages',
    id: homeId,
    overrideAccess: true,
    context: { disableRevalidate: true },
  })
  await payload.delete({ collection: 'tenants', id: tenantId, overrideAccess: true })
})

describe('the house pages in the admin', () => {
  it('has sections written for every house page, of kinds the admin offers', () => {
    for (const [slug, page] of Object.entries(HOUSE_PAGES)) {
      const layout = page.layout(null)
      expect(layout.length, slug).toBeGreaterThan(0)
      for (const block of layout) expect(HOUSE_BLOCK_SLUGS).toContain(block.blockType)
    }
  })

  it('replaces the older design with the sections, publishes them, and leaves them after', async () => {
    await bringPagesIntoAdmin(payload, ['home'], undefined, [tenantId])
    const once = await payload.findByID({ collection: 'pages', id: homeId, depth: 0 })
    expect(once._status).toBe('published')
    expect(once.layout.map((b) => b.blockType)).toEqual([
      'houseOpening',
      'houseFeature',
      'houseLetter',
      'houseJournal',
      'houseCards',
    ])
    const letter = once.layout.find((b) => b.blockType === 'houseLetter') as {
      letter?: { root: { children: unknown[] } }
    }
    expect(letter.letter?.root.children).toHaveLength(3)

    // The founder's own change survives a second run
    await payload.update({
      collection: 'pages',
      id: homeId,
      data: { layout: [{ blockType: 'houseTitle', heading: 'His own' }] } as never,
      draft: false,
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
    await bringPagesIntoAdmin(payload, ['home'], undefined, [tenantId])
    const twice = await payload.findByID({ collection: 'pages', id: homeId, depth: 0 })
    expect(twice.layout.map((b) => b.blockType)).toEqual(['houseTitle'])
  })

  it('refuses an address that is not a page, a section, https, mailto or tel', async () => {
    await expect(
      payload.update({
        collection: 'pages',
        id: homeId,
        data: {
          layout: [
            {
              blockType: 'houseText',
              heading: 'Links',
              links: [{ label: 'Bad', page: 'other', url: 'javascript:alert(1)' }],
            },
          ],
        } as never,
        draft: false,
        overrideAccess: true,
        context: { disableRevalidate: true },
      }),
    ).rejects.toThrow()
  })
})
