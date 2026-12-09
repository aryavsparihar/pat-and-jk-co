'use client'

import { usePathname } from 'next/navigation'
import React from 'react'

import { Thread } from '@/components/house/Thread'
import { type OrnamentPlaces, ornamentShows } from '@/site/chrome'

/** The page's own path, without the /tenant-sites/<host> prefix the server renders through */
const publicPath = (pathname: string) => pathname.replace(/^\/tenant-sites\/[^/]+/, '') || '/'

type Props = OrnamentPlaces & {
  style: 'wreath' | 'thread' | 'image'
  /** The picture for "a picture of my own", or the flowered P */
  src: string
  width: number
  height: number
  lines: boolean
}

/**
 * The ornament just above the green footer (Site settings, Footer tab): the flowered P, the
 * garland thread or the founder's own picture, with or without a gold line on either side, on
 * every page or on the pages he chooses.
 */
export const FooterOrnament: React.FC<Props> = ({
  style,
  src,
  width,
  height,
  lines,
  ...places
}) => {
  const pathname = publicPath(usePathname() || '/')
  if (!ornamentShows(pathname, places)) return <div aria-hidden className="pb-14 pt-2" />

  if (style === 'thread')
    return (
      <div aria-hidden className="mx-auto w-full max-w-[220px] px-8 pb-14 pt-2">
        <Thread />
      </div>
    )

  return (
    <div aria-hidden className="flex items-center justify-center gap-4 px-8 pb-14 pt-2">
      {lines && <span className="h-px w-14 bg-[#d9c08e]" />}
      {/* eslint-disable-next-line @next/next/no-img-element -- a 44px ornament, already small */}
      <img alt="" className="block h-auto w-11" height={height} src={src} width={width} />
      {lines && <span className="h-px w-14 bg-[#d9c08e]" />}
    </div>
  )
}
