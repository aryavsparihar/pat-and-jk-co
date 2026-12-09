import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { bringPagesIntoAdmin } from '@/blocks/house/layouts'
import { hasHouse } from '@/utilities/migrationGuards'

/**
 * About, Leadership, Ventures, Phulhaar Gallery, the Journal and Contact were written in the code from 27 November
 * 2026, while the admin still held the older design's pages of those names (the founder, 9
 * December 2026: the backend does not match the site). This writes each page as the site shows
 * it into the admin, as sections he can edit, move and remove, and publishes it. Nothing on the
 * site changes. The older design stays in each page's version history, and a page he has
 * already changed is left alone.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Nothing to write on an empty database (src/utilities/migrationGuards.ts)
  if (!(await hasHouse(db))) return
  await bringPagesIntoAdmin(
    payload,
    ['about', 'leadership', 'ventures', 'phulhaar-gallery', 'journal', 'contact'],
    req,
  )
}

/** The sections stay: they are the pages' content now */
export async function down(_: MigrateDownArgs): Promise<void> {}
