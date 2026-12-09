import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_site_header_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_site_settings_site_footer_ornament_pages" AS ENUM('/', '/about', '/ventures', '/leadership', '/journal', '/collaborate', '/contact', '/account', 'other');
  CREATE TYPE "public"."enum_site_settings_site_footer_columns_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_site_settings_site_footer_bottom_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_site_settings_site_footer_ornament_style" AS ENUM('wreath', 'thread', 'image', 'none');
  CREATE TYPE "public"."enum_site_settings_site_footer_ornament_where" AS ENUM('every', 'only', 'except');
  CREATE TABLE "site_settings_site_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"page" "enum_site_settings_site_header_links_page" DEFAULT '/about' NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "site_settings_site_footer_ornament_pages" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_site_settings_site_footer_ornament_pages",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_site_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"page" "enum_site_settings_site_footer_columns_links_page" DEFAULT '/about' NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "site_settings_site_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_site_footer_contact_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_site_footer_bottom_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"page" "enum_site_settings_site_footer_bottom_links_page" DEFAULT '/about' NOT NULL,
  	"url" varchar
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "site_header_menu_email" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_ornament_style" "enum_site_settings_site_footer_ornament_style" DEFAULT 'wreath' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_ornament_lines" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_ornament_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_ornament_where" "enum_site_settings_site_footer_ornament_where" DEFAULT 'every';
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_logo_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_blurb" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_show_socials" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_office_show" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_office_heading" varchar DEFAULT 'Office';
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_office_note" varchar DEFAULT 'Visits by appointment';
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_office_directions" boolean DEFAULT true;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_contact_heading" varchar DEFAULT 'Get in touch';
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_copyright" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "site_footer_back_to_top" boolean DEFAULT true;
  ALTER TABLE "site_settings_site_header_links" ADD CONSTRAINT "site_settings_site_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_site_footer_ornament_pages" ADD CONSTRAINT "site_settings_site_footer_ornament_pages_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_site_footer_columns_links" ADD CONSTRAINT "site_settings_site_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_site_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_site_footer_columns" ADD CONSTRAINT "site_settings_site_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_site_footer_contact_lines" ADD CONSTRAINT "site_settings_site_footer_contact_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_site_footer_bottom_links" ADD CONSTRAINT "site_settings_site_footer_bottom_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_site_header_links_order_idx" ON "site_settings_site_header_links" USING btree ("_order");
  CREATE INDEX "site_settings_site_header_links_parent_id_idx" ON "site_settings_site_header_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_site_footer_ornament_pages_order_idx" ON "site_settings_site_footer_ornament_pages" USING btree ("order");
  CREATE INDEX "site_settings_site_footer_ornament_pages_parent_idx" ON "site_settings_site_footer_ornament_pages" USING btree ("parent_id");
  CREATE INDEX "site_settings_site_footer_columns_links_order_idx" ON "site_settings_site_footer_columns_links" USING btree ("_order");
  CREATE INDEX "site_settings_site_footer_columns_links_parent_id_idx" ON "site_settings_site_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_site_footer_columns_order_idx" ON "site_settings_site_footer_columns" USING btree ("_order");
  CREATE INDEX "site_settings_site_footer_columns_parent_id_idx" ON "site_settings_site_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "site_settings_site_footer_contact_lines_order_idx" ON "site_settings_site_footer_contact_lines" USING btree ("_order");
  CREATE INDEX "site_settings_site_footer_contact_lines_parent_id_idx" ON "site_settings_site_footer_contact_lines" USING btree ("_parent_id");
  CREATE INDEX "site_settings_site_footer_bottom_links_order_idx" ON "site_settings_site_footer_bottom_links" USING btree ("_order");
  CREATE INDEX "site_settings_site_footer_bottom_links_parent_id_idx" ON "site_settings_site_footer_bottom_links" USING btree ("_parent_id");
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_site_footer_ornament_image_id_media_id_fk" FOREIGN KEY ("site_footer_ornament_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_site_footer_logo_id_media_id_fk" FOREIGN KEY ("site_footer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_site_footer_ornament_site_footer_ornament__idx" ON "site_settings" USING btree ("site_footer_ornament_image_id");
  CREATE INDEX "site_settings_site_footer_site_footer_logo_idx" ON "site_settings" USING btree ("site_footer_logo_id");
  ALTER TABLE "site_settings_site_header_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_header_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "site_settings_site_footer_ornament_pages" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_footer_ornament_pages" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "site_settings_site_footer_columns_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_footer_columns_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "site_settings_site_footer_columns" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_footer_columns" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "site_settings_site_footer_contact_lines" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_footer_contact_lines" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "site_settings_site_footer_bottom_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."site_settings_site_footer_bottom_links" TO pjk_app_access USING (true) WITH CHECK (true);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_site_header_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_site_footer_ornament_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_site_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_site_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_site_footer_contact_lines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_site_footer_bottom_links" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_settings_site_header_links" CASCADE;
  DROP TABLE "site_settings_site_footer_ornament_pages" CASCADE;
  DROP TABLE "site_settings_site_footer_columns_links" CASCADE;
  DROP TABLE "site_settings_site_footer_columns" CASCADE;
  DROP TABLE "site_settings_site_footer_contact_lines" CASCADE;
  DROP TABLE "site_settings_site_footer_bottom_links" CASCADE;
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_site_footer_ornament_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_site_footer_logo_id_media_id_fk";
  
  DROP INDEX "site_settings_site_footer_ornament_site_footer_ornament__idx";
  DROP INDEX "site_settings_site_footer_site_footer_logo_idx";
  ALTER TABLE "site_settings" DROP COLUMN "site_header_menu_email";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_ornament_style";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_ornament_lines";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_ornament_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_ornament_where";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_logo_id";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_blurb";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_show_socials";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_office_show";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_office_heading";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_office_note";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_office_directions";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_contact_heading";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_copyright";
  ALTER TABLE "site_settings" DROP COLUMN "site_footer_back_to_top";
  DROP TYPE "public"."enum_site_settings_site_header_links_page";
  DROP TYPE "public"."enum_site_settings_site_footer_ornament_pages";
  DROP TYPE "public"."enum_site_settings_site_footer_columns_links_page";
  DROP TYPE "public"."enum_site_settings_site_footer_bottom_links_page";
  DROP TYPE "public"."enum_site_settings_site_footer_ornament_style";
  DROP TYPE "public"."enum_site_settings_site_footer_ornament_where";`)
}
