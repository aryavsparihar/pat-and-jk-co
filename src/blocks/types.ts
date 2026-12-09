import type { SiteSetting } from '@/payload-types'

/** Context handed to every block by RenderBlocks — which brand is rendering, and whether it's a preview. */
export type BlockContext = {
  tenantId: number
  settings: SiteSetting | null
  draft: boolean
  /** True for the first block on the page (gets the LCP-friendly treatment) */
  isFirst?: boolean
  /** True for the last block, which keeps more room below it before the footer */
  isLast?: boolean
  /** The subject a link chose for the contact form (/contact?about=…) */
  about?: string
}
