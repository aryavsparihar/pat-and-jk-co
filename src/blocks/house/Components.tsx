import React, { Fragment } from 'react'

import type { BlockContext } from '@/blocks/types'
import { phulhaarSocialLinks, SOCIAL_ICON_BODY } from '@/brands/socialIcons'
import { ContactForm } from '@/components/contact/ContactForm'
import { FounderCredit } from '@/components/house/FounderCredit'
import { FounderSignature } from '@/components/house/FounderSignature'
import { FramedPhulhaar } from '@/components/house/FramedPhulhaar'
import { FOUNDER_PORTRAIT, FOUNDER_PORTRAIT_ALT } from '@/components/house/founder'
import { HouseSection } from '@/components/house/HouseSection'
import { JournalEntry } from '@/components/house/JournalEntry'
import { JournalList } from '@/components/house/JournalList'
import { Thread } from '@/components/house/Thread'
import Link from '@/components/IntentLink'
import { createFormToken } from '@/members/formToken'
import type { Media } from '@/payload-types'
import { isExternal, linkHref, type SiteLink } from '@/site/chrome'
import { directionsUrl, officeLines } from '@/utilities/address'
import { getPosts } from '@/utilities/queries'
import { cn } from '@/utilities/ui'

import { BRAND_MARKS } from './brandMarks'
import { HouseRichText, hasText } from './HouseRichText'
import { schemeClass } from './schemes'

/*
 * How each section of a house page looks (src/blocks/house/config.ts): the same classes the
 * pages were written with in November 2026, so a page built from sections looks as it did.
 */

type Common = {
  id?: string | null
  label?: string | null
  thread?: boolean | null
  scheme?: string | null
  anchor?: string | null
  ctx: BlockContext
}
type Action = SiteLink & { style?: string | null; id?: string | null }
type Row = { id?: string | null; title: string; text?: string | null }

const LAST = 'pb-[clamp(4rem,8vw,6.875rem)]'

const media = (value: unknown): Media | null =>
  value && typeof value === 'object' && (value as Media).url ? (value as Media) : null

/** The house's name never breaks across lines */
export const keepName = (text: string) => text.replace(/PAT & J\.K\. Co\./g, 'PAT & J.K. Co.')

/** Lines typed with Return, each kept apart for screen readers by a space before the break */
const Lines: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line}
          {i < lines.length - 1 && (
            <>
              {line.endsWith(' ') ? '' : ' '}
              <br />
            </>
          )}
        </Fragment>
      ))}
    </>
  )
}

const ACTION_CLASS: Record<string, string> = {
  button: 'house-btn',
  link: 'house-tl',
  plain: 'text-base',
}

