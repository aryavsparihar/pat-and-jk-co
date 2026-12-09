import { sql, type MigrateUpArgs } from '@payloadcms/db-postgres'

/*
 * A migration that writes content through Payload's API reads and writes every column the code
 * of today knows, including columns that later migrations add. On a database that has not had
 * those later migrations yet, such as CI's empty one, that fails, though there is nothing to
 * write. So such a migration first asks plain SQL, which needs no later column, whether there is
 * anything for it to do.
 */

type Db = MigrateUpArgs['db']

const any = async (db: Db, query: ReturnType<typeof sql>): Promise<boolean> => {
  const result = (await db.execute(query)) as { rows?: unknown[] }
  return Boolean(result.rows?.length)
}

/** Whether any brand has its site settings yet */
export const hasSiteSettings = (db: Db) => any(db, sql`SELECT 1 FROM "site_settings" LIMIT 1`)

/** Whether PAT & J.K. Co. is on this database, whose pages the house's migrations write */
export const hasHouse = (db: Db) =>
  any(db, sql`SELECT 1 FROM "tenants" WHERE "slug" = 'pjk' OR "name" = 'PAT & J.K. Co.' LIMIT 1`)
