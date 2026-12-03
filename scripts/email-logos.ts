import sharp from 'sharp'
import path from 'node:path'

/**
 * Draws the two copies of the PJK logo the emails show, from the transparent original
 * (public/brand/pjk-logo-email.png): one on the white of the letter, for the header, and one on
 * the ivory of the footer. Each has a margin of its own colour with rounded corners, so in light
 * mode it is unseen, and in dark mode the green logo sits on a small light panel. Mail apps darken
 * backgrounds and text but never recolour a picture, so this holds in every app, including those
 * that ignore the emails' dark-mode styles (Ticket #15, point 8).
 */
const brand = path.resolve(import.meta.dirname, '../public/brand')
const PAD = 24

const source = sharp(path.join(brand, 'pjk-logo-email.png'))
const { width = 0, height = 0 } = await source.metadata()
const logo = await source.png().toBuffer()
const w = width + PAD * 2
const h = height + PAD * 2

for (const [name, fill] of [
  ['pjk-logo-email-on-white.png', '#ffffff'],
  ['pjk-logo-email-on-ivory.png', '#faf8f4'],
] as const) {
  const panel = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="16" fill="${fill}"/></svg>`,
  )
  await sharp(panel)
    .composite([{ input: logo, top: PAD, left: PAD }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(brand, name))
  console.log(`public/brand/${name} (${w} x ${h})`)
}
