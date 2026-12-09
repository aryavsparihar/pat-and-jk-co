import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_house_rows_intro_ink" AS ENUM('ink', 'muted');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_intro_ink" AS ENUM('ink', 'muted');
  CREATE TYPE "public"."enum_site_settings_apply_backgrounds_artists" AS ENUM('page', 'linen', 'phulhaar', 'white');
  CREATE TYPE "public"."enum_site_settings_apply_backgrounds_partners" AS ENUM('page', 'linen', 'phulhaar', 'white');
  CREATE TYPE "public"."enum_site_settings_apply_backgrounds_curators" AS ENUM('page', 'linen', 'phulhaar', 'white');
  ALTER TABLE "pages_blocks_house_rows" ADD COLUMN "intro_ink" "enum_pages_blocks_house_rows_intro_ink" DEFAULT 'ink';
  ALTER TABLE "_pages_v_blocks_house_rows" ADD COLUMN "intro_ink" "enum__pages_v_blocks_house_rows_intro_ink" DEFAULT 'ink';
  ALTER TABLE "site_settings" ADD COLUMN "apply_backgrounds_artists" "enum_site_settings_apply_backgrounds_artists" DEFAULT 'page';
  ALTER TABLE "site_settings" ADD COLUMN "apply_backgrounds_partners" "enum_site_settings_apply_backgrounds_partners" DEFAULT 'page';
  ALTER TABLE "site_settings" ADD COLUMN "apply_backgrounds_curators" "enum_site_settings_apply_backgrounds_curators" DEFAULT 'page';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_house_rows" DROP COLUMN "intro_ink";
  ALTER TABLE "_pages_v_blocks_house_rows" DROP COLUMN "intro_ink";
  ALTER TABLE "site_settings" DROP COLUMN "apply_backgrounds_artists";
  ALTER TABLE "site_settings" DROP COLUMN "apply_backgrounds_partners";
  ALTER TABLE "site_settings" DROP COLUMN "apply_backgrounds_curators";
  DROP TYPE "public"."enum_pages_blocks_house_rows_intro_ink";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_intro_ink";
  DROP TYPE "public"."enum_site_settings_apply_backgrounds_artists";
  DROP TYPE "public"."enum_site_settings_apply_backgrounds_partners";
  DROP TYPE "public"."enum_site_settings_apply_backgrounds_curators";`)
}
