# NavBharat

Frontend for the Nav Bharat Gurukul website and career counselling platform.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # career assessment scoring tests
npm run build
```

- Site copy and images: `src/lib/content.ts`
- Career assessment questions, scoring and careers: `src/lib/assessment.ts`
- Page animations (data-attribute driven): `src/components/Animations.tsx`

Admissions enquiries are saved through Payload to the `D1` binding. Before deploying to Cloudflare, configure the Worker secret `PAYLOAD_SECRET` and apply the checked-in migrations with `npx wrangler d1 migrations apply D1 --remote`.

For local enquiries, set a development-only `PAYLOAD_SECRET` in `.dev.vars` and run `npx wrangler d1 migrations apply D1 --local` before `npm run dev`.

Student accounts, assessment storage, and payments still use the frontend prototype. Search for `shortcut:` comments for the hand-off points.
