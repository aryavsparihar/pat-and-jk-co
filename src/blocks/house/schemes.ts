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
