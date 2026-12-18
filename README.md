# NavBharat

The Nav Bharat Gurukul website and career counselling platform.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # career assessment scoring tests
npm run build
```

- Website content staff edit in `/admin`: defined in `src/lib/website.ts`, read by pages through `src/lib/site-data.ts`
- Fixed copy (career page, plans, menu) and fallback stock photos: `src/lib/content.ts`
- Career assessment: the question bank is `src/lib/questions.ts`; choosing questions, scoring and careers are in `src/lib/assessment.ts`. Each student gets 18 questions: first their stream (Classes 11–12) or favourite subject (8–10), then one from each slot that suits that answer and their class, picked by student id and changed on every retake. Every question in a slot carries the same points, so scores stay comparable.
- Page animations (data-attribute driven): `src/components/Animations.tsx`

## Backend (Cloudflare Workers + D1 + KV + Payload)

- **Admin panel:** `/admin` (Payload). The first account must use `ADMIN_EMAIL` and is always an Administrator; add Counsellors and Content Managers from **Users**.
  - Administrator: everything. Counsellor: read and update enquiries. Mentor: only their own mentor sessions. Content Manager: the **Website** section only; no enquiries or student data.
- **Website content:** saved changes show on the next page view. Photos go to Workers KV (`PHOTOS`, free up to 1 GB); each upload is shrunk to at most 1600px and re-saved as WebP, which also removes GPS location. Videos are YouTube links. Articles without a publish date are drafts. `migrations/0006` loaded the original placeholder content. `migrations/0008` removes the invented testimonials and figures, unless staff have changed them.
- **Students:** sign up at `/register` (Turnstile-checked, via `/api/register`) and log in at `/login` with mobile number + password. Assessment answers are sent to `/api/assessment-results`; the server scores them, so results can't be faked. The site calls Payload through `/api/student/*`, which keeps the student's login in its own cookie, so a staff login in the same browser is untouched (`src/lib/student-login.ts`). Students see only their own data and can't open `/admin`; staff see all students and results there.
- **Career report:** `/api/career-report` sends each student only what they may see. Cloudflare Workers AI explains the scores (class and answers only, no names) on the first visit and the text is kept with the result; without AI the report still opens. An Administrator ticks **Premium** on a student to open the full report. Each interest area has two or more careers; the student's second interest picks between them (`recommend` in `src/lib/assessment.ts`). Career facts are in `src/lib/career-details.ts`, the AI's instructions in `src/lib/analysis.ts`.
- **Mentor sessions (1-to-1):** a student asks from the dashboard (`/api/request-session`, one open request each), which emails `ADMISSIONS_EMAIL`. In `/admin` → **Mentor sessions**, staff choose a mentor; staff or that mentor then set the time, paste a Google Meet link and set the status to Scheduled. The student sees the mentor, time and **Join on Google Meet**, never the remarks. Mentors (**Users**, role Mentor) see only their own sessions. Nobody is emailed when a session is scheduled.
- **Admission enquiries:** the public form posts to `/api/enquire`, which checks Cloudflare Turnstile, saves to D1 with status `New enquiry`, then emails `ADMISSIONS_EMAIL` through Resend. A failed email is logged; the enquiry is still saved.
- **Database changes:** SQL files in `migrations/`, applied with Wrangler. To make one: change the Payload collection, run `npx payload migrate:create tmp` to see the SQL Payload expects, copy only the new statements into the next numbered `.sql` file, and delete the generated `tmp` files.

### Secrets and settings

| Name | Where | Value |
| --- | --- | --- |
| `PAYLOAD_SECRET` | Worker secret | long random string |
| `ADMIN_EMAIL` | Worker secret | the only email allowed to create the first admin account |
| `TURNSTILE_SECRET_KEY` | Worker secret | from Cloudflare → Turnstile |
| `RESEND_API_KEY` | Worker secret | Resend → API Keys (Sending access) |
| `ADMISSIONS_EMAIL` | Worker secret | who gets new-enquiry emails; comma-separate several |
| `EMAIL_FROM` | Worker secret, optional | e.g. `Nav Bharat Gurukul <admissions@yourdomain>` once the domain is verified in Resend |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | `.env.production` (committed) | from Cloudflare → Turnstile (public) |
| `NEXT_PUBLIC_GA_ID` | `.env.production` (committed) | Google Analytics 4 measurement ID (public); production builds only |
| `NEXT_PUBLIC_SITE_URL` | `.env.production` (committed) | the school's own address, e.g. `https://example.in`. Until it is set, Google is told not to list the site and `/sitemap.xml` is empty |

Locally, put the secrets in `.env.development` (gitignored; a plain `.env` would get bundled into the Worker). The public site key lives in `.env.production`, which is committed. Turnstile's test secret `1x0000000000000000000000000000000AA` always passes; without a site key the form uses the matching test key.

### Domain

`navbharatgurukul.com` and `www` are in `routes` in `wrangler.jsonc`; `www` redirects to the main address (`next.config.ts`). The domain must be active in the Cloudflare account, and listed in the Turnstile widget's hostnames or sign-up and enquiries stop working there.

### First-time setup

`npx wrangler kv namespace create navbharat-photos`, then put its ID next to `PHOTOS` in `wrangler.jsonc`.

### Commands

```bash
npx wrangler d1 migrations apply D1 --local   # once, and after new migrations
npm run dev                                   # http://localhost:3000, admin at /admin
npm run typecheck && npm run lint && npm test
npm run generate:types                        # after changing collections or wrangler.jsonc
npm run backup                                # copies the production database to backups/
npm run deploy                                # builds, applies remote migrations, then deploys
```

### Backups

- **Undo a mistake (automatic):** D1 Time Travel can restore any minute of the last 30 days (7 on the free plan). Restoring overwrites the live database; the command prints a bookmark that undoes it.

  ```bash
  npx wrangler d1 time-travel restore D1 --timestamp "2026-12-16T09:00:00+05:30"
  ```

- **Lost database, or older than that (manual):** `npm run backup` saves a full copy to `backups/` (gitignored). Run it weekly and before risky changes, and move the file to private storage: it contains student personal data. The export briefly blocks the live database. To restore, create a new D1 database, put its ID in `wrangler.jsonc`, then:

  ```bash
  npx wrangler d1 execute D1 --remote --file backups/<file>.sql
  ```

Photos are not part of these backups: keep the originals.

Free plan: the Worker size fits (~21 MB of 64 MB), but pages use far more than its 10 ms CPU limit, so Cloudflare may stop some requests (error 1102). Check with `npx wrangler tail navbharat`; the Workers Paid plan removes that risk.

Payments, OTP login and password reset are not built yet. Search for `shortcut:` comments for the hand-off points.
