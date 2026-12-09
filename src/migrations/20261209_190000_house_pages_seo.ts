import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { HOUSE_PAGES } from '@/blocks/house/layouts'
import { hasHouse } from '@/utilities/migrationGuards'

/**
 * The older design's pages had their own SEO titles and descriptions, such as “Collaborate with
 * PJK — Artists, collectors and interiors”. While the site's pages were written in the code it
 * did not use them; once the pages were built from their sections in the admin (9 December
 * 2026), the browser and search engines showed them again. This puts back what the site showed:
 * the page's own title, and its designed description written into its SEO tab, where the founder
 * can see and change it. Only a page whose SEO text is still the older design's is changed.
 */
const OLDER = new Set([
  'About PJK — The house behind our art and craft ventures',
  'Meet PAT & J.K. Co., a sole proprietorship that builds and runs ventures in art and craft, slowly and to last.',
  'Leadership — The people behind PJK',
  'Meet the people behind PAT & J.K. Co. and the standards they bring to every venture.',
  'Our ventures in art and craft | PAT & J.K. Co.',
  'The ventures under PAT & J.K. Co., each with its own name and customers, sharing one standard of work. Starting with Phulhaar Gallery by PJK.',
  'Journal — News from PJK and its ventures',
  'News, announcements and stories from PAT & J.K. Co. and its ventures in art and craft, including Phulhaar Gallery by PJK.',
  'Contact PAT & J.K. Co. (PJK)',
  'Get in touch with PAT & J.K. Co. for general, business or technical enquiries, or to talk to Phulhaar Gallery by PJK about art.',
  'Collaborate with PJK — Artists, collectors and interiors',
  'Artists, collectors, craftspeople, businesses and interior designers: here are the ways to work with PAT & J.K. Co. and its ventures.',
])

const older = (text?: string | null) => Boolean(text && OLDER.has(text.trim()))

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Nothing to change on an empty database (src/utilities/migrationGuards.ts)
  if (!(await hasHouse(db))) return
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { in: Object.keys(HOUSE_PAGES) } },
    limit: 200,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
  })
  for (const page of docs) {
    const designed = HOUSE_PAGES[page.slug ?? '']
    if (!designed || !(older(page.meta?.title) || older(page.meta?.description))) continue
    await payload.update({
      collection: 'pages',
      id: page.id,
      data: {
        meta: {
          title: older(page.meta?.title) ? null : page.meta?.title,
          description: older(page.meta?.description)
            ? designed.description
            : page.meta?.description,
          image: page.meta?.image,
        },
      } as never,
      draft: false,
      overrideAccess: true,
      context: { disableRevalidate: true },
      req,
    })
    payload.logger.info(`The ${designed.title} page's SEO text is now the site's own.`)
  }
}

/** The older wording is not put back */
export async function down(_: MigrateDownArgs): Promise<void> {}
