/**
 * The header and footer as the founder edits them in the admin (Site settings, Header and Footer
 * tabs; his email of 9 December 2026). This file holds what the admin offers and what the site
 * started with: the pages a link can open, the parts of the site an ornament can show on, and
 * the links and wording of the November design, which the seed and the migration that moved the
 * header and footer into the admin both write.
 */

/** The site's pages a header or footer link can open, as the admin lists them */
export const SITE_PAGES = [
  { label: 'Home', value: '/' },
  { label: 'About', value: '/about' },
  { label: 'Ventures', value: '/ventures' },
  { label: 'Phulhaar Gallery', value: '/ventures/phulhaar-gallery' },
  { label: 'Leadership', value: '/leadership' },
  { label: 'Journal', value: '/journal' },
  { label: 'Work with us', value: '/collaborate' },
  { label: 'Current openings (on Work with us)', value: '/collaborate#openings' },
  { label: 'Artist application', value: '/collaborate/artists' },
  { label: 'Trade account application', value: '/collaborate/partners' },
  { label: 'Guest curator application', value: '/collaborate/curators' },
  { label: 'Sign in', value: '/collaborate/signin' },
  { label: 'Your account', value: '/account' },
  { label: 'Contact', value: '/contact' },
  { label: 'Help Center', value: '/help' },
  { label: 'Privacy policy', value: '/privacy' },
  { label: 'Terms', value: '/terms' },
] as const

/** The choice for a link to somewhere not in the list */
export const OTHER_ADDRESS = 'other'

/**
 * The parts of the site an ornament can be shown on or left off. Each is a path and everything
 * under it ("Journal" is the Journal page and every post); Home is the home page alone, and
 * "Other pages" is every page none of the others covers, such as the privacy policy.
 */
export const SITE_AREAS = [
  { label: 'Home', value: '/' },
  { label: 'About', value: '/about' },
  { label: 'Ventures, and each venture’s page', value: '/ventures' },
  { label: 'Leadership', value: '/leadership' },
  { label: 'Journal, and each post', value: '/journal' },
  { label: 'Work with us, and the application pages', value: '/collaborate' },
  { label: 'Contact', value: '/contact' },
  { label: 'Your account pages', value: '/account' },
  { label: 'Other pages (privacy policy, terms and the like)', value: 'other' },
] as const

export type SiteLink = {
  label?: string | null
  page?: string | null
  url?: string | null
  newTab?: boolean | null
}

/** Where a header or footer link goes: a page from the list, or the address typed in */
export const linkHref = (link: SiteLink): string | null => {
  if (link.page && link.page !== OTHER_ADDRESS) return link.page
  const url = link.url?.trim()
  return url || null
}

/** Whether an address leaves the site, so it opens in a new tab and says so */
export const isExternal = (href: string) => /^(https?:)?\/\//i.test(href)

/** A link the admin accepts when "Another address" is chosen */
export const validAddress = (value: unknown): true | string => {
  if (!value || typeof value !== 'string' || !value.trim())
    return 'Please type the address, or choose a page from the list.'
  const v = value.trim()
  if (/^\/(?!\/)\S*$/.test(v)) return true
  if (/^#[\w-]+$/.test(v)) return true
  if (/^https:\/\/\S+$/i.test(v)) return true
  if (/^mailto:\S+@\S+$/i.test(v) || /^tel:\+?[\d\s()-]+$/i.test(v)) return true
  return 'Use a page on this site (starting /), a section of the page (starting #), a full link (starting https://), mailto: or tel:.'
}

/** The part of the site a path belongs to, as SITE_AREAS names them */
export const areaOf = (pathname: string): string => {
  const path = pathname.split(/[?#]/)[0]!.replace(/\/+$/, '') || '/'
  if (path === '/') return '/'
  const area = SITE_AREAS.find(
    (a) =>
      a.value !== '/' &&
      a.value !== 'other' &&
      (path === a.value || path.startsWith(`${a.value}/`)),
  )
  return area?.value ?? 'other'
}

export type OrnamentPlaces = {
  where?: 'every' | 'only' | 'except' | null
  pages?: string[] | null
}

/** Whether the footer's ornament shows on a page */
export const ornamentShows = (pathname: string, places: OrnamentPlaces): boolean => {
  const where = places.where ?? 'every'
  if (where === 'every') return true
  const listed = (places.pages ?? []).includes(areaOf(pathname))
  return where === 'only' ? listed : !listed
}

const to = (label: string, page: string) => ({ label, page })

/** The six header links of the founder's brief (25 November 2026, section 2), in his order */
export const DEFAULT_HEADER_LINKS = [
  to('About', '/about'),
  to('Ventures', '/ventures'),
  to('Leadership', '/leadership'),
  to('Journal', '/journal'),
  to('Work with us', '/collaborate'),
  to('Contact', '/contact'),
]

export const DEFAULT_FOOTER_BLURB =
  'A house for art and craft from Kathua, Jammu and Kashmir, in India’s far north.'

/** The footer's three link columns of the design (Footer.html) */
export const DEFAULT_FOOTER_COLUMNS = [
  {
    heading: 'The house',
    links: [
      to('About', '/about'),
      to('Leadership', '/leadership'),
      to('Journal', '/journal'),
      to('Contact', '/contact'),
    ],
  },
  { heading: 'Ventures', links: [to('Phulhaar Gallery by PJK', '/ventures/phulhaar-gallery')] },
  {
    heading: 'Work with us',
    links: [
      to('Apply as an artist', '/collaborate/artists'),
      to('Apply for a trade account', '/collaborate/partners'),
      to('Apply as a guest curator', '/collaborate/curators'),
      to('Current openings', '/collaborate#openings'),
      to('Sign in', '/collaborate/signin'),
    ],
  },
]

/** Get in touch: the three addresses from the Contact tab as they were, then the Help Center */
export const defaultContactLines = (emails: {
  email?: string | null
  businessEmail?: string | null
  technicalEmail?: string | null
}) => [
  ...[
    { label: 'General enquiries', value: emails.email },
    { label: 'Business and trade', value: emails.businessEmail },
    { label: 'Website and account help', value: emails.technicalEmail },
  ].filter((line): line is { label: string; value: string } => Boolean(line.value)),
  { label: 'Help Center', value: '/help', text: 'Help' },
]

export const DEFAULT_BOTTOM_LINKS = [to('Privacy policy', '/privacy')]

/**
 * Everything the Header and Footer tabs hold, as the November design had it: what the seed
 * writes for a new brand, and what the migration writes into a brand whose tabs are empty.
 */
export const defaultChrome = (emails: Parameters<typeof defaultContactLines>[0]) => ({
  siteHeader: { links: DEFAULT_HEADER_LINKS, menuEmail: true },
  siteFooter: {
    ornament: { style: 'wreath' as const, lines: true, where: 'every' as const, pages: [] },
    blurb: DEFAULT_FOOTER_BLURB,
    showSocials: true,
    office: { show: true, heading: 'Office', note: 'Visits by appointment', directions: true },
    columns: DEFAULT_FOOTER_COLUMNS,
    contact: { heading: 'Get in touch', lines: defaultContactLines(emails) },
    bottomLinks: DEFAULT_BOTTOM_LINKS,
    backToTop: true,
  },
})