const ActionLink: React.FC<{ link: Action; className?: string }> = ({ link, className }) => {
  const href = linkHref(link)
  if (!href || !link.label) return null
  const cls = cn(ACTION_CLASS[link.style ?? 'link'] ?? 'house-tl', className)
  if (isExternal(href))
    return (
      <a className={cls} href={href} rel="noopener noreferrer" target="_blank">
        {link.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  if (/^(mailto:|tel:|#)/.test(href))
    return (
      <a className={cls} href={href}>
        {link.label}
      </a>
    )
  return (
    <Link className={cls} href={href}>
      {link.label}
    </Link>
  )
}

const Actions: React.FC<{ links?: Action[] | null; className?: string }> = ({
  links,
  className,
}) => {
  if (!links?.length) return null
  // One button stands on its own, one link sits in a paragraph of its own, as the pages were
  // written; several share a row
  if (links.length === 1 && links[0]!.style === 'button')
    return <ActionLink className={cn('mt-3', className)} link={links[0]!} />
  if (links.length === 1)
    return (
      <p className={cn('mt-3', className)}>
        <ActionLink link={links[0]!} />
      </p>
    )
  return (
    <p className={cn('mt-3 flex flex-wrap items-center gap-x-8 gap-y-4', className)}>
      {links.map((link, i) => (
        <ActionLink key={link.id ?? i} link={link} />
      ))}
    </p>
  )
}

/** A section: the thread above it, its background, its label in the margin, and its content */
const Band: React.FC<{
  common: Common
  hero?: boolean
  /** The section sets its own margins in className */
  bare?: boolean
  className?: string
  contentClassName?: string
  children: React.ReactNode
}> = ({ common, hero, bare, className, contentClassName, children }) => (
  <>
    {common.thread && !common.ctx.isFirst && (
      <div className="house-wrap">
        <Thread />
      </div>
    )}
    <div className={schemeClass(common.scheme)}>
      <div className="house-wrap">
        <HouseSection
          bare={bare}
          className={cn(common.ctx.isLast && !bare && LAST, className)}
          contentClassName={contentClassName}
          hero={hero}
          id={common.anchor || undefined}
          label={common.label ?? ''}
        >
          {children}
        </HouseSection>
      </div>
    </div>
  </>
)

const Portrait: React.FC<{ value: unknown; className: string }> = ({ value, className }) => {
  const pic = media(value)
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small square portrait
    <img
      alt={pic ? (pic.alt ?? '') : FOUNDER_PORTRAIT_ALT}
      className={cn('rounded-full object-cover', className)}
      height={pic?.height ?? 528}
      src={pic?.url ?? FOUNDER_PORTRAIT}
      width={pic?.width ?? 528}
    />
  )
}

const roman = (n: number) =>
  [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ].reduce<[number, string]>(
    ([left, out], [value, letters]) => {
      while (left >= (value as number)) {
        left -= value as number
        out += letters
      }
      return [left, out]
    },
    [n, ''],
  )[1]

// The home page's opening

type OpeningProps = Common & {
  mark?: unknown
  heading: string
  text?: string | null
  links?: Action[] | null
  animate?: boolean | null
}

export const HouseOpeningBlock: React.FC<OpeningProps> = (props) => {
  const { mark, heading, text, links, animate } = props
  const pic = media(mark)
  const line = (delay: string) => (animate ? `intro-line ${delay}` : '')
  return (
    <div className={schemeClass(props.scheme)} id={props.anchor || undefined}>
      <section className="house-wrap flex flex-col items-center pb-[clamp(4rem,8vw,6rem)] pt-[clamp(3.5rem,7vw,5.5rem)] text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- the transparent monogram as given */}
        <img
          alt={pic ? (pic.alt ?? '') : 'PJK monogram'}
          className={cn(
            animate && 'intro-mark',
            'mb-[clamp(2.5rem,5vw,3.5rem)] block h-auto w-[min(270px,70vw)]',
          )}
          height={pic?.height ?? 209}
          src={pic?.url ?? '/brand/pjk-monogram.png'}
          width={pic?.width ?? 432}
        />
        <h1
          className={cn(
            line('[--intro-delay:0.95s]'),
            'mb-7 max-w-[820px] font-display text-[clamp(2.5rem,5.5vw,4rem)] font-normal leading-[1.08] text-primary',
          )}
        >
          <Lines text={heading} />
        </h1>
        {text && (
          <p
            className={cn(
              line('[--intro-delay:1.05s]'),
              'mb-10 max-w-[720px] text-[clamp(1.2rem,1.8vw,1.375rem)] leading-[1.65]',
            )}
          >
            {text}
          </p>
        )}
        {links?.map((link, i) => (
          <ActionLink className={line('[--intro-delay:1.15s]')} key={link.id ?? i} link={link} />
        ))}
      </section>
    </div>
  )
}

// A page's opening

export const HouseTitleBlock: React.FC<
  Common & { heading?: string | null; lead?: string | null }
> = (props) => (
  <Band common={props} hero>
    {props.heading && <h1 className="house-h1">{keepName(props.heading)}</h1>}
    {props.lead && <p className="house-lead m-0">{props.lead}</p>}
  </Band>
)

// A venture's opening

type VentureOpeningProps = Common & {
  breadcrumb?: boolean | null
  heading: string
  shortName?: string | null
  subtitle?: string | null
  brandMark?: string | null
  logo?: unknown
  small?: string | null
  text?: unknown
  note?: unknown
}

export const HouseVentureOpeningBlock: React.FC<VentureOpeningProps> = (props) => {
  const pic = media(props.logo)
  const mark = BRAND_MARKS.find((m) => m.value === props.brandMark)
  const logo = pic
    ? { src: pic.url!, alt: pic.alt ?? '', width: pic.width ?? 320, height: pic.height ?? 240 }
    : mark
  return (
    <div className={schemeClass(props.scheme)} id={props.anchor || undefined}>
      <div className="house-wrap">
        {props.breadcrumb && (
          <nav aria-label="Breadcrumb" className="house-small pt-9 text-[13px]">
            <Link className="tap !text-[var(--muted-ink)]" href="/ventures">
              Ventures
            </Link>
            <span aria-hidden className="mx-2">
              ›
            </span>
            <span aria-current="page">{props.shortName || props.heading}</span>
          </nav>
        )}
        <section className="flex flex-col items-center pb-[clamp(3.5rem,7vw,5.5rem)] pt-12 text-center">
          <h1 className="mb-4 font-[family-name:var(--font-marcellus)] text-[clamp(2.75rem,6.5vw,4.75rem)] font-normal leading-[1.05] text-primary">
            {keepName(props.heading)}
          </h1>
          {props.subtitle && (
            <p className="mb-14 font-display text-[1.75rem] italic">{props.subtitle}</p>
          )}
          {logo && (
            <div className="mb-14 max-w-full border border-[#e3d8c2] px-[clamp(1.5rem,4vw,3rem)] py-9">
              {/* eslint-disable-next-line @next/next/no-img-element -- a transparent logo as given */}
              <img
                alt={logo.alt}
                className="block h-auto w-[320px] max-w-full"
                height={logo.height}
                src={logo.src}
                width={logo.width}
              />
            </div>
          )}
          {props.small && <p className="house-small mb-3.5 text-[15px]">{props.small}</p>}
          {/* The paragraph is in italic, so a word put in italic stands upright */}
          <HouseRichText
            data={props.text}
            paragraphClass="mb-7 max-w-[600px] font-display text-[clamp(1.4rem,2.4vw,1.75rem)] italic leading-[1.45] [&_em]:not-italic"
          />
          <HouseRichText
            data={props.note}
            paragraphClass="house-note m-0 font-display text-2xl italic [&_em]:not-italic"
          />
        </section>
      </div>
    </div>
  )
}

// Text

type TextProps = Common & {
  heading?: string | null
  lead?: string | null
  body?: unknown
  picture?: unknown
  pictureSide?: string | null
  links?: Action[] | null
  leadSize?: string | null
  facts?: { id?: string | null; title: string; value: string }[] | null
  socials?: string | null
}

const LARGE_LEAD =
  'mb-7 max-w-[680px] font-display text-[clamp(1.4rem,2.4vw,1.75rem)] leading-[1.45] text-primary'

/** The accounts a section can link to, in the order the founder gave them */
const SOCIALS: Record<string, readonly string[]> = {
  phulhaar: ['instagram', 'pinterest', 'facebook', 'x'],
}

const Socials: React.FC<{ which?: string | null; ctx: BlockContext }> = ({ which, ctx }) => {
  const order = which ? SOCIALS[which] : undefined
  if (!order) return null
  const all = phulhaarSocialLinks(ctx.settings?.phulhaarSocial)
  const socials = order.flatMap((p) => all.filter((s) => s.platform === p))
  if (!socials.length) return null
  return (
    <div className="mt-9 flex flex-wrap items-center gap-3.5">
      <span className="house-small mr-1.5 tracking-[0.16em]">Follow Phulhaar</span>
      {socials.map((social) => (
        <a
          aria-label={`Phulhaar Gallery on ${social.label} (opens in a new tab)`}
          className="flex size-11 items-center justify-center rounded-full border border-[#e3cfa3] transition-colors hover:border-[#c9952b]"
          href={social.url}
          key={social.platform}
          rel="noopener noreferrer"
          target="_blank"
        >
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
        </a>
      ))}
    </div>
  )
}

export const HouseTextBlock: React.FC<TextProps> = (props) => {
  const pic = media(props.picture)
  const facts = props.facts?.filter((f) => f.title && f.value) ?? []
  const words = (
    <>
      {props.heading && (
        <h2 className={cn('house-h2', props.socials === 'phulhaar' && 'max-w-[700px]')}>
          {keepName(props.heading)}
        </h2>
      )}
      {props.lead && (
        <p className={props.leadSize === 'large' ? LARGE_LEAD : 'house-lead'}>{props.lead}</p>
      )}
      <HouseRichText data={props.body} />
      {/* Above the social accounts the links sit closer, as on Phulhaar's page */}
      <Actions
        className={props.socials && props.socials !== 'none' ? 'mt-0 gap-x-7' : undefined}
        links={props.links}
      />
      <Socials ctx={props.ctx} which={props.socials} />
    </>
  )
  if (facts.length)
    return (
      <Band common={props} contentClassName="flex flex-wrap gap-12">
        <div className="min-w-0 flex-[999_1_480px]">{words}</div>
        <aside aria-label="Facts" className="flex-[1_1_240px] border-t border-[#9aa79e]">
          <dl>
            {facts.map((fact, i) => (
              <div className="border-b border-[#e3d8c2] py-[18px]" key={fact.id ?? i}>
                <dt className="house-small mb-1.5 text-xs tracking-[0.16em]">{fact.title}</dt>
                <dd className="m-0 text-lg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Band>
    )
  if (!pic) return <Band common={props}>{words}</Band>
  return (
    <Band
      common={props}
      contentClassName={cn(
        'flex flex-wrap items-start gap-10',
        props.pictureSide === 'left' ? '' : 'sm:flex-row-reverse',
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- a picture from the media library */}
      <img
        alt={pic.alt ?? ''}
        className="h-auto w-full max-w-[420px] flex-[1_1_280px]"
        height={pic.height ?? undefined}
        loading="lazy"
        src={pic.url!}
        width={pic.width ?? undefined}
      />
      <div className="min-w-0 flex-[1_1_420px]">{words}</div>
    </Band>
  )
}

// Numbered list

type RowsProps = Common & {
  heading?: string | null
  intro?: string | null
  introInk?: string | null
  numbering?: string | null
  after?: unknown
  rows?: Row[] | null
  links?: Action[] | null
  panel?: {
    show?: boolean | null
    label?: string | null
    heading?: string | null
    text?: string | null
    links?: Action[] | null
  } | null
}

const Panel: React.FC<{ panel: RowsProps['panel'] }> = ({ panel }) => {
  if (!panel?.show) return null
  const link = panel.links?.[0]
  return (
    <div className="mt-3 border border-[#e3cfa3] border-t-2 border-t-[#c9952b] bg-[#fdf8ee] p-[clamp(1.5rem,4vw,2.5rem)]">
      {panel.label && (
        <p className="house-small mb-3 tracking-[0.16em] !text-[#8a6516]">{panel.label}</p>
      )}
      {panel.heading && (
        <h2 className="mb-4 font-[family-name:var(--font-marcellus)] text-[clamp(1.75rem,3vw,2.25rem)] font-normal text-primary">
          {keepName(panel.heading)}
        </h2>
      )}
      {panel.text && <p className="house-p">{panel.text}</p>}
      {panel.links?.length === 1 && link ? (
        <ActionLink link={link} />
      ) : (
        <Actions links={panel.links} />
      )}
    </div>
  )
}

export const HouseRowsBlock: React.FC<RowsProps> = (props) =>
  props.numbering === 'headings' ? (
    <Band common={props} contentClassName="flex flex-col gap-9">
      {props.heading && <h2 className="house-h2 mb-0">{keepName(props.heading)}</h2>}
      {props.intro && <p className="house-p m-0">{props.intro}</p>}
      {props.rows?.map((row, i) => (
        <div key={row.id ?? i}>
          <h3 className="mb-2 font-display text-[1.6875rem] font-medium text-primary">
            {row.title}
          </h3>
          {row.text && <p className="house-p m-0">{row.text}</p>}
        </div>
      ))}
      <Panel panel={props.panel} />
      <Actions className="mt-0" links={props.links} />
    </Band>
  ) : (
    <Band common={props}>
      {props.heading && (
        <h2 className={cn('house-h2', props.intro && 'mb-3')}>{keepName(props.heading)}</h2>
      )}
      {props.intro && (
        <p className={cn('house-p mb-7', props.introInk === 'muted' && 'text-[var(--muted-ink)]')}>
          {props.intro}
        </p>
      )}
      <ol className="border-t border-[#9aa79e]">
        {props.rows?.map((row, i) => (
          <li className="house-row" key={row.id ?? i}>
            {props.numbering !== 'none' && (
              <span aria-hidden className="house-num">
                {props.numbering === 'numbers' ? i + 1 : roman(i + 1)}
              </span>
            )}
            <h3 className="house-rt m-0 font-normal">{row.title}</h3>
            {row.text && <p className="house-rb">{row.text}</p>}
          </li>
        ))}
      </ol>
      {hasText(props.after) ? (
        // A short note sits on the links' line, as Buying for your own home? beside the trade link
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3.5">
          {props.links?.map((link, i) => (
            <ActionLink key={link.id ?? i} link={link} />
          ))}
          <HouseRichText
            className="text-base text-[var(--muted-ink)]"
            data={props.after}
            paragraphClass="m-0"
          />
        </div>
      ) : (
        <Actions className="mt-8" links={props.links} />
      )}
      <Panel panel={props.panel} />
    </Band>
  )

// Feature with picture

type FeatureProps = Common & {
  picture?: unknown
  pictureSide?: string | null
  title?: string | null
  subtitle?: string | null
  body?: unknown
  links?: Action[] | null
  listHeading?: string | null
  list?: Row[] | null
}

export const HouseFeatureBlock: React.FC<FeatureProps> = (props) => {
  const pic = media(props.picture)
  const right = props.pictureSide === 'right'
  return (
    <Band common={props} contentClassName="flex flex-wrap items-center gap-12">
      <div className={cn('flex flex-[1_1_320px] justify-center pb-6 pt-2', right && 'sm:order-2')}>
        {pic ? (
          // eslint-disable-next-line @next/next/no-img-element -- a picture from the media library
          <img
            alt={pic.alt ?? ''}
            className="h-auto w-full max-w-[480px]"
            height={pic.height ?? undefined}
            src={pic.url!}
            width={pic.width ?? undefined}
          />
        ) : (
          <FramedPhulhaar />
        )}
      </div>
      <div className={cn('flex-[1_1_360px]', right && 'sm:order-1')}>
        {props.title && (
          <h2 className="mb-2.5 font-display text-[clamp(2.1rem,3.6vw,2.875rem)] font-normal leading-[1.1] text-primary">
            {props.title}
          </h2>
        )}
        {props.subtitle && (
          <p className="mb-6 font-display text-[1.375rem] italic">{props.subtitle}</p>
        )}
        <HouseRichText data={props.body} />
        <Actions links={props.links} />
      </div>
      {(props.listHeading || props.list?.length) && (
        <div className="flex-[1_1_100%] border-t border-[#9aa79e] pt-7 sm:order-3">
          {props.listHeading && (
            <h3 className="house-small mb-[22px] font-normal">{props.listHeading}</h3>
          )}
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-x-8 gap-y-7">
            {props.list?.map((item, i) => (
              <li key={item.id ?? i}>
                <p className="mb-1.5 font-display text-[1.5625rem] text-primary">{item.title}</p>
                {item.text && (
                  <p className="house-note m-0 text-[1.0625rem] leading-[1.6]">{item.text}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Band>
  )
}

// Letter

type LetterProps = Common & {
  portrait?: unknown
  showPortrait?: boolean | null
  heading?: string | null
  letter?: unknown
  signature?: boolean | null
  credit?: boolean | null
  links?: Action[] | null
}

export const HouseLetterBlock: React.FC<LetterProps> = (props) => (
  <Band common={props} contentClassName="flex flex-wrap items-start gap-10">
    {props.showPortrait !== false && (
      <Portrait className="size-[150px] flex-none" value={props.portrait} />
    )}
    <div className="min-w-0 flex-[1_1_420px]">
      {props.heading && (
        <h2 className="mb-[26px] font-display text-[clamp(2.25rem,4vw,3.25rem)] font-normal italic leading-[1.12] text-primary">
          {props.heading}
        </h2>
      )}
      {hasText(props.letter) && (
        <blockquote className="mb-7 max-w-[720px] font-display text-[clamp(1.3rem,2vw,1.5625rem)] leading-normal text-primary">
          <HouseRichText data={props.letter} paragraphClass="mb-[18px] last:mb-0" />
        </blockquote>
      )}
      {props.signature && (
        <FounderSignature animated className="mb-3.5 ml-[-6px] mt-1.5 w-[300px] max-w-full" />
      )}
      {props.credit && <FounderCredit />}
      <Actions className="mt-[18px]" links={props.links} />
    </div>
  </Band>
)

// Person

type PersonProps = Common & {
  portrait?: unknown
  size?: string | null
  name?: string | null
  titles?: string | null
  body?: unknown
  links?: Action[] | null
}

export const HousePersonBlock: React.FC<PersonProps> = (props) => {
  const large = props.size !== 'small'
  return (
    <Band
      common={props}
      contentClassName={
        large ? 'flex flex-wrap items-start gap-12' : 'flex flex-wrap items-center gap-9'
      }
    >
      <Portrait
        className={large ? 'size-[min(264px,60vw)] flex-none' : 'size-[140px]'}
        value={props.portrait}
      />
      <div className={large ? 'min-w-0 flex-[1_1_420px]' : 'flex-[1_1_400px]'}>
        {props.name && (
          <h2 className={cn('house-h2', props.titles ? 'mb-2' : 'mb-4')}>{props.name}</h2>
        )}
        {props.titles && (
          <p className="house-small mb-[22px] text-sm leading-[1.7] tracking-[0.16em]">
            {props.titles.split('\n').map((t, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {t}
              </Fragment>
            ))}
          </p>
        )}
        <HouseRichText data={props.body} />
        <Actions className="mt-2 gap-x-7" links={props.links} />
      </div>
    </Band>
  )
}

// Cards

type Card = {
  id?: string | null
  brandMarks?: string[] | null
  marks?: unknown[] | null
  title: string
  text?: string | null
  note?: string | null
  links?: Action[] | null
  scheme?: string | null
}

const CARD_SCHEME: Record<string, string> = {
  linen: 'border border-[#d9d4c8] bg-[#ece7dc]',
  cream: 'border border-[#e3cfa3] border-t-2 border-t-[#c9952b] bg-[var(--phulhaar-cream)]',
  white: 'border border-[#d9d4c8] bg-white',
  green: 'scheme-green border border-[var(--primary)]',
}

const CardMarks: React.FC<{ card: Card }> = ({ card }) => {
  const own = (card.marks ?? []).map(media).filter((m): m is Media => Boolean(m))
  const brand = (card.brandMarks ?? []).flatMap((value) => {
    const mark = BRAND_MARKS.find((b) => b.value === value)
    return mark ? [mark] : []
  })
  const pair = own.length + brand.length > 1
  const marks = [
    ...own.map((m) => ({
      src: m.url!,
      alt: m.alt ?? '',
      width: m.width ?? undefined,
      height: m.height ?? undefined,
      className: 'h-16',
    })),
    ...brand.map((m) => ({
      src: m.src,
      alt: m.alt,
      width: m.width,
      height: m.height,
      className: pair ? m.heights.pair : m.heights.alone,
    })),
  ]
  if (!marks.length) return null
  return (
    <div className={cn('flex h-[72px] w-full items-center justify-center', pair && 'gap-5')}>
      {marks.map((m, i) => (
        <Fragment key={`${m.src}-${i}`}>
          {i > 0 && <span aria-hidden className="h-10 w-px bg-[#c9c3b5]" />}
          {/* eslint-disable-next-line @next/next/no-img-element -- a small mark */}
          <img
            alt={m.alt}
            className={cn('block w-auto', m.className)}
            height={m.height}
            src={m.src}
            width={m.width}
          />
        </Fragment>
      ))}
    </div>
  )
}

type CardsProps = Common & {
  heading?: string | null
  intro?: string | null
  look?: string | null
  cards?: Card[] | null
  after?: unknown
}

export const HouseCardsBlock: React.FC<CardsProps> = (props) => {
  const centred = props.look === 'centred'
  return (
    <Band common={props}>
      {props.heading && (
        <h2 className={cn('house-h2', !centred && 'max-w-[720px]', props.intro && 'mb-3')}>
          {keepName(props.heading)}
        </h2>
      )}
      {props.intro && <p className="house-p mb-7">{props.intro}</p>}
      <ul
        className={cn(
          'grid gap-5',
          centred
            ? 'grid-cols-[repeat(auto-fit,minmax(260px,1fr))]'
            : 'mt-3 grid-cols-[repeat(auto-fit,minmax(240px,1fr))]',
        )}
      >
        {props.cards?.map((card, i) => (
          <li
            className={cn(
              CARD_SCHEME[card.scheme ?? 'linen'] ?? CARD_SCHEME.linen,
              centred
                ? 'flex flex-col items-center gap-5 px-[clamp(1.5rem,3vw,2.25rem)] py-10 text-center'
                : 'flex flex-col gap-[18px] px-7 py-8',
            )}
            key={card.id ?? i}
          >
            {centred && <CardMarks card={card} />}
            <h3
              className={
                centred
                  ? 'm-0 font-display text-4xl font-normal text-primary'
                  : 'house-small font-normal'
              }
            >
              {card.title}
            </h3>
            {card.text && (
              <p
                className={
                  centred
                    ? 'm-0 flex-1 self-stretch text-justify text-[1.1875rem] leading-[1.6] [hyphens:auto] [text-align-last:center]'
                    : 'm-0 flex-1 text-[1.1875rem] leading-[1.6]'
                }
              >
                {card.text}
              </p>
            )}
            {card.note && <p className="house-small m-0">{card.note}</p>}
            {card.links?.map((link, j) => (
              <ActionLink className={j > 0 ? '-mt-2' : undefined} key={link.id ?? j} link={link} />
            ))}
          </li>
        ))}
      </ul>
      {hasText(props.after) && (
        <HouseRichText
          className="mt-7"
          data={props.after}
          paragraphClass="mb-2.5 text-lg last:mb-0 last:text-base last:text-[var(--muted-ink)]"
        />
      )}
    </Band>
  )
}

// Journal entries

type JournalProps = Common & {
  heading?: string | null
  show?: string | null
  count?: number | null
  pictures?: boolean | null
  links?: Action[] | null
}

export const HouseJournalBlock = async (props: JournalProps) => {
  const all = props.show === 'all'
  const posts = await getPosts(props.ctx.tenantId, { limit: all ? 200 : (props.count ?? 1) })
  if (!all && !posts.length) return null
  return (
    // The whole Journal sits in a ruled section of its own, as on the Journal page
    <Band
      bare={all}
      className={
        all
          ? 'border-t border-[var(--rule)] pb-[clamp(4rem,9vw,7.5rem)] pt-[clamp(3rem,6vw,4.5rem)]'
          : undefined
      }
      common={{ ...props, thread: all ? false : props.thread }}
    >
      {props.heading && <h2 className="house-h2">{props.heading}</h2>}
      {all ? (
        <JournalList
          entries={posts.map((post) => ({
            id: post.id,
            categories: (post.categories ?? []).flatMap((c) =>
              typeof c === 'object' && c.slug ? [c.slug] : [],
            ),
            node: <JournalEntry post={post} withPicture={props.pictures ?? true} />,
          }))}
        />
      ) : (
        posts.map((post) => (
          <JournalEntry key={post.id} post={post} withPicture={props.pictures ?? false} />
        ))
      )}
      <Actions className="mt-7" links={props.links} />
    </Band>
  )
}

// Ventures list

type Venture = SiteLink & {
  id?: string | null
  title: string
  subtitle?: string | null
  note?: string | null
  mark?: unknown
  highlight?: boolean | null
}

export const HouseVenturesBlock: React.FC<Common & { ventures?: Venture[] | null }> = (props) => (
  <Band common={props} contentClassName="flex flex-col gap-4">
    {props.ventures?.map((v, i) => {
      const pic = media(v.mark)
      const href = linkHref(v) ?? '#'
      const inner = (
        <>
          <span className="flex-[0_0_32px] text-[15px] text-[#b23a6b]">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0 flex-[1_1_360px]">
            <h2 className="house-card-title mb-1.5 font-display text-[clamp(1.75rem,3vw,2.125rem)] font-normal leading-[1.15] text-primary">
              {v.title}
            </h2>
            {v.subtitle && <p className="house-note m-0 text-lg">{v.subtitle}</p>}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- a 44px ornament */}
          <img
            alt=""
            className="h-auto w-11"
            height={pic?.height ?? 68}
            src={pic?.url ?? '/brand/wreath.png'}
            width={pic?.width ?? 44}
          />
          {v.note && <span className="house-small whitespace-nowrap">{v.note}</span>}
        </>
      )
      const cls = cn(
        'house-card-link flex flex-wrap items-center gap-x-8 gap-y-4 border-b px-6 py-8',
        v.highlight !== false
          ? 'border-t-2 border-b-[#d9d4c8] border-t-[#c9952b] bg-[#faf3e5]'
          : 'border-t border-b-[#d9d4c8] border-t-[#9aa79e]',
      )
      return isExternal(href) ? (
        <a className={cls} href={href} key={v.id ?? i} rel="noopener noreferrer" target="_blank">
          {inner}
        </a>
      ) : (
        <Link className={cls} href={href} key={v.id ?? i}>
          {inner}
        </Link>
      )
    })}
  </Band>
)

// Openings

type Opening = {
  id?: string | null
  kind?: string | null
  terms?: string | null
  title: string
  text?: string | null
  links?: Action[] | null
}

export const HouseOpeningsBlock: React.FC<
  Common & { heading?: string | null; openings?: Opening[] | null; none?: string | null }
> = (props) => (
  <Band common={props}>
    {props.heading && <h2 className="house-h2">{props.heading}</h2>}
    <div className="border-t border-[#9aa79e]">
      {props.openings?.length ? (
        props.openings.map((o, i) => (
          <div className="house-row py-9" key={o.id ?? i}>
            <div className="flex-[1_1_200px]">
              {o.kind && <p className="house-small m-0">{o.kind}</p>}
              {o.terms && <p className="house-note mt-1.5 text-[17px] italic">{o.terms}</p>}
            </div>
            <div className="flex-[2_1_420px]">
              <h3 className="mb-3 font-display text-[1.75rem] font-medium text-primary">
                {keepName(o.title)}
              </h3>
              {o.text && <p className="house-p">{keepName(o.text)}</p>}
              {o.links?.map((link, j) => (
                <ActionLink key={link.id ?? j} link={link} />
              ))}
            </div>
          </div>
        ))
      ) : (
        <p className="house-p py-9">{props.none}</p>
      )}
    </div>
  </Band>
)

// Contact details and form

type ContactProps = Common & {
  heading?: string | null
  body?: unknown
  addresses?: boolean | null
  office?: boolean | null
  officeNote?: string | null
  form?: boolean | null
}

export const HouseContactBlock: React.FC<ContactProps> = (props) => {
  const settings = props.ctx.settings
  const addresses = props.addresses
    ? [
        { label: 'General enquiries', email: settings?.email },
        { label: 'Business and trade', email: settings?.businessEmail },
        { label: 'Website and account help', email: settings?.technicalEmail },
      ].filter((a): a is { label: string; email: string } => Boolean(a.email))
    : []
  const office = props.office ? officeLines(settings) : []
  const directions = directionsUrl(settings)
  return (
    <Band common={props} contentClassName="flex flex-wrap gap-14">
      <div className="min-w-0 flex-[1_1_340px]">
        {props.heading && <h2 className="house-h2">{props.heading}</h2>}
        <HouseRichText data={props.body} paragraphClass="mb-8 text-[1.1875rem] leading-[1.7]" />
        {(addresses.length > 0 || office.length > 0) && (
          <dl className="flex flex-col gap-[22px] border-t border-[#d9d4c8] pt-7">
            {addresses.map((a) => (
              <div key={a.email}>
                <dt className="house-small mb-1">{a.label}</dt>
                <dd className="m-0 text-[1.1875rem]">
                  <a className="tap" href={`mailto:${a.email}`}>
                    {a.email}
                  </a>
                </dd>
              </div>
            ))}
            {office.length > 0 && (
              <div>
                <dt className="house-small mb-1">Office</dt>
                <dd className="m-0 text-[1.1875rem] leading-[1.55]">
                  <address className="not-italic">
                    {office.map((line) => (
                      <span className="block" key={line}>
                        {line}
                      </span>
                    ))}
                  </address>
                  {props.officeNote && (
                    <p className="mb-2.5 mt-1.5 text-base italic text-[#3b4a40]">
                      {props.officeNote}
                    </p>
                  )}
                  {directions && (
                    <a
                      className="house-tl"
                      href={directions}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Get directions
                      <span className="sr-only"> (opens a map in a new tab)</span>
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        )}
      </div>
      {props.form !== false && (
        <div className="min-w-0 flex-[1.2_1_380px]">
          <ContactForm about={props.ctx.about ?? ''} formToken={createFormToken()} />
        </div>
      )}
    </Band>
  )
}

// Picture

export const HousePictureBlock: React.FC<
  Common & { picture?: unknown; caption?: string | null; width?: string | null }
> = (props) => {
  const pic = media(props.picture)
  if (!pic) return null
  return (
    <Band common={props}>
      <figure className={props.width === 'wide' ? '' : 'max-w-[720px]'}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a picture from the media library */}
        <img
          alt={pic.alt ?? ''}
          className="h-auto w-full"
          height={pic.height ?? undefined}
          loading="lazy"
          src={pic.url!}
          width={pic.width ?? undefined}
        />
        {props.caption && (
          <figcaption className="house-note mt-3 text-base italic">{props.caption}</figcaption>
        )}
      </figure>
    </Band>
  )
}
