// @vitest-environment node
import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import { up } from '@/migrations/20261209_151000_header_footer_content'
import { areaOf, defaultChrome, linkHref, ornamentShows, validAddress } from '@/site/chrome'

/*
 * The header and footer as the founder edits them in the admin (his email of 9 December 2026):
 * where a link goes, which pages the ornament above the footer shows on, what an address may
 * be, and the migration that copies the November design into a brand's settings.
 */

describe('header and footer links', () => {
  it('goes to the page chosen, or to the address typed in', () => {
    expect(linkHref({ label: 'About', page: '/about' })).toBe('/about')
    expect(linkHref({ label: 'Shop', page: 'other', url: ' https://example.com ' })).toBe(
      'https://example.com',
    )
    expect(linkHref({ label: 'Nothing', page: 'other', url: '' })).toBeNull()
  })

  it('accepts a page of the site, a full https link, mailto and tel, and nothing else', () => {
    for (const ok of ['/journal/a-post', 'https://example.com/x', 'mailto:a@b.in', 'tel:+91 98765'])
      expect(validAddress(ok)).toBe(true)
    for (const bad of ['javascript:alert(1)', 'http://example.com', '//evil.example', 'about', ''])
      expect(validAddress(bad)).not.toBe(true)
  })
})

describe('the ornament above the footer', () => {
  it('knows which part of the site a page is in', () => {
    expect(areaOf('/')).toBe('/')
    expect(areaOf('/journal')).toBe('/journal')
    expect(areaOf('/journal/introducing-pat-and-jk-co')).toBe('/journal')
    expect(areaOf('/collaborate/artists/')).toBe('/collaborate')
    expect(areaOf('/aboutus')).toBe('other')
    expect(areaOf('/privacy')).toBe('other')
    expect(areaOf('/about?x=1#top')).toBe('/about')
  })

  it('shows everywhere, only where ticked, or everywhere but there', () => {
    expect(ornamentShows('/journal/x', { where: 'every' })).toBe(true)
    expect(ornamentShows('/about', { where: 'only', pages: ['/about'] })).toBe(true)
    expect(ornamentShows('/', { where: 'only', pages: ['/about'] })).toBe(false)
    expect(ornamentShows('/about', { where: 'except', pages: ['/about'] })).toBe(false)
    expect(ornamentShows('/terms', { where: 'except', pages: ['/about'] })).toBe(true)
    expect(ornamentShows('/terms', { where: 'only', pages: ['other'] })).toBe(true)
  })
})

describe('moving the header and footer into the admin', () => {
  let payload: Payload
  let id: number
  let tenantId: number

  // A brand of its own, with settings as production had them before the migration: the tabs empty
  beforeAll(async () => {
    payload = await getPayload({ config })
    const slug = `chrome-${Math.random().toString(36).slice(2, 10)}`
    tenantId = (
      await payload.create({
        collection: 'tenants',
        data: { name: 'Chrome test brand', slug } as never,
        overrideAccess: true,
      })
    ).id
    id = (
      await payload.create({
        collection: 'site-settings',
        data: {
          siteName: 'Chrome test brand',
          tenant: tenantId,
          email: 'hello@chrome.example.test',
          siteHeader: { links: [] },
          siteFooter: { columns: [], contact: { lines: [] }, bottomLinks: [] },
        } as never,
        overrideAccess: true,
        context: { disableRevalidate: true },
      })
    ).id
  })

  afterAll(async () => {
    await payload.delete({
      collection: 'site-settings',
      id,
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
    await payload.delete({ collection: 'tenants', id: tenantId, overrideAccess: true })
  })

  it('writes the November header and footer, and a second run changes nothing', async () => {
    await up({
      db: (payload.db as unknown as { drizzle: unknown }).drizzle,
      payload,
      req: {},
    } as never)
    const once = await payload.findByID({ collection: 'site-settings', id, depth: 0 })
    const expected = defaultChrome(once)
    expect(once.siteHeader?.links?.map((l) => [l.label, l.page])).toEqual(
      expected.siteHeader.links.map((l) => [l.label, l.page]),
    )
    expect(once.siteFooter?.columns?.map((c) => c.heading)).toEqual([
      'The house',
      'Ventures',
      'Work with us',
    ])
    expect(once.siteFooter?.contact?.lines?.at(-1)).toMatchObject({ value: '/help', text: 'Help' })
    expect(once.siteFooter?.ornament?.style).toBe('wreath')

    // The founder's own change survives a second run
    await payload.update({
      collection: 'site-settings',
      id,
      data: { siteHeader: { links: [{ label: 'Only', page: '/journal' }] } } as never,
      overrideAccess: true,
      context: { disableRevalidate: true },
    })
    await up({
      db: (payload.db as unknown as { drizzle: unknown }).drizzle,
      payload,
      req: {},
    } as never)
    const twice = await payload.findByID({ collection: 'site-settings', id, depth: 0 })
    expect(twice.siteHeader?.links?.map((l) => l.label)).toEqual(['Only'])
    expect(twice.siteFooter?.columns).toHaveLength(3)
  })
})
