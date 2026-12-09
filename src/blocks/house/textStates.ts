/**
 * The choices of type the founder asked for (his email of 9 December 2026: bold, fonts and
 * pictures in the text). Each is one of the site's own faces, sizes or inks, so a page stays in
 * the house's design whatever is chosen. The site paints them by name (HouseRichText), and the
 * admin with the styles below.
 */
export const TEXT_STATES = {
  font: {
    display: {
      label: 'Cormorant (the headings’ face)',
      css: { 'font-family': 'var(--font-display, "Cormorant Garamond"), serif' },
    },
    reading: {
      label: 'EB Garamond (the reading face)',
      css: { 'font-family': 'var(--font-body, "EB Garamond"), serif' },
    },
    capitals: {
      label: 'Marcellus (Phulhaar’s capitals)',
      css: { 'font-family': 'var(--font-marcellus, Marcellus), serif' },
    },
    smallcaps: {
      label: 'Small capitals, spaced',
      css: { 'font-variant-caps': 'all-small-caps', 'letter-spacing': '0.14em' },
    },
  },
  size: {
    larger: { label: 'Larger', css: { 'font-size': '1.3em' } },
    smaller: { label: 'Smaller', css: { 'font-size': '0.85em' } },
  },
  ink: {
    green: { label: 'House green', css: { color: '#12291d' } },
    gold: { label: 'Gold', css: { color: '#9a6f1c' } },
    rose: { label: 'Phulhaar rose', css: { color: '#b23a6b' } },
    muted: { label: 'Soft grey-green', css: { color: '#56665b' } },
  },
} as const
