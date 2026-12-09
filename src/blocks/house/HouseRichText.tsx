import type {
  DefaultNodeTypes,
  DefaultTypedEditorState,
  SerializedLinkNode,
} from '@payloadcms/richtext-lexical'
import {
  type JSXConvertersFunction,
  LinkJSXConverter,
  RichText as ConvertRichText,
} from '@payloadcms/richtext-lexical/react'
import React from 'react'

import type { Media } from '@/payload-types'
import { docPath } from '@/utilities/docHref'
import { cn } from '@/utilities/ui'

import { TEXT_STATES } from './textStates'

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') return '/'
  return docPath(relationTo, (value as { slug?: string }).slug)
}

const camel = (property: string) => property.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())

/** The inline style of a stretch of text from the face, size and ink chosen for it */
const stateStyle = (state: Record<string, unknown> | undefined): React.CSSProperties | null => {
  if (!state) return null
  const style: Record<string, string> = {}
  for (const [key, value] of Object.entries(state)) {
    const choices = TEXT_STATES[key as keyof typeof TEXT_STATES] as
      Record<string, { css: Record<string, string> }> | undefined
    const css = typeof value === 'string' ? choices?.[value]?.css : undefined
    if (css) for (const [p, v] of Object.entries(css)) style[camel(p)] = v
  }
  return Object.keys(style).length ? (style as React.CSSProperties) : null
}

const ALIGN: Record<string, React.CSSProperties['textAlign']> = {
  center: 'center',
  right: 'right',
  justify: 'justify',
  left: 'left',
}

const converters =
  (paragraphClass: string): JSXConvertersFunction<DefaultNodeTypes> =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    paragraph: ({ node, nodesToJSX }) => {
      const children = nodesToJSX({ nodes: node.children })
      return (
        <p
          className={paragraphClass}
          style={node.format ? { textAlign: ALIGN[node.format] } : undefined}
        >
          {children.length ? children : <br />}
        </p>
      )
    },
    heading: ({ node, nodesToJSX }) => {
      const Tag = node.tag === 'h2' ? 'h2' : 'h3'
      return (
        <Tag
          className={
            Tag === 'h2'
              ? 'house-h2'
              : 'mb-3 font-display text-[1.75rem] font-medium leading-[1.2] text-primary'
          }
          style={node.format ? { textAlign: ALIGN[node.format] } : undefined}
        >
          {nodesToJSX({ nodes: node.children })}
        </Tag>
      )
    },
    text: (args) => {
      const base = (defaultConverters.text as (a: typeof args) => React.ReactNode)(args)
      const style = stateStyle((args.node as { $?: Record<string, unknown> }).$)
      return style ? <span style={style}>{base}</span> : base
    },
    upload: ({ node }) => {
      const doc = node.value as Media | number
      if (typeof doc !== 'object' || !doc?.url) return null
      return (
        <figure className="my-8">
          {/* eslint-disable-next-line @next/next/no-img-element -- a picture placed in the text */}
          <img
            alt={doc.alt ?? ''}
            className="h-auto max-w-full"
            height={doc.height ?? undefined}
            loading="lazy"
            src={doc.url}
            width={doc.width ?? undefined}
          />
        </figure>
      )
    },
    ...LinkJSXConverter({ internalDocToHref }),
  })

type Props = {
  data?: DefaultTypedEditorState | null | unknown
  className?: string
  /** The class of every paragraph: the house's reading paragraph unless given */
  paragraphClass?: string
}

/** The text of a page section, in the house's type (src/blocks/house/richText.ts) */
export const HouseRichText: React.FC<Props> = ({ data, className, paragraphClass = 'house-p' }) => {
  const state = data as DefaultTypedEditorState | null | undefined
  if (!state?.root?.children?.length) return null
  return (
    <ConvertRichText
      className={cn('house-copy', className)}
      converters={converters(paragraphClass)}
      data={state}
      disableContainer={false}
    />
  )
}

/** Whether a section's text has anything in it */
export const hasText = (data: unknown): boolean => {
  const root = (data as DefaultTypedEditorState | null | undefined)?.root
  return Boolean(
    root?.children?.some(
      (n) => n.type !== 'paragraph' || ((n as { children?: unknown[] }).children?.length ?? 0) > 0,
    ),
  )
}
