import type { SiteSetting } from '@/payload-types'

import React from 'react'

import { DEFAULT_HEADER_LINKS, isExternal, linkHref } from '@/site/chrome'

import { HeaderClient, type NavItem } from './HeaderClient'

/**
 * The header's links come from the admin (Site settings, Header tab; src/site/chrome.ts), in the
 * founder's order. A brand with no settings yet shows the six links of his brief.
 */
const headerNav = (settings: SiteSetting | null): NavItem[] =>
  (settings ? (settings.siteHeader?.links ?? []) : DEFAULT_HEADER_LINKS).flatMap((link) => {
    const href = linkHref(link)
    return href && link.label ? [{ href, label: link.label, external: isExternal(href) }] : []
  })

export const SiteHeader: React.FC<{ settings: SiteSetting | null }> = ({ settings }) => (
  <HeaderClient
    contactEmail={settings?.siteHeader?.menuEmail === false ? null : (settings?.email ?? null)}
    nav={headerNav(settings)}
    siteName={settings?.siteName || 'PAT & J.K. Co.'}
  />
)
