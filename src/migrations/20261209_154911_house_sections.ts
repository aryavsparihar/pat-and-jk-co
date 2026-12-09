import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_house_opening_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_opening_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_opening_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_title_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_text_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_text_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_text_picture_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_house_text_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_numbering" AS ENUM('roman', 'numbers', 'none');
  CREATE TYPE "public"."enum_pages_blocks_house_rows_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_feature_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_feature_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_feature_picture_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_house_feature_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_letter_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_letter_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_letter_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_person_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_person_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_person_size" AS ENUM('large', 'small');
  CREATE TYPE "public"."enum_pages_blocks_house_person_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_cards_brand_marks" AS ENUM('wreath', 'pjk', 'phulhaar');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_cards_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_cards_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_cards_scheme" AS ENUM('linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_look" AS ENUM('plain', 'centred');
  CREATE TYPE "public"."enum_pages_blocks_house_cards_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_journal_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_journal_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_journal_show" AS ENUM('latest', 'all');
  CREATE TYPE "public"."enum_pages_blocks_house_journal_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_ventures_ventures_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_ventures_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_openings_openings_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum_pages_blocks_house_openings_openings_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum_pages_blocks_house_openings_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_contact_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum_pages_blocks_house_picture_width" AS ENUM('column', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_house_picture_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_opening_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_opening_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_opening_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_title_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_picture_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_house_text_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_numbering" AS ENUM('roman', 'numbers', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_house_rows_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_feature_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_feature_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_feature_picture_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_house_feature_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_letter_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_letter_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_letter_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_person_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_person_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_person_size" AS ENUM('large', 'small');
  CREATE TYPE "public"."enum__pages_v_blocks_house_person_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_cards_brand_marks" AS ENUM('wreath', 'pjk', 'phulhaar');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_cards_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_cards_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_cards_scheme" AS ENUM('linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_look" AS ENUM('plain', 'centred');
  CREATE TYPE "public"."enum__pages_v_blocks_house_cards_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_journal_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_journal_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_journal_show" AS ENUM('latest', 'all');
  CREATE TYPE "public"."enum__pages_v_blocks_house_journal_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_ventures_ventures_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_ventures_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_openings_openings_links_page" AS ENUM('/', '/about', '/ventures', '/ventures/phulhaar-gallery', '/leadership', '/journal', '/collaborate', '/collaborate#openings', '/collaborate/artists', '/collaborate/partners', '/collaborate/curators', '/collaborate/signin', '/account', '/contact', '/help', '/privacy', '/terms', 'other');
  CREATE TYPE "public"."enum__pages_v_blocks_house_openings_openings_links_style" AS ENUM('link', 'button', 'plain');
  CREATE TYPE "public"."enum__pages_v_blocks_house_openings_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_contact_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TYPE "public"."enum__pages_v_blocks_house_picture_width" AS ENUM('column', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_house_picture_scheme" AS ENUM('page', 'linen', 'cream', 'white', 'green');
  CREATE TABLE "pages_blocks_house_opening_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_opening_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_opening_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_opening" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mark_id" integer,
  	"heading" varchar,
  	"text" varchar,
  	"animate" boolean DEFAULT true,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum_pages_blocks_house_opening_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum_pages_blocks_house_title_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_text_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_text_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"body" jsonb,
  	"picture_id" integer,
  	"picture_side" "enum_pages_blocks_house_text_picture_side" DEFAULT 'right',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_text_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_house_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_rows_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_rows_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"numbering" "enum_pages_blocks_house_rows_numbering" DEFAULT 'roman',
  	"after" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_rows_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_feature_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_feature_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_house_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"picture_id" integer,
  	"picture_side" "enum_pages_blocks_house_feature_picture_side" DEFAULT 'left',
  	"title" varchar,
  	"subtitle" varchar,
  	"body" jsonb,
  	"list_heading" varchar,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_feature_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_letter_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_letter_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_letter_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_letter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"portrait_id" integer,
  	"show_portrait" boolean DEFAULT true,
  	"heading" varchar,
  	"letter" jsonb,
  	"signature" boolean DEFAULT true,
  	"credit" boolean DEFAULT true,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_letter_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_person_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_person_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_person_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_person" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"portrait_id" integer,
  	"size" "enum_pages_blocks_house_person_size" DEFAULT 'large',
  	"name" varchar,
  	"titles" varchar,
  	"body" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_person_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_cards_cards_brand_marks" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_house_cards_cards_brand_marks",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_house_cards_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_cards_cards_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_cards_cards_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"note" varchar,
  	"scheme" "enum_pages_blocks_house_cards_cards_scheme" DEFAULT 'linen'
  );
  
  CREATE TABLE "pages_blocks_house_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"look" "enum_pages_blocks_house_cards_look" DEFAULT 'plain',
  	"after" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_cards_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_journal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_journal_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_journal_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"show" "enum_pages_blocks_house_journal_show" DEFAULT 'latest',
  	"count" numeric DEFAULT 1,
  	"pictures" boolean DEFAULT false,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_journal_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_ventures_ventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"note" varchar,
  	"mark_id" integer,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_ventures_ventures_page" DEFAULT '/about',
  	"url" varchar,
  	"highlight" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_house_ventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_ventures_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_openings_openings_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum_pages_blocks_house_openings_openings_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum_pages_blocks_house_openings_openings_links_style" DEFAULT 'link'
  );
  
  CREATE TABLE "pages_blocks_house_openings_openings" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"terms" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_house_openings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"none" varchar DEFAULT 'There are no openings just now.',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_openings_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"addresses" boolean DEFAULT true,
  	"office" boolean DEFAULT true,
  	"office_note" varchar DEFAULT 'Visits by appointment',
  	"form" boolean DEFAULT true,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum_pages_blocks_house_contact_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_house_picture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"picture_id" integer,
  	"caption" varchar,
  	"width" "enum_pages_blocks_house_picture_width" DEFAULT 'column',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum_pages_blocks_house_picture_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_opening_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_opening_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_opening_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_opening" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"mark_id" integer,
  	"heading" varchar,
  	"text" varchar,
  	"animate" boolean DEFAULT true,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum__pages_v_blocks_house_opening_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum__pages_v_blocks_house_title_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_text_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_text_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"body" jsonb,
  	"picture_id" integer,
  	"picture_side" "enum__pages_v_blocks_house_text_picture_side" DEFAULT 'right',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_text_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_rows_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_rows_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"numbering" "enum__pages_v_blocks_house_rows_numbering" DEFAULT 'roman',
  	"after" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_rows_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_feature_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_feature_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_feature_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"picture_id" integer,
  	"picture_side" "enum__pages_v_blocks_house_feature_picture_side" DEFAULT 'left',
  	"title" varchar,
  	"subtitle" varchar,
  	"body" jsonb,
  	"list_heading" varchar,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_feature_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_letter_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_letter_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_letter_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_letter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"portrait_id" integer,
  	"show_portrait" boolean DEFAULT true,
  	"heading" varchar,
  	"letter" jsonb,
  	"signature" boolean DEFAULT true,
  	"credit" boolean DEFAULT true,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_letter_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_person_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_person_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_person_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_person" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"portrait_id" integer,
  	"size" "enum__pages_v_blocks_house_person_size" DEFAULT 'large',
  	"name" varchar,
  	"titles" varchar,
  	"body" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_person_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_cards_cards_brand_marks" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_house_cards_cards_brand_marks",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_house_cards_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_cards_cards_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_cards_cards_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"note" varchar,
  	"scheme" "enum__pages_v_blocks_house_cards_cards_scheme" DEFAULT 'linen',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"look" "enum__pages_v_blocks_house_cards_look" DEFAULT 'plain',
  	"after" jsonb,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_cards_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_journal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_journal_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_journal_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"show" "enum__pages_v_blocks_house_journal_show" DEFAULT 'latest',
  	"count" numeric DEFAULT 1,
  	"pictures" boolean DEFAULT false,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_journal_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_ventures_ventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"note" varchar,
  	"mark_id" integer,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_ventures_ventures_page" DEFAULT '/about',
  	"url" varchar,
  	"highlight" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_ventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_ventures_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_openings_openings_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"page" "enum__pages_v_blocks_house_openings_openings_links_page" DEFAULT '/about',
  	"url" varchar,
  	"style" "enum__pages_v_blocks_house_openings_openings_links_style" DEFAULT 'link',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_openings_openings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"terms" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_openings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"none" varchar DEFAULT 'There are no openings just now.',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_openings_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"addresses" boolean DEFAULT true,
  	"office" boolean DEFAULT true,
  	"office_note" varchar DEFAULT 'Visits by appointment',
  	"form" boolean DEFAULT true,
  	"thread" boolean DEFAULT false,
  	"scheme" "enum__pages_v_blocks_house_contact_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_house_picture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"picture_id" integer,
  	"caption" varchar,
  	"width" "enum__pages_v_blocks_house_picture_width" DEFAULT 'column',
  	"thread" boolean DEFAULT true,
  	"scheme" "enum__pages_v_blocks_house_picture_scheme" DEFAULT 'page',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "pages_blocks_house_opening_links" ADD CONSTRAINT "pages_blocks_house_opening_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_opening"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_opening" ADD CONSTRAINT "pages_blocks_house_opening_mark_id_media_id_fk" FOREIGN KEY ("mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_opening" ADD CONSTRAINT "pages_blocks_house_opening_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_title" ADD CONSTRAINT "pages_blocks_house_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_text_links" ADD CONSTRAINT "pages_blocks_house_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_text" ADD CONSTRAINT "pages_blocks_house_text_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_text" ADD CONSTRAINT "pages_blocks_house_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_rows_rows" ADD CONSTRAINT "pages_blocks_house_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_rows_links" ADD CONSTRAINT "pages_blocks_house_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_rows" ADD CONSTRAINT "pages_blocks_house_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_feature_links" ADD CONSTRAINT "pages_blocks_house_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_feature_list" ADD CONSTRAINT "pages_blocks_house_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_feature" ADD CONSTRAINT "pages_blocks_house_feature_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_feature" ADD CONSTRAINT "pages_blocks_house_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_letter_links" ADD CONSTRAINT "pages_blocks_house_letter_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_letter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_letter" ADD CONSTRAINT "pages_blocks_house_letter_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_letter" ADD CONSTRAINT "pages_blocks_house_letter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_person_links" ADD CONSTRAINT "pages_blocks_house_person_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_person"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_person" ADD CONSTRAINT "pages_blocks_house_person_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_person" ADD CONSTRAINT "pages_blocks_house_person_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_cards_cards_brand_marks" ADD CONSTRAINT "pages_blocks_house_cards_cards_brand_marks_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_house_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_cards_cards_links" ADD CONSTRAINT "pages_blocks_house_cards_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_cards_cards" ADD CONSTRAINT "pages_blocks_house_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_cards" ADD CONSTRAINT "pages_blocks_house_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_journal_links" ADD CONSTRAINT "pages_blocks_house_journal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_journal" ADD CONSTRAINT "pages_blocks_house_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_ventures_ventures" ADD CONSTRAINT "pages_blocks_house_ventures_ventures_mark_id_media_id_fk" FOREIGN KEY ("mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_ventures_ventures" ADD CONSTRAINT "pages_blocks_house_ventures_ventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_ventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_ventures" ADD CONSTRAINT "pages_blocks_house_ventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_openings_openings_links" ADD CONSTRAINT "pages_blocks_house_openings_openings_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_openings_openings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_openings_openings" ADD CONSTRAINT "pages_blocks_house_openings_openings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_house_openings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_openings" ADD CONSTRAINT "pages_blocks_house_openings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_contact" ADD CONSTRAINT "pages_blocks_house_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_picture" ADD CONSTRAINT "pages_blocks_house_picture_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_house_picture" ADD CONSTRAINT "pages_blocks_house_picture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_opening_links" ADD CONSTRAINT "_pages_v_blocks_house_opening_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_opening"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_opening" ADD CONSTRAINT "_pages_v_blocks_house_opening_mark_id_media_id_fk" FOREIGN KEY ("mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_opening" ADD CONSTRAINT "_pages_v_blocks_house_opening_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_title" ADD CONSTRAINT "_pages_v_blocks_house_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_text_links" ADD CONSTRAINT "_pages_v_blocks_house_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_text" ADD CONSTRAINT "_pages_v_blocks_house_text_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_text" ADD CONSTRAINT "_pages_v_blocks_house_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_rows_rows" ADD CONSTRAINT "_pages_v_blocks_house_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_rows_links" ADD CONSTRAINT "_pages_v_blocks_house_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_rows" ADD CONSTRAINT "_pages_v_blocks_house_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_feature_links" ADD CONSTRAINT "_pages_v_blocks_house_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_feature_list" ADD CONSTRAINT "_pages_v_blocks_house_feature_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_feature" ADD CONSTRAINT "_pages_v_blocks_house_feature_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_feature" ADD CONSTRAINT "_pages_v_blocks_house_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_letter_links" ADD CONSTRAINT "_pages_v_blocks_house_letter_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_letter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_letter" ADD CONSTRAINT "_pages_v_blocks_house_letter_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_letter" ADD CONSTRAINT "_pages_v_blocks_house_letter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_person_links" ADD CONSTRAINT "_pages_v_blocks_house_person_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_person"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_person" ADD CONSTRAINT "_pages_v_blocks_house_person_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_person" ADD CONSTRAINT "_pages_v_blocks_house_person_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_cards_cards_brand_marks" ADD CONSTRAINT "_pages_v_blocks_house_cards_cards_brand_marks_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_house_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_cards_cards_links" ADD CONSTRAINT "_pages_v_blocks_house_cards_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_cards_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_cards_cards" ADD CONSTRAINT "_pages_v_blocks_house_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_cards" ADD CONSTRAINT "_pages_v_blocks_house_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_journal_links" ADD CONSTRAINT "_pages_v_blocks_house_journal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_journal" ADD CONSTRAINT "_pages_v_blocks_house_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_ventures_ventures" ADD CONSTRAINT "_pages_v_blocks_house_ventures_ventures_mark_id_media_id_fk" FOREIGN KEY ("mark_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_ventures_ventures" ADD CONSTRAINT "_pages_v_blocks_house_ventures_ventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_ventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_ventures" ADD CONSTRAINT "_pages_v_blocks_house_ventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_openings_openings_links" ADD CONSTRAINT "_pages_v_blocks_house_openings_openings_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_openings_openings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_openings_openings" ADD CONSTRAINT "_pages_v_blocks_house_openings_openings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_house_openings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_openings" ADD CONSTRAINT "_pages_v_blocks_house_openings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_contact" ADD CONSTRAINT "_pages_v_blocks_house_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_picture" ADD CONSTRAINT "_pages_v_blocks_house_picture_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_house_picture" ADD CONSTRAINT "_pages_v_blocks_house_picture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_house_opening_links_order_idx" ON "pages_blocks_house_opening_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_opening_links_parent_id_idx" ON "pages_blocks_house_opening_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_opening_order_idx" ON "pages_blocks_house_opening" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_opening_parent_id_idx" ON "pages_blocks_house_opening" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_opening_path_idx" ON "pages_blocks_house_opening" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_opening_mark_idx" ON "pages_blocks_house_opening" USING btree ("mark_id");
  CREATE INDEX "pages_blocks_house_title_order_idx" ON "pages_blocks_house_title" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_title_parent_id_idx" ON "pages_blocks_house_title" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_title_path_idx" ON "pages_blocks_house_title" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_text_links_order_idx" ON "pages_blocks_house_text_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_text_links_parent_id_idx" ON "pages_blocks_house_text_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_text_order_idx" ON "pages_blocks_house_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_text_parent_id_idx" ON "pages_blocks_house_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_text_path_idx" ON "pages_blocks_house_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_text_picture_idx" ON "pages_blocks_house_text" USING btree ("picture_id");
  CREATE INDEX "pages_blocks_house_rows_rows_order_idx" ON "pages_blocks_house_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_rows_rows_parent_id_idx" ON "pages_blocks_house_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_rows_links_order_idx" ON "pages_blocks_house_rows_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_rows_links_parent_id_idx" ON "pages_blocks_house_rows_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_rows_order_idx" ON "pages_blocks_house_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_rows_parent_id_idx" ON "pages_blocks_house_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_rows_path_idx" ON "pages_blocks_house_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_feature_links_order_idx" ON "pages_blocks_house_feature_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_feature_links_parent_id_idx" ON "pages_blocks_house_feature_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_feature_list_order_idx" ON "pages_blocks_house_feature_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_feature_list_parent_id_idx" ON "pages_blocks_house_feature_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_feature_order_idx" ON "pages_blocks_house_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_feature_parent_id_idx" ON "pages_blocks_house_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_feature_path_idx" ON "pages_blocks_house_feature" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_feature_picture_idx" ON "pages_blocks_house_feature" USING btree ("picture_id");
  CREATE INDEX "pages_blocks_house_letter_links_order_idx" ON "pages_blocks_house_letter_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_letter_links_parent_id_idx" ON "pages_blocks_house_letter_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_letter_order_idx" ON "pages_blocks_house_letter" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_letter_parent_id_idx" ON "pages_blocks_house_letter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_letter_path_idx" ON "pages_blocks_house_letter" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_letter_portrait_idx" ON "pages_blocks_house_letter" USING btree ("portrait_id");
  CREATE INDEX "pages_blocks_house_person_links_order_idx" ON "pages_blocks_house_person_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_person_links_parent_id_idx" ON "pages_blocks_house_person_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_person_order_idx" ON "pages_blocks_house_person" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_person_parent_id_idx" ON "pages_blocks_house_person" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_person_path_idx" ON "pages_blocks_house_person" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_person_portrait_idx" ON "pages_blocks_house_person" USING btree ("portrait_id");
  CREATE INDEX "pages_blocks_house_cards_cards_brand_marks_order_idx" ON "pages_blocks_house_cards_cards_brand_marks" USING btree ("order");
  CREATE INDEX "pages_blocks_house_cards_cards_brand_marks_parent_idx" ON "pages_blocks_house_cards_cards_brand_marks" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_house_cards_cards_links_order_idx" ON "pages_blocks_house_cards_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_cards_cards_links_parent_id_idx" ON "pages_blocks_house_cards_cards_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_cards_cards_order_idx" ON "pages_blocks_house_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_cards_cards_parent_id_idx" ON "pages_blocks_house_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_cards_order_idx" ON "pages_blocks_house_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_cards_parent_id_idx" ON "pages_blocks_house_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_cards_path_idx" ON "pages_blocks_house_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_journal_links_order_idx" ON "pages_blocks_house_journal_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_journal_links_parent_id_idx" ON "pages_blocks_house_journal_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_journal_order_idx" ON "pages_blocks_house_journal" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_journal_parent_id_idx" ON "pages_blocks_house_journal" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_journal_path_idx" ON "pages_blocks_house_journal" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_ventures_ventures_order_idx" ON "pages_blocks_house_ventures_ventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_ventures_ventures_parent_id_idx" ON "pages_blocks_house_ventures_ventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_ventures_ventures_mark_idx" ON "pages_blocks_house_ventures_ventures" USING btree ("mark_id");
  CREATE INDEX "pages_blocks_house_ventures_order_idx" ON "pages_blocks_house_ventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_ventures_parent_id_idx" ON "pages_blocks_house_ventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_ventures_path_idx" ON "pages_blocks_house_ventures" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_openings_openings_links_order_idx" ON "pages_blocks_house_openings_openings_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_openings_openings_links_parent_id_idx" ON "pages_blocks_house_openings_openings_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_openings_openings_order_idx" ON "pages_blocks_house_openings_openings" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_openings_openings_parent_id_idx" ON "pages_blocks_house_openings_openings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_openings_order_idx" ON "pages_blocks_house_openings" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_openings_parent_id_idx" ON "pages_blocks_house_openings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_openings_path_idx" ON "pages_blocks_house_openings" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_contact_order_idx" ON "pages_blocks_house_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_contact_parent_id_idx" ON "pages_blocks_house_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_contact_path_idx" ON "pages_blocks_house_contact" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_picture_order_idx" ON "pages_blocks_house_picture" USING btree ("_order");
  CREATE INDEX "pages_blocks_house_picture_parent_id_idx" ON "pages_blocks_house_picture" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_house_picture_path_idx" ON "pages_blocks_house_picture" USING btree ("_path");
  CREATE INDEX "pages_blocks_house_picture_picture_idx" ON "pages_blocks_house_picture" USING btree ("picture_id");
  CREATE INDEX "_pages_v_blocks_house_opening_links_order_idx" ON "_pages_v_blocks_house_opening_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_opening_links_parent_id_idx" ON "_pages_v_blocks_house_opening_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_opening_order_idx" ON "_pages_v_blocks_house_opening" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_opening_parent_id_idx" ON "_pages_v_blocks_house_opening" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_opening_path_idx" ON "_pages_v_blocks_house_opening" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_opening_mark_idx" ON "_pages_v_blocks_house_opening" USING btree ("mark_id");
  CREATE INDEX "_pages_v_blocks_house_title_order_idx" ON "_pages_v_blocks_house_title" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_title_parent_id_idx" ON "_pages_v_blocks_house_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_title_path_idx" ON "_pages_v_blocks_house_title" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_text_links_order_idx" ON "_pages_v_blocks_house_text_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_text_links_parent_id_idx" ON "_pages_v_blocks_house_text_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_text_order_idx" ON "_pages_v_blocks_house_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_text_parent_id_idx" ON "_pages_v_blocks_house_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_text_path_idx" ON "_pages_v_blocks_house_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_text_picture_idx" ON "_pages_v_blocks_house_text" USING btree ("picture_id");
  CREATE INDEX "_pages_v_blocks_house_rows_rows_order_idx" ON "_pages_v_blocks_house_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_rows_rows_parent_id_idx" ON "_pages_v_blocks_house_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_rows_links_order_idx" ON "_pages_v_blocks_house_rows_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_rows_links_parent_id_idx" ON "_pages_v_blocks_house_rows_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_rows_order_idx" ON "_pages_v_blocks_house_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_rows_parent_id_idx" ON "_pages_v_blocks_house_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_rows_path_idx" ON "_pages_v_blocks_house_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_feature_links_order_idx" ON "_pages_v_blocks_house_feature_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_feature_links_parent_id_idx" ON "_pages_v_blocks_house_feature_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_feature_list_order_idx" ON "_pages_v_blocks_house_feature_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_feature_list_parent_id_idx" ON "_pages_v_blocks_house_feature_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_feature_order_idx" ON "_pages_v_blocks_house_feature" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_feature_parent_id_idx" ON "_pages_v_blocks_house_feature" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_feature_path_idx" ON "_pages_v_blocks_house_feature" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_feature_picture_idx" ON "_pages_v_blocks_house_feature" USING btree ("picture_id");
  CREATE INDEX "_pages_v_blocks_house_letter_links_order_idx" ON "_pages_v_blocks_house_letter_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_letter_links_parent_id_idx" ON "_pages_v_blocks_house_letter_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_letter_order_idx" ON "_pages_v_blocks_house_letter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_letter_parent_id_idx" ON "_pages_v_blocks_house_letter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_letter_path_idx" ON "_pages_v_blocks_house_letter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_letter_portrait_idx" ON "_pages_v_blocks_house_letter" USING btree ("portrait_id");
  CREATE INDEX "_pages_v_blocks_house_person_links_order_idx" ON "_pages_v_blocks_house_person_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_person_links_parent_id_idx" ON "_pages_v_blocks_house_person_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_person_order_idx" ON "_pages_v_blocks_house_person" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_person_parent_id_idx" ON "_pages_v_blocks_house_person" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_person_path_idx" ON "_pages_v_blocks_house_person" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_person_portrait_idx" ON "_pages_v_blocks_house_person" USING btree ("portrait_id");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_brand_marks_order_idx" ON "_pages_v_blocks_house_cards_cards_brand_marks" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_brand_marks_parent_idx" ON "_pages_v_blocks_house_cards_cards_brand_marks" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_links_order_idx" ON "_pages_v_blocks_house_cards_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_links_parent_id_idx" ON "_pages_v_blocks_house_cards_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_order_idx" ON "_pages_v_blocks_house_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_cards_cards_parent_id_idx" ON "_pages_v_blocks_house_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_cards_order_idx" ON "_pages_v_blocks_house_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_cards_parent_id_idx" ON "_pages_v_blocks_house_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_cards_path_idx" ON "_pages_v_blocks_house_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_journal_links_order_idx" ON "_pages_v_blocks_house_journal_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_journal_links_parent_id_idx" ON "_pages_v_blocks_house_journal_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_journal_order_idx" ON "_pages_v_blocks_house_journal" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_journal_parent_id_idx" ON "_pages_v_blocks_house_journal" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_journal_path_idx" ON "_pages_v_blocks_house_journal" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_ventures_ventures_order_idx" ON "_pages_v_blocks_house_ventures_ventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_ventures_ventures_parent_id_idx" ON "_pages_v_blocks_house_ventures_ventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_ventures_ventures_mark_idx" ON "_pages_v_blocks_house_ventures_ventures" USING btree ("mark_id");
  CREATE INDEX "_pages_v_blocks_house_ventures_order_idx" ON "_pages_v_blocks_house_ventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_ventures_parent_id_idx" ON "_pages_v_blocks_house_ventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_ventures_path_idx" ON "_pages_v_blocks_house_ventures" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_openings_openings_links_order_idx" ON "_pages_v_blocks_house_openings_openings_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_openings_openings_links_parent_id_idx" ON "_pages_v_blocks_house_openings_openings_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_openings_openings_order_idx" ON "_pages_v_blocks_house_openings_openings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_openings_openings_parent_id_idx" ON "_pages_v_blocks_house_openings_openings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_openings_order_idx" ON "_pages_v_blocks_house_openings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_openings_parent_id_idx" ON "_pages_v_blocks_house_openings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_openings_path_idx" ON "_pages_v_blocks_house_openings" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_contact_order_idx" ON "_pages_v_blocks_house_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_contact_parent_id_idx" ON "_pages_v_blocks_house_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_contact_path_idx" ON "_pages_v_blocks_house_contact" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_picture_order_idx" ON "_pages_v_blocks_house_picture" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_house_picture_parent_id_idx" ON "_pages_v_blocks_house_picture" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_house_picture_path_idx" ON "_pages_v_blocks_house_picture" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_house_picture_picture_idx" ON "_pages_v_blocks_house_picture" USING btree ("picture_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");
  ALTER TABLE "pages_blocks_house_opening_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_opening_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_opening" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_opening" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_title" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_title" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_text_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_text_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_text" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_text" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_rows_rows" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_rows_rows" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_rows_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_rows_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_rows" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_rows" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_feature_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_feature_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_feature_list" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_feature_list" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_feature" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_feature" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_letter_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_letter_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_letter" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_letter" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_person_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_person_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_person" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_person" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_cards_cards_brand_marks" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_cards_cards_brand_marks" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_cards_cards_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_cards_cards_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_cards_cards" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_cards_cards" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_cards" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_cards" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_journal_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_journal_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_journal" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_journal" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_ventures_ventures" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_ventures_ventures" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_ventures" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_ventures" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_openings_openings_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_openings_openings_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_openings_openings" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_openings_openings" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_openings" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_openings" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_contact" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_contact" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "pages_blocks_house_picture" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."pages_blocks_house_picture" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_opening_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_opening_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_opening" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_opening" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_title" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_title" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_text_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_text_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_text" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_text" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_rows_rows" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_rows_rows" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_rows_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_rows_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_rows" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_rows" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_feature_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_feature_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_feature_list" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_feature_list" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_feature" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_feature" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_letter_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_letter_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_letter" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_letter" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_person_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_person_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_person" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_person" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_cards_cards_brand_marks" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_cards_cards_brand_marks" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_cards_cards_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_cards_cards_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_cards_cards" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_cards_cards" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_cards" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_cards" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_journal_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_journal_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_journal" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_journal" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_ventures_ventures" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_ventures_ventures" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_ventures" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_ventures" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_openings_openings_links" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_openings_openings_links" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_openings_openings" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_openings_openings" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_openings" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_openings" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_contact" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_contact" TO pjk_app_access USING (true) WITH CHECK (true);
  ALTER TABLE "_pages_v_blocks_house_picture" ENABLE ROW LEVEL SECURITY;
  CREATE POLICY pjk_app ON "public"."_pages_v_blocks_house_picture" TO pjk_app_access USING (true) WITH CHECK (true);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_house_opening_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_opening" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_text_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_feature_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_letter_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_letter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_person_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_person" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_cards_cards_brand_marks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_cards_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_journal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_journal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_ventures_ventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_ventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_openings_openings_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_openings_openings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_openings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_house_picture" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_opening_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_opening" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_text_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_feature_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_letter_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_letter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_person_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_person" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_cards_cards_brand_marks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_cards_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_journal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_journal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_ventures_ventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_ventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_openings_openings_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_openings_openings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_openings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_contact" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_house_picture" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_house_opening_links" CASCADE;
  DROP TABLE "pages_blocks_house_opening" CASCADE;
  DROP TABLE "pages_blocks_house_title" CASCADE;
  DROP TABLE "pages_blocks_house_text_links" CASCADE;
  DROP TABLE "pages_blocks_house_text" CASCADE;
  DROP TABLE "pages_blocks_house_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_house_rows_links" CASCADE;
  DROP TABLE "pages_blocks_house_rows" CASCADE;
  DROP TABLE "pages_blocks_house_feature_links" CASCADE;
  DROP TABLE "pages_blocks_house_feature_list" CASCADE;
  DROP TABLE "pages_blocks_house_feature" CASCADE;
  DROP TABLE "pages_blocks_house_letter_links" CASCADE;
  DROP TABLE "pages_blocks_house_letter" CASCADE;
  DROP TABLE "pages_blocks_house_person_links" CASCADE;
  DROP TABLE "pages_blocks_house_person" CASCADE;
  DROP TABLE "pages_blocks_house_cards_cards_brand_marks" CASCADE;
  DROP TABLE "pages_blocks_house_cards_cards_links" CASCADE;
  DROP TABLE "pages_blocks_house_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_house_cards" CASCADE;
  DROP TABLE "pages_blocks_house_journal_links" CASCADE;
  DROP TABLE "pages_blocks_house_journal" CASCADE;
  DROP TABLE "pages_blocks_house_ventures_ventures" CASCADE;
  DROP TABLE "pages_blocks_house_ventures" CASCADE;
  DROP TABLE "pages_blocks_house_openings_openings_links" CASCADE;
  DROP TABLE "pages_blocks_house_openings_openings" CASCADE;
  DROP TABLE "pages_blocks_house_openings" CASCADE;
  DROP TABLE "pages_blocks_house_contact" CASCADE;
  DROP TABLE "pages_blocks_house_picture" CASCADE;
  DROP TABLE "_pages_v_blocks_house_opening_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_opening" CASCADE;
  DROP TABLE "_pages_v_blocks_house_title" CASCADE;
  DROP TABLE "_pages_v_blocks_house_text_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_text" CASCADE;
  DROP TABLE "_pages_v_blocks_house_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_house_rows_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_house_feature_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_feature_list" CASCADE;
  DROP TABLE "_pages_v_blocks_house_feature" CASCADE;
  DROP TABLE "_pages_v_blocks_house_letter_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_letter" CASCADE;
  DROP TABLE "_pages_v_blocks_house_person_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_person" CASCADE;
  DROP TABLE "_pages_v_blocks_house_cards_cards_brand_marks" CASCADE;
  DROP TABLE "_pages_v_blocks_house_cards_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_house_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_house_journal_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_journal" CASCADE;
  DROP TABLE "_pages_v_blocks_house_ventures_ventures" CASCADE;
  DROP TABLE "_pages_v_blocks_house_ventures" CASCADE;
  DROP TABLE "_pages_v_blocks_house_openings_openings_links" CASCADE;
  DROP TABLE "_pages_v_blocks_house_openings_openings" CASCADE;
  DROP TABLE "_pages_v_blocks_house_openings" CASCADE;
  DROP TABLE "_pages_v_blocks_house_contact" CASCADE;
  DROP TABLE "_pages_v_blocks_house_picture" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_media_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_media_fk";
  
  DROP INDEX "pages_rels_media_id_idx";
  DROP INDEX "_pages_v_rels_media_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "media_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "media_id";
  DROP TYPE "public"."enum_pages_blocks_house_opening_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_opening_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_opening_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_title_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_text_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_text_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_text_picture_side";
  DROP TYPE "public"."enum_pages_blocks_house_text_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_rows_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_rows_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_rows_numbering";
  DROP TYPE "public"."enum_pages_blocks_house_rows_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_feature_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_feature_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_feature_picture_side";
  DROP TYPE "public"."enum_pages_blocks_house_feature_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_letter_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_letter_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_letter_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_person_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_person_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_person_size";
  DROP TYPE "public"."enum_pages_blocks_house_person_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_cards_cards_brand_marks";
  DROP TYPE "public"."enum_pages_blocks_house_cards_cards_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_cards_cards_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_cards_cards_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_cards_look";
  DROP TYPE "public"."enum_pages_blocks_house_cards_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_journal_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_journal_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_journal_show";
  DROP TYPE "public"."enum_pages_blocks_house_journal_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_ventures_ventures_page";
  DROP TYPE "public"."enum_pages_blocks_house_ventures_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_openings_openings_links_page";
  DROP TYPE "public"."enum_pages_blocks_house_openings_openings_links_style";
  DROP TYPE "public"."enum_pages_blocks_house_openings_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_contact_scheme";
  DROP TYPE "public"."enum_pages_blocks_house_picture_width";
  DROP TYPE "public"."enum_pages_blocks_house_picture_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_opening_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_opening_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_opening_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_title_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_picture_side";
  DROP TYPE "public"."enum__pages_v_blocks_house_text_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_numbering";
  DROP TYPE "public"."enum__pages_v_blocks_house_rows_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_feature_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_feature_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_feature_picture_side";
  DROP TYPE "public"."enum__pages_v_blocks_house_feature_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_letter_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_letter_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_letter_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_person_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_person_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_person_size";
  DROP TYPE "public"."enum__pages_v_blocks_house_person_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_cards_brand_marks";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_cards_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_cards_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_cards_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_look";
  DROP TYPE "public"."enum__pages_v_blocks_house_cards_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_journal_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_journal_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_journal_show";
  DROP TYPE "public"."enum__pages_v_blocks_house_journal_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_ventures_ventures_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_ventures_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_openings_openings_links_page";
  DROP TYPE "public"."enum__pages_v_blocks_house_openings_openings_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_house_openings_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_contact_scheme";
  DROP TYPE "public"."enum__pages_v_blocks_house_picture_width";
  DROP TYPE "public"."enum__pages_v_blocks_house_picture_scheme";`)
}
