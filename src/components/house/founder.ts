/**
 * How the founder appears wherever he is named with PJK (the founder's brief of 25 November 2026,
 * section 1): his name, and both titles, always together and in this order.
 */
export const FOUNDER_NAME = 'Yuvraj Singh Pathania'
export const FOUNDER_TITLES = [
  'Proprietor, PAT & J.K. Co.',
  'Founder and Creative Director, Phulhaar Gallery',
] as const
/** A square crop of the portrait on the Leadership page, 528 pixels, for up to 264 on screen */
export const FOUNDER_PORTRAIT = '/brand/people/yuvraj-portrait.webp'
export const FOUNDER_PORTRAIT_ALT = `Portrait of ${FOUNDER_NAME}`

/**
 * How the founder signs every automated email, on three lines (Ticket #15, point 5, 3 December
 * 2026). The emails write "&" where the site's pages write "and", as he set it out.
 */
export const EMAIL_SIGNATURE = [
  FOUNDER_NAME,
  'Proprietor, PAT & J.K. Co.',
  'Founder & Creative Director, Phulhaar Gallery',
].join('\n')
