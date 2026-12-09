import type { SiteSetting } from '@/payload-types'

import { hasSocialIcon, SOCIAL_ICON_BODY } from '@/brands/socialIcons'
import { defaultChrome, isExternal, linkHref, type SiteLink } from '@/site/chrome'
import { directionsUrl, officeLines } from '@/utilities/address'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import Link from '@/components/IntentLink'
import React from 'react'

import { FooterOrnament } from './FooterOrnament'

type Props = {
  settings: SiteSetting | null
}

type Social = NonNullable<SiteSetting['socials']>[number]

/** The four PJK accounts of the brief, in its order. One not yet set in the admin is left out. */
const SOCIAL_ORDER = ['instagram', 'linkedin', 'facebook', 'x'] as const
const SOCIAL_NAMES: Record<(typeof SOCIAL_ORDER)[number], string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  x: 'X',
}

type Footer = NonNullable<SiteSetting['siteFooter']>
type Media = { url?: string | null; width?: number | null; height?: number | null }

/** An uploaded picture, when the admin holds one */
const picture = (value: unknown): Media | null =>
  value && typeof value === 'object' && (value as Media).url ? (value as Media) : null

/** A footer link from the admin: a page of the site, or an address that opens in a new tab */
const FooterLink: React.FC<{ link: SiteLink; className: string }> = ({ link, className }) => {
  const href = linkHref(link)
  if (!href || !link.label) return null
  return isExternal(href) ? (
    <a className={className} href={href} rel="noopener noreferrer" target="_blank">
      {link.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link className={className} href={href}>
      {link.label}
    </Link>
  )
}

/** A Get in touch line: an email address, a page of the site or a link elsewhere */
const ContactLink: React.FC<{ value: string; text?: string | null }> = ({ value, text }) => {
  const v = value.trim()
  const className = 'footer-link underline'
  if (/^\S+@\S+\.\S+$/.test(v) && !v.includes('/'))
    return (
      <a className={className} href={`mailto:${v}`}>
        {text || v}
      </a>
    )
  return <FooterLink className={className} link={{ label: text || v, page: 'other', url: v }} />
}

/** The address on two lines, as on the design: the street, then the town and country */
const twoLines = (lines: string[]) => {
  const half = Math.ceil(lines.length / 2)
  return [lines.slice(0, half).join(', '), lines.slice(half).join(', ')].filter(Boolean)
}

/**
 * The footer of the founder's design (Footer.html; the brief, section 2), every part of it set in
 * the admin since 9 December 2026 (Site settings, Footer tab; src/site/chrome.ts): the ornament
 * between two gold lines, then the green block with the mark, the line about the house, the
 * social accounts, the office with Get directions, the link columns and Get in touch, and the
 * bottom bar with the copyright, its links and Back to top. The design's Cookie settings link is
 * for when non-essential cookies are used (the brief, section 13); the site sets only the cookies
 * it needs to work, so there are no choices to offer and no link.
 */
export const SiteFooter: React.FC<Props> = ({ settings }) => {
  const year = new Date().getFullYear()
  const name = settings?.siteName || 'PAT & J.K. Co.'
  // Everything below comes from the admin (Site settings, Footer tab); a brand with no settings
  // yet shows the November design
  const footer: Footer = settings?.siteFooter ?? (defaultChrome({}).siteFooter as Footer)
  // The house's name by default (the founder, 1 December 2026: "© 2026 PAT & J.K. Co.")
  const copyright = footer.copyright?.trim() || name
  const socials = footer.showSocials
    ? SOCIAL_ORDER.map((platform) =>
        settings?.socials?.find((s: Social) => s.platform === platform && s.url),
      ).filter((s): s is Social => Boolean(s))
    : []
  const office = footer.office?.show === false ? [] : twoLines(officeLines(settings))
  const directions = footer.office?.directions === false ? null : directionsUrl(settings)
  const columns = (footer.columns ?? []).filter((c) => c.heading || c.links?.length)
  const contactLines = (footer.contact?.lines ?? []).filter((l) => l.label && l.value)
  const ornament = footer.ornament
  const ornamentPicture = picture(ornament?.image)
  const logo = picture(footer.logo)

  return (
    <footer className="site-footer">
      {!ornament?.style ||
      ornament.style === 'none' ||
      (ornament.style === 'image' && !ornamentPicture) ? (
        <div aria-hidden className="pb-14 pt-2" />
      ) : (
        <FooterOrnament
          height={ornamentPicture?.height ?? 68}
          lines={ornament.lines !== false}
          pages={ornament.pages}
          src={ornamentPicture ? getMediaUrl(ornamentPicture.url) : '/brand/wreath.png'}
          style={ornament.style}
          where={ornament.where}
          width={ornamentPicture?.width ?? 44}
        />
      )}

      <div className="on-dark bg-primary">
        <div className="container flex flex-wrap gap-x-14 gap-y-10 pb-10 pt-14">
          <div className="min-w-0 flex-[1_1_300px]">
            <Link aria-label={`${name}, home`} className="inline-block" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element -- a 6 KB transparent mark */}
              <img
                alt={logo ? name : 'PJK'}
                className="mb-[22px] block h-auto w-32 sm:w-40"
                height={logo?.height ?? 77}
                src={logo ? getMediaUrl(logo.url) : '/brand/pjk-monogram-light.png'}
                width={logo?.width ?? 160}
              />
            </Link>
            {footer.blurb?.trim() && (
              <p className="mb-5 max-w-[340px] whitespace-pre-line text-lg leading-relaxed">
                {footer.blurb.trim()}
              </p>
            )}
            {socials.length > 0 && (
              <ul className="mb-7 flex gap-3.5">
                {socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      aria-label={`PJK on ${SOCIAL_NAMES[social.platform as keyof typeof SOCIAL_NAMES]} (opens in a new tab)`}
                      className="footer-social"
                      href={social.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {hasSocialIcon(social.platform) && (
                        <svg
                          aria-hidden
                          className="size-5"
                          dangerouslySetInnerHTML={{ __html: SOCIAL_ICON_BODY[social.platform] }}
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          viewBox="0 0 24 24"
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {office.length > 0 && (
              <>
                {footer.office?.heading?.trim() && (
                  <p className="footer-heading mb-2.5">{footer.office.heading.trim()}</p>
                )}
                <address className="not-italic">
                  <p className="mb-1.5 text-base leading-relaxed">
                    {office.map((line, i) => (
                      <React.Fragment key={line}>
                        {i > 0 && <br />}
                        {line}
                      </React.Fragment>
                    ))}
                  </p>
                  {footer.office?.note?.trim() && (
                    <p className="mb-2.5 text-base italic text-[#d6dfd8]">
                      {footer.office.note.trim()}
                    </p>
                  )}
                  {directions && (
                    <a
                      className="footer-link footer-caps underline underline-offset-[5px]"
                      href={directions}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Get directions
                      <span className="sr-only"> (opens a map in a new tab)</span>
                    </a>
                  )}
                </address>
              </>
            )}
          </div>

          <div className="flex min-w-0 flex-[2.2_1_520px] flex-col gap-9">
            {/* On a phone, a fixed grid of two columns, the third link column across both, so
                every phone shows the same footer; from 640 pixels, the columns side by side */}
            {columns.length > 0 && (
              <nav
                aria-label="Footer"
                className="grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-10"
              >
                {columns.map((column, i) => (
                  <div
                    // An odd last column spans the phone's two columns, as the third did
                    className={`min-w-0 sm:flex-[1_1_160px] ${i === columns.length - 1 && columns.length % 2 === 1 ? 'col-span-2' : ''}`}
                    key={column.id ?? i}
                  >
                    {column.heading && <p className="footer-heading mb-4">{column.heading}</p>}
                    <ul className="flex flex-col gap-[11px] text-lg">
                      {(column.links ?? []).map((link, j) => (
                        <li key={link.id ?? j}>
                          <FooterLink className="footer-link" link={link} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            )}

            {(footer.contact?.heading?.trim() || contactLines.length > 0) && (
              <div className={columns.length > 0 ? 'border-t border-[#3f5a4a] pt-6' : ''}>
                {footer.contact?.heading?.trim() && (
                  <p className="footer-heading mb-4">{footer.contact.heading.trim()}</p>
                )}
                <ul className="grid grid-cols-2 gap-x-6 gap-y-[18px] text-base sm:flex sm:flex-wrap sm:gap-x-10 sm:text-[17px]">
                  {contactLines.map((line, i) => (
                    <li
                      className="min-w-0 [overflow-wrap:anywhere] sm:flex-[1_1_160px]"
                      key={line.id ?? i}
                    >
                      <span className="block text-sm text-[#a9bcae]">{line.label}</span>
                      <ContactLink text={line.text} value={line.value} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="container">
          <div className="flex flex-col gap-x-7 gap-y-3 border-t border-[#3f5a4a] pb-[26px] pt-5 text-[15px] text-[#d6dfd8] sm:flex-row sm:flex-wrap sm:justify-between">
            <p>
              © {year} {copyright}
            </p>
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {(footer.bottomLinks ?? []).map((link, i) => (
                <li key={link.id ?? i}>
                  <FooterLink className="footer-link underline" link={link} />
                </li>
              ))}
              {footer.backToTop !== false && (
                <li>
                  <a className="footer-link underline" href="#top">
                    Back to top ↑
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
