# forge-fitness.org

Marketing site for **Forge**, the AI fitness coach app (iOS + Android, private beta). Next.js 13.5 app router, Tailwind 3, framer-motion. Deployed on Vercel as project `forgewebsite` (team `jaygatsby988s-projects`) from the `main` branch of this repo; `forge-fitness.org` and `www.forge-fitness.org` point at it.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # must pass before pushing
```

## What is here

- `app/page.tsx` composes the one-page site: `Nav`, `Hero` (viewport-filling wordmark + CSS phone mockup), `Marquee`, `Product`, `Features` (bento), `Roadmap`, `Team`, `Waitlist`, `Footer`. Section ids `#product #features #roadmap #team #waitlist` are what the nav scrolls to.
- `app/api/waitlist/route.ts` takes the beta sign-ups. Every sign-up is written to the Vercel runtime logs; when `BLOB_READ_WRITE_TOKEN` is present (the `forge-waitlist` private Blob store is connected to the project) it also appends to `waitlist/emails.json` in that store, de-duplicated by email. Rate limit: 5 posts per minute per IP.
- `app/privacy`, `app/terms`: plain-English policies for the beta.
- `components/Reveal.tsx` holds the two motion primitives (`Reveal`, `MaskedLines`); everything respects `prefers-reduced-motion`.

## Design

One accent (ember `#FF4D1C`) on warm charcoal (`#0B0B0C`) with bone text (`#F2EFE8`). Display type is Bebas Neue, body is Manrope, both through `next/font`. No gradients, glass, glows or stock imagery; the phone screen is built from divs and SVG. Real numbers only: 200+ beta users, 1,000+ workouts logged.

## Reading the waitlist

In the Vercel dashboard: Storage → `forge-waitlist` → `waitlist/emails.json`. Or search runtime logs for `[waitlist] signup`.
