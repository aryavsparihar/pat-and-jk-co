/**
 * The house's own marks, which a card can show at its top without uploading them: the files in
 * public/brand, at the heights of the Work with us design (one alone, or two side by side).
 */
export const BRAND_MARKS = [
  {
    label: 'The flowered P',
    value: 'wreath',
    src: '/brand/wreath.png',
    alt: '',
    width: 44,
    height: 68,
    heights: { alone: 'h-[68px]', pair: 'h-[56px]' },
  },
  {
    label: 'The PJK monogram',
    value: 'pjk',
    src: '/brand/pjk-monogram.png',
    alt: 'PJK',
    width: 432,
    height: 209,
    heights: { alone: 'h-[50px]', pair: 'h-[38px]' },
  },
  {
    label: 'The Phulhaar Gallery logo',
    value: 'phulhaar',
    src: '/brand/phulhaar-logo.png',
    alt: 'Phulhaar Gallery',
    width: 342,
    height: 259,
    heights: { alone: 'h-16', pair: 'h-16' },
  },
] as const
