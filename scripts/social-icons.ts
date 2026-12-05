import sharp from 'sharp'
import path from 'node:path'

import { SOCIAL_PLATFORMS, socialIconSvg } from '../src/brands/socialIcons'

/**
 * Draws the email copies of the platform marks: PNG, in the letterhead's green, twice the size
 * they are shown at so they are sharp on phone screens. Run after changing src/brands/socialIcons.ts.
 *
 * Each mark sits on a small tile in the footer's own light colour: unseen in light mode, and in
 * dark mode it keeps the green mark visible, since mail apps darken the background but never
 * recolour a picture (Ticket #15, point 8).
 */
const GREEN = '#0f2a18'
const PANEL = '#faf8f4'
const SIZE = 48
const MARK = 36
const out = path.resolve(import.meta.dirname, '../public/brand/social')

const tile = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="10" fill="${PANEL}"/></svg>`,
)

for (const platform of SOCIAL_PLATFORMS) {
  const mark = await sharp(Buffer.from(socialIconSvg(platform, GREEN, 96)), { density: 300 })
    .resize(MARK, MARK)
    .png()
    .toBuffer()
  await sharp(tile)
    .composite([{ input: mark, gravity: 'centre' }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(out, `${platform}.png`))
  console.log(`public/brand/social/${platform}.png`)
}
