-- Content staff edit in /admin: pages, programmes, articles, testimonials, facilities, highlights, FAQs, gallery, photos and site details.

CREATE TABLE "pages" (
  "id" integer PRIMARY KEY NOT NULL,
  "slug" text NOT NULL,
  "in_footer" integer DEFAULT true,
  "title" text NOT NULL,
  "note" text,
  "description" text,
  "body" text NOT NULL,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);

CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" ("slug");

CREATE INDEX "pages_updated_at_idx" ON "pages" ("updated_at");

CREATE INDEX "pages_created_at_idx" ON "pages" ("created_at");

CREATE TABLE "programmes_structure" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" text PRIMARY KEY NOT NULL,
  "title" text NOT NULL,
  "text" text NOT NULL,
  FOREIGN KEY ("_parent_id") REFERENCES "programmes"("id") ON UPDATE no action ON DELETE cascade
);

CREATE INDEX "programmes_structure_order_idx" ON "programmes_structure" ("_order");

CREATE INDEX "programmes_structure_parent_id_idx" ON "programmes_structure" ("_parent_id");

CREATE TABLE "programmes" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "slug" text NOT NULL,
  "section" text NOT NULL,
  "title" text NOT NULL,
  "audience" text NOT NULL,
  "short" text NOT NULL,
  "intro" text NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  "tags" text NOT NULL,
  "highlights" text NOT NULL,
  "subjects" text NOT NULL,
  "method" text NOT NULL,
  "assessment" text NOT NULL,
  "extra_title" text,
  "extra_points" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "programmes__order_idx" ON "programmes" ("_order");

CREATE UNIQUE INDEX "programmes_slug_idx" ON "programmes" ("slug");

CREATE INDEX "programmes_photo_idx" ON "programmes" ("photo_id");

CREATE INDEX "programmes_updated_at_idx" ON "programmes" ("updated_at");

CREATE INDEX "programmes_created_at_idx" ON "programmes" ("created_at");

CREATE TABLE "articles" (
  "id" integer PRIMARY KEY NOT NULL,
  "slug" text NOT NULL,
  "published_at" text,
  "title" text NOT NULL,
  "tag" text NOT NULL,
  "summary" text,
  "photo_id" integer,
  "stock_photo" text,
  "body" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" ("slug");

CREATE INDEX "articles_published_at_idx" ON "articles" ("published_at");

CREATE INDEX "articles_photo_idx" ON "articles" ("photo_id");

CREATE INDEX "articles_updated_at_idx" ON "articles" ("updated_at");

CREATE INDEX "articles_created_at_idx" ON "articles" ("created_at");

CREATE TABLE "testimonials" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "name" text NOT NULL,
  "role" text NOT NULL,
  "quote" text NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "testimonials__order_idx" ON "testimonials" ("_order");

CREATE INDEX "testimonials_photo_idx" ON "testimonials" ("photo_id");

CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" ("updated_at");

CREATE INDEX "testimonials_created_at_idx" ON "testimonials" ("created_at");

CREATE TABLE "facilities" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "title" text NOT NULL,
  "text" text NOT NULL,
  "icon" text DEFAULT 'School' NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "facilities__order_idx" ON "facilities" ("_order");

CREATE INDEX "facilities_photo_idx" ON "facilities" ("photo_id");

CREATE INDEX "facilities_updated_at_idx" ON "facilities" ("updated_at");

CREATE INDEX "facilities_created_at_idx" ON "facilities" ("created_at");

CREATE TABLE "highlights" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "title" text NOT NULL,
  "text" text NOT NULL,
  "tags" text NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "highlights__order_idx" ON "highlights" ("_order");

CREATE INDEX "highlights_photo_idx" ON "highlights" ("photo_id");

CREATE INDEX "highlights_updated_at_idx" ON "highlights" ("updated_at");

CREATE INDEX "highlights_created_at_idx" ON "highlights" ("created_at");

CREATE TABLE "faqs" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "question" text NOT NULL,
  "answer" text NOT NULL,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
);

CREATE INDEX "faqs__order_idx" ON "faqs" ("_order");

CREATE INDEX "faqs_updated_at_idx" ON "faqs" ("updated_at");

CREATE INDEX "faqs_created_at_idx" ON "faqs" ("created_at");

