import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_house_venture_opening_brand_mark" AS ENUM('wreath', 'pjk', 'phulhaar');
  CREATE TYPE "public"."enum_pages_blocks_house_venture_opening_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_text_lead_size" AS ENUM('normal', 'large');
  CREATE TYPE "public"."enum_pages_blocks_house_text_socials" AS ENUM('none', 'phulhaar');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_panel_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_panel_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_background" AS ENUM('page', 'linen', 'phulhaar', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_venture_opening_brand_mark" AS ENUM('wreath', 'pjk', 'phulhaar');
  CREATE TYPE "public"."enum__pages_v_blocks_house_venture_opening_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_lead_size" AS ENUM('normal', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_socials" AS ENUM('none', 'phulhaar');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_panel_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_panel_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_version_background" AS ENUM('page', 'linen', 'phulhaar', 'white', 'green');
  ALTER TYPE "public"."enum_pages_blocks_house_rows_numbering" ADD VALUE 'headings';
  ALTER TYPE "public"."enum__pages_v_blocks_house_rows_numbering" ADD VALUE 'headings';
  CREATE TABLE "pages_blocks_house_venture_opening" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"breadcrumb" boolean DEFAULT true,
  	"heading" varchar,
  	"short_name" varchar,
  	"subtitle" varchar,
  	"brand_mark" "enum_pages_blocks_house_venture_opening_brand_mark",
  	"logo_id" integer,
  	"small" varchar,
  	"text" jsonb,
  	"note" jsonb,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum_pages_blocks_house_venture_opening_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_text_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_house_rows_panel_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_rows_panel_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_rows_panel_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "_pages_v_blocks_house_venture_opening" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"breadcrumb" boolean DEFAULT true,
  	"heading" varchar,
  	"short_name" varchar,
  	"subtitle" varchar,
  	"brand_mark" "enum__pages_v_blocks_house_venture_opening_brand_mark",
  	"logo_id" integer,
  	"small" varchar,
  	"text" jsonb,
  	"note" jsonb,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum__pages_v_blocks_house_venture_opening_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_text_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_rows_panel_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_rows_panel_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_rows_panel_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  -- Row-level security, as on every table, with the site role's policy
  ALTER TABLE "pages_blocks_house_venture_opening" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_venture_opening" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_text_facts" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_text_facts" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_rows_panel_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_rows_panel_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_venture_opening" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_venture_opening" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_text_facts" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_text_facts" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_rows_panel_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_rows_panel_links" TO pjk_app_access USING (true) WITH CHECK (true);

  ALTER TABLE "pages_blocks_house_text" ADD COLUMN "lead_size" "enum_pages_blocks_house_text_lead_size" DEFAULT 'normal';
  ALTER TABLE "pages_blocks_house_text" ADD COLUMN "socials" "enum_pages_blocks_house_text_socials" DEFAULT 'none';
  ALTER TABLE "pages_blocks_house_rows" ADD COLUMN "panel_show" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_house_rows" ADD COLUMN "panel_label" varchar;
  ALTER TABLE "pages_blocks_house_rows" ADD COLUMN "panel_heading" varchar;
  ALTER TABLE "pages_blocks_house_rows" ADD COLUMN "panel_text" varchar;
  ALTER TABLE "pages" ADD COLUMN "background" "enum_pages_background" DEFAULT 'page';
  ALTER TABLE "_pages_v_blocks_house_text" ADD COLUMN "lead_size" "enum__pages_v_blocks_house_text_lead_size" DEFAULT 'normal';
  ALTER TABLE "_pages_v_blocks_house_text" ADD COLUMN "socials" "enum__pages_v_blocks_house_text_socials" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_house_rows" ADD COLUMN "panel_show" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_house_rows" ADD COLUMN "panel_label" varchar;
  ALTER TABLE "_pages_v_blocks_house_rows" ADD COLUMN "panel_heading" varchar;
  ALTER TABLE "_pages_v_blocks_house_rows" ADD COLUMN "panel_text" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_background" "enum__pages_v_version_background" DEFAULT 'page';
  ALTER TABLE "pages_blocks_house_venture_opening" ADD CONSTRAINT "pages_blocks_house_venture_opening_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_venture_opening" ADD CONSTRAINT "pages_blocks_house_venture_opening_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_text_facts" ADD CONSTRAINT "pages_blocks_house_text_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_rows_panel_links" ADD CONSTRAINT "pages_blocks_house_rows_panel_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_venture_opening" ADD CONSTRAINT "_pages_v_blocks_house_venture_opening_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_venture_opening" ADD CONSTRAINT "_pages_v_blocks_house_venture_opening_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_text_facts" ADD CONSTRAINT "_pages_v_blocks_house_text_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_rows_panel_links" ADD CONSTRAINT "_pages_v_blocks_house_rows_panel_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_house_venture_opening_order_idx" ON "pages_blocks_house_venture_opening" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_venture_opening_parent_id_idx" ON "pages_blocks_house_venture_opening" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_venture_opening_path_idx" ON "pages_blocks_house_venture_opening" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_venture_opening_logo_idx" ON "pages_blocks_house_venture_opening" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_house_text_facts_order_idx" ON "pages_blocks_house_text_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_text_facts_parent_id_idx" ON "pages_blocks_house_text_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_rows_panel_links_order_idx" ON "pages_blocks_house_rows_panel_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_rows_panel_links_parent_id_idx" ON "pages_blocks_house_rows_panel_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_venture_opening_order_idx" ON "_pages_v_blocks_house_venture_opening" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_venture_opening_parent_id_idx" ON "_pages_v_blocks_house_venture_opening" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_venture_opening_path_idx" ON "_pages_v_blocks_house_venture_opening" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_venture_opening_logo_idx" ON "_pages_v_blocks_house_venture_opening" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_house_text_facts_order_idx" ON "_pages_v_blocks_house_text_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_text_facts_parent_id_idx" ON "_pages_v_blocks_house_text_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_rows_panel_links_order_idx" ON "_pages_v_blocks_house_rows_panel_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_rows_panel_links_parent_id_idx" ON "_pages_v_blocks_house_rows_panel_links" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_house_venture_opening" CASCADE;
  DROP TABLE "pages_blocks_house_text_facts" CASCADE;
  DROP TABLE "pages_blocks_house_rows_panel_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_venture_opening" CASCADE;
  DROP TABLE "_pages_v_blocks_house_text_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_house_rows_panel_links" CASCADE;
  ALTER TABLE "pages_blocks_house_rows" ALTER COLUMN "numbering" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_house_rows" ALTER COLUMN "numbering" SET DEFAULT 'roman'::text;
  DROP TYPE "public"."enum_pages_blocks_house_rows_numbering";
  CREATE TYPE "public"."enum_pages_blocks_house_rows_numbering" AS ENUM('roman', 'numbers', 'none');
  ALTER TABLE "pages_blocks_house_rows" ALTER COLUMN "numbering" SET DEFAULT 'roman'::"public"."enum_pages_blocks_house_rows_numbering";
  ALTER TABLE "pages_blocks_house_rows" ALTER COLUMN "numbering" SET DATA TYPE "public"."enum_pages_blocks_house_rows_numbering" USING "numbering"::"public"."enum_pages_blocks_house_rows_numbering";
  ALTER TABLE "_pages_v_blocks_house_rows" ALTER COLUMN "numbering" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_house_rows" ALTER COLUMN "numbering" SET DEFAULT 'roman'::text;
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_numbering";
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_numbering" AS ENUM('roman', 'numbers', 'none');
  ALTER TABLE "_pages_v_blocks_house_rows" ALTER COLUMN "numbering" SET DEFAULT 'roman'::"public"."enum__pages_v_blocks_house_rows_numbering";
  ALTER TABLE "_pages_v_blocks_house_rows" ALTER COLUMN "numbering" SET DATA TYPE "public"."enum__pages_v_blocks_house_rows_numbering" USING "numbering"::"public"."enum__pages_v_blocks_house_rows_numbering";
  ALTER TABLE "pages_blocks_house_text" DROP COLUMN "lead_size";
  ALTER TABLE "pages_blocks_house_text" DROP COLUMN "socials";
  ALTER TABLE "pages_blocks_house_rows" DROP COLUMN "panel_show";
  ALTER TABLE "pages_blocks_house_rows" DROP COLUMN "panel_label";
  ALTER TABLE "pages_blocks_house_rows" DROP COLUMN "panel_heading";
  ALTER TABLE "pages_blocks_house_rows" DROP COLUMN "panel_text";
  ALTER TABLE "pages" DROP COLUMN "background";
  ALTER TABLE "_pages_v_blocks_house_text" DROP COLUMN "lead_size";
  ALTER TABLE "_pages_v_blocks_house_text" DROP COLUMN "socials";
  ALTER TABLE "_pages_v_blocks_house_rows" DROP COLUMN "panel_show";
  ALTER TABLE "_pages_v_blocks_house_rows" DROP COLUMN "panel_label";
  ALTER TABLE "_pages_v_blocks_house_rows" DROP COLUMN "panel_heading";
  ALTER TABLE "_pages_v_blocks_house_rows" DROP COLUMN "panel_text";
  ALTER TABLE "_pages_v" DROP COLUMN "version_background";
  DROP TYPE "public"."enum_pages_blocks_house_venture_opening_brand_mark";
  DROP TYPE "public"."enum_pages_blocks_house_venture_opening_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_text_lead_size";
  DROP TYPE "public"."enum_pages_blocks_house_text_socials";
  DROP TYPE "public"."enum_pages_blocks_house_rows_panel_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_rows_panel_links_style";
  DROP TYPE "public"."enum_pages_background";
  DROP TYPE "public"."enum__pages_v_blocks_house_venture_opening_brand_mark";
  DROP TYPE "public"."enum__pages_v_blocks_house_venture_opening_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_lead_size";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_socials";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_panel_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_panel_links_style";
  DROP TYPE "public"."enum__pages_v_version_background";`)
}
