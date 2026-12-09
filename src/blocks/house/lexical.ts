/*
 * Text for the admin's text editor, written in code: what the pages said in November 2026, so
 * the migration and the seed can put it into the sections as text the founder can then edit.
 */

type Inline =
  | string
  | { text: string; href: string; newTab?: boolean }
  | { text: string; italic?: boolean; bold?: boolean }

const text = (value: string, format = 0) => ({
  type: 'text',
  version: 1,
  text: value,
  format,
  detail: 0,
  mode: 'normal',
  style: '',
})

const inline = (part: Inline) => {
  if (typeof part === 'string') return text(part)
  if ('href' in part)
    return {
      type: 'link',
      version: 3,
      direction: 'ltr',
      format: '',
      indent: 0,
      fields: { linkType: 'custom', url: part.href, newTab: Boolean(part.newTab) },
      children: [text(part.text)],
    }
  return text(part.text, (part.bold ? 1 : 0) | (part.italic ? 2 : 0))
}

/** One paragraph, from plain words, links and italic or bold words */
export const paragraph = (...parts: Inline[]) => ({
  type: 'paragraph',
  version: 1,
  direction: 'ltr',
  format: '',
  indent: 0,
  textFormat: 0,
  textStyle: '',
  children: parts.map(inline),
})

/** A whole text, paragraph by paragraph */
export const richText = (...paragraphs: ReturnType<typeof paragraph>[]) => ({
  root: {
    type: 'root',
    version: 1,
    direction: 'ltr',
    format: '',
    indent: 0,
    children: paragraphs,
  },
})

/** Plain paragraphs, one for each string */
export const paragraphs = (...values: string[]) => richText(...values.map((v) => paragraph(v)))
