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

Backend (Payload CMS, database, auth, payments) is not wired yet — search for `shortcut:` comments for the hand-off points.