CREATE TABLE "gallery" (
  "id" integer PRIMARY KEY NOT NULL,
  "_order" text,
  "category" text NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  "video" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "gallery__order_idx" ON "gallery" ("_order");

CREATE INDEX "gallery_photo_idx" ON "gallery" ("photo_id");

CREATE INDEX "gallery_updated_at_idx" ON "gallery" ("updated_at");

CREATE INDEX "gallery_created_at_idx" ON "gallery" ("created_at");

CREATE TABLE "media" (
  "id" integer PRIMARY KEY NOT NULL,
  "alt" text NOT NULL,
  "_objectkey" text,
  "updated_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "created_at" text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  "url" text,
  "thumbnail_u_r_l" text,
  "filename" text,
  "mime_type" text,
  "filesize" numeric,
  "width" numeric,
  "height" numeric
);

CREATE INDEX "media_updated_at_idx" ON "media" ("updated_at");

CREATE INDEX "media_created_at_idx" ON "media" ("created_at");

CREATE UNIQUE INDEX "media_filename_idx" ON "media" ("filename");

CREATE TABLE "site_settings_stats" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" text PRIMARY KEY NOT NULL,
  "value" numeric NOT NULL,
  "suffix" text,
  "label" text NOT NULL,
  "photo_id" integer,
  "stock_photo" text,
  FOREIGN KEY ("photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("_parent_id") REFERENCES "site_settings"("id") ON UPDATE no action ON DELETE cascade
);

CREATE INDEX "site_settings_stats_order_idx" ON "site_settings_stats" ("_order");

CREATE INDEX "site_settings_stats_parent_id_idx" ON "site_settings_stats" ("_parent_id");

CREATE INDEX "site_settings_stats_photo_idx" ON "site_settings_stats" ("photo_id");

CREATE TABLE "site_settings" (
  "id" integer PRIMARY KEY NOT NULL,
  "phone" text NOT NULL,
  "whatsapp" text NOT NULL,
  "email" text NOT NULL,
  "address" text NOT NULL,
  "intro" text NOT NULL,
  "families" text,
  "faculty" text,
  "admission_year" text NOT NULL,
  "home_photo_id" integer,
  "student_photo_id" integer,
  "about" text NOT NULL,
  "vision" text NOT NULL,
  "mission" text NOT NULL,
  "philosophy" text NOT NULL,
  "values" text NOT NULL,
  "about_photo1_id" integer,
  "about_photo2_id" integer,
  "about_photo3_id" integer,
  "campus_photo_id" integer,
  "seo_title" text NOT NULL,
  "seo_description" text NOT NULL,
  "updated_at" text,
  "created_at" text,
  FOREIGN KEY ("home_photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("student_photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("about_photo1_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("about_photo2_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("about_photo3_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null,
  FOREIGN KEY ("campus_photo_id") REFERENCES "media"("id") ON UPDATE no action ON DELETE set null
);

CREATE INDEX "site_settings_home_photo_idx" ON "site_settings" ("home_photo_id");

CREATE INDEX "site_settings_student_photo_idx" ON "site_settings" ("student_photo_id");

CREATE INDEX "site_settings_about_photo1_idx" ON "site_settings" ("about_photo1_id");

CREATE INDEX "site_settings_about_photo2_idx" ON "site_settings" ("about_photo2_id");

CREATE INDEX "site_settings_about_photo3_idx" ON "site_settings" ("about_photo3_id");

CREATE INDEX "site_settings_campus_photo_idx" ON "site_settings" ("campus_photo_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer REFERENCES "pages"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" ("pages_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "programmes_id" integer REFERENCES "programmes"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_programmes_id_idx" ON "payload_locked_documents_rels" ("programmes_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "articles_id" integer REFERENCES "articles"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" ("articles_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testimonials_id" integer REFERENCES "testimonials"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" ("testimonials_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "facilities_id" integer REFERENCES "facilities"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_facilities_id_idx" ON "payload_locked_documents_rels" ("facilities_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "highlights_id" integer REFERENCES "highlights"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_highlights_id_idx" ON "payload_locked_documents_rels" ("highlights_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faqs_id" integer REFERENCES "faqs"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" ("faqs_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "gallery_id" integer REFERENCES "gallery"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_gallery_id_idx" ON "payload_locked_documents_rels" ("gallery_id");

ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer REFERENCES "media"("id") ON UPDATE no action ON DELETE cascade;

CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" ("media_id");
