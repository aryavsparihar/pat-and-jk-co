import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * A post can end with the proprietor's signature (the founder's brief of 25 November 2026,
 * section 6): a new checkbox on posts and their versions.
 *
 * This migration also renamed the Journal's categories and gave the first post the founder's
 * wording, through Payload's own API. That API works to the newest collections, so on a database
 * still to run the migrations after this one it asked for a column they add (the lock table's
 * enquiries_id) and failed: production's deploy of 1 December 2026 stopped here. That part now
 * runs last, in 20261202_090000_journal_founder_wording, once every table it touches exists. The
 * columns are added only if missing, so a database that ran the earlier version is unaffected.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ADD COLUMN IF NOT EXISTS "signed_by_proprietor" boolean DEFAULT false;
  ALTER TABLE "_posts_v" ADD COLUMN IF NOT EXISTS "version_signed_by_proprietor" boolean DEFAULT false;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" DROP COLUMN "signed_by_proprietor";
  ALTER TABLE "_posts_v" DROP COLUMN "version_signed_by_proprietor";`)
}
