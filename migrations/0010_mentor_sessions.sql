-- Session requests become 1-to-1 mentor sessions on Google Meet. Live classes are removed: they were never used.

ALTER TABLE "counselling_requests" ADD COLUMN "about" text;
ALTER TABLE "counselling_requests" ADD COLUMN "message" text;
ALTER TABLE "counselling_requests" ADD COLUMN "mentor_id" integer REFERENCES "users"("id") ON UPDATE no action ON DELETE set null;
ALTER TABLE "counselling_requests" ADD COLUMN "mentor_name" text;
ALTER TABLE "counselling_requests" ADD COLUMN "link" text;
CREATE INDEX "counselling_requests_mentor_idx" ON "counselling_requests" ("mentor_id");

UPDATE "counselling_requests" SET "about" = (SELECT "name" || ', Class ' || CAST("cls" AS integer) || ', ' || "school" FROM "students" WHERE "students"."id" = "student_id");

DROP TABLE "attendance";
DROP TABLE "live_classes";
DROP INDEX "students_batch_idx";
ALTER TABLE "students" DROP COLUMN "batch_id";
DROP INDEX "payload_locked_documents_rels_batches_id_idx";
ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "batches_id";
DROP TABLE "batches";

UPDATE "pages" SET "body" = replace("body", 'Google Meet hosts live classes', 'Google Meet hosts one-to-one mentor sessions') WHERE "slug" = 'privacy';
