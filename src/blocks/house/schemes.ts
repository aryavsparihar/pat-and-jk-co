/**
 * The backgrounds a section, or a card, can have (the founder's email of 9 December 2026: "the
 * colour scheme options also"). Each is a pairing already in the house's design, so any choice
 * keeps the text readable: the page's own ivory, the linen of the cards, Phulhaar's cream with
 * its gold rule, plain white, and the house green of the footer with light text.
 */
export const SCHEMES = [
  { label: 'The page (ivory)', value: 'page' },
  { label: 'Linen', value: 'linen' },
  { label: 'Phulhaar cream, with a gold rule', value: 'cream' },
  { label: 'White', value: 'white' },
  { label: 'House green, with light text', value: 'green' },
] as const

export type Scheme = (typeof SCHEMES)[number]['value']

/** The class that paints a scheme (globals.css, .scheme-*) */
export const schemeClass = (scheme?: string | null): string | undefined =>
  scheme && scheme !== 'page' ? `scheme-${scheme}` : undefined

/** The backgrounds a whole page can have: as a section's, with Phulhaar's cream without its rule */
export const PAGE_BACKGROUNDS = [
  { label: 'Ivory (the house’s own)', value: 'page' },
  { label: 'Linen', value: 'linen' },
  { label: 'Phulhaar cream', value: 'phulhaar' },
  { label: 'White', value: 'white' },
  { label: 'House green, with light text', value: 'green' },
] as const

/**
 * The backgrounds an application page can have: the light ones only, so the form's fields, labels
 * and buttons stay as readable as they were designed
 */
export const APPLY_BACKGROUNDS = PAGE_BACKGROUNDS.filter((b) => b.value !== 'green')

type ApplySettings = {
  applyBackgrounds?: {
    artists?: string | null
    partners?: string | null
    curators?: string | null
  } | null
} | null

/** The class that paints an application page, as chosen in Site settings */
export const applyBackground = (
  settings: ApplySettings | undefined,
  form: 'artists' | 'partners' | 'curators',
): string | undefined => {
  const chosen = settings?.applyBackgrounds?.[form]
  return APPLY_BACKGROUNDS.some((b) => b.value === chosen) ? schemeClass(chosen) : undefined
}
