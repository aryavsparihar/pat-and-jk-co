import {
  AlignFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  OrderedListFeature,
  ParagraphFeature,
  TextStateFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkFeature } from '@/fields/defaultLexical'

import { TEXT_STATES } from './textStates'

/**
 * The editor for the text of a section: paragraphs and headings, bold, italic and underline,
 * links, lists, alignment, the faces, sizes and inks above, and pictures from the media library.
 */
export const houseLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    linkFeature,
    UnorderedListFeature(),
    OrderedListFeature(),
    AlignFeature(),
    TextStateFeature({ state: TEXT_STATES as never }),
    UploadFeature({ enabledCollections: ['media'], maxDepth: 1 }),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})
