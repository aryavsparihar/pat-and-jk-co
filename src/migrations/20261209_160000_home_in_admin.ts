import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { bringPagesIntoAdmin } from '@/blocks/house/layouts'
import { hasHouse } from '@/utilities/migrationGuards'

/**
 * The home page was written in the code from 27 November 2026, while the admin still held the
 * older design's "home" page, which the site no longer showed (the founder, 9 December 2026: the
 * backend does not match the site). This writes the home page as the site shows it into the
 * admin, as sections he can edit, move and remove. Nothing on the site changes. The older design
 * stays in the page's version history.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Nothing to write on an empty database (src/utilities/migrationGuards.ts)
  if (!(await hasHouse(db))) return
  await bringPagesIntoAdmin(payload, ['home'], req)
}

/** The sections stay: the previous migration's down removes the tables that hold them */
export async function down(_: MigrateDownArgs): Promise<void> {}
