import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { bringPagesIntoAdmin } from '@/blocks/house/layouts'
import { hasHouse } from '@/utilities/migrationGuards'

/**
 * Work with us was written in the code from 27 November 2026, while the admin still held the
 * older design's page of that name (the founder, 9 December 2026: the backend does not match the
 * site). This writes it as the site shows it into the admin, as sections he can edit, move and
 * remove: the three ways to begin, the trade terms, the four steps, the openings and where to
 * write. Nothing on the site changes. The older design stays in the page's version history, and
 * a page he has already changed is left alone.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Nothing to write on an empty database (src/utilities/migrationGuards.ts)
  if (!(await hasHouse(db))) return
  await bringPagesIntoAdmin(payload, ['collaborate'], req)
}

/** The sections stay: they are the page's content now */
export async function down(_: MigrateDownArgs): Promise<void> {}
