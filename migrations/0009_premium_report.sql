-- AI text of each report, and which students have Premium.

ALTER TABLE "assessment_results" ADD COLUMN "analysis" text;
ALTER TABLE "students" ADD COLUMN "premium" integer DEFAULT false;

-- 0008 took this wording out because there was no AI yet.
UPDATE "site_settings" SET "seo_description" = replace("seo_description", 'a career counselling platform', 'an AI-assisted career counselling platform');
UPDATE "pages" SET "body" = replace("body", 'Cloudflare runs the website and database, and Resend', 'Cloudflare runs the website and database, and its AI writes part of the career report from the student''s class and assessment answers, without their name or contact details. Google Meet hosts live classes, and Resend') WHERE "slug" = 'privacy';
