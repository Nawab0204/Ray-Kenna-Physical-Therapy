# Ray Kenna Physical Therapy — Deployment, Maintenance & Handover Guide

## 1. Architecture Summary
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Motion (`motion/react`), Lucide Icons.
- **Backend**: Express (`server.ts`) serving Vite middleware in development and the compiled `dist/` bundle in production, plus `/api/*`, `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.
- **Persistence**: Server-side JSON store (`data/clinic-store.json`, ignored or stored on persistent volume) for appointment enquiries, clinic hours notice, and FAQ edits.

## 2. Deployment Commands
1. Install dependencies: `npm install`
2. Build production bundle: `npm run build`
3. Start Node.js server on port 3000: `npm start` (`node server.ts`)

### Cloudflare Pages Deployment
- **Framework preset**: Vite (or None)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **SPA & API Support**: Static `dist/` serves cleanly on Cloudflare Workers/Pages (with `public/_headers` and `functions/` for `api/enquiries`, `api/reviews/google`, `api/public/clinic-data`, `sitemap.xml`, `robots.txt`, `llms.txt`).
- **Optional Cloudflare Env Vars**: `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`, `ENQUIRY_WEBHOOK_URL`, `VITE_GOOGLE_MAPS_EMBED_KEY`, `VITE_GA4_MEASUREMENT_ID`.

## 3. Integrations Requiring Clinic Credentials (`.env.example`)
- `ADMIN_PASSCODE`: Server-side passcode for `/admin`. If unset, the clinic owner can claim an initial passcode via the first-run setup form at `/admin`.
- `SESSION_SECRET`: Server-side HMAC signing secret for admin Bearer sessions.
- `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID`: Enables live verified Google review display on the Reviews section and `/reviews`.
- `VITE_GOOGLE_MAPS_EMBED_KEY`: Optional Google Maps Embed API key restricted to your domain.
- `VITE_GA4_MEASUREMENT_ID` / `VITE_GTM_ID`: Optional analytics IDs (activated only after visitor cookie consent).
- `VITE_GSC_VERIFICATION`: Optional Google Search Console HTML meta verification token.
- `VITE_FACEBOOK_MESSENGER_URL`: Optional verified Messenger URL (`https://m.me/...`) once confirmed by the clinic.

## 4. Content Requiring Clinic Approval Before Public Launch
- Genuine portrait photograph of Ray Kenna (replace practitioner portrait slot on Homepage & `/about`).
- Genuine exterior/interior photographs of 2 Woodlands Grove, Woodland, Letterkenny (`F92 R82T`).
- Official opening hours and clinic fee policy (currently omitted/non-invented).
- Practitioner review of all 6 treatment guides, 8 Health & Recovery Resource articles, and conditions pages.
- Legal sign-off on draft Privacy Policy, Cookie Policy, Website Terms, and Accessibility Statement.
- Approval of the proposed `RK` monogram logo concept.

## 5. Quality Assurance Checklist Summary
- **Passed (verified in codebase)**:
  - All 22+ dedicated routes and custom 404 page implemented.
  - Strictly verified business info (Letterkenny address, `F92 R82T`, `+353 87 996 4294`, `rayjkenna@gmail.com`, accessibility, accepted payment methods).
  - Zero fabricated testimonials, prices, hours, credentials, or cure claims.
  - GDPR enquiry form data minimisation, honeypot spam protection, IP rate limiting, and server-side validation.
  - Cookie consent banner gating optional analytics before explicit consent.
  - Authenticated `/admin` portal using `scrypt` salted password hashing and HMAC Bearer sessions in memory.
- **Requires Post-Deploy Live Testing**:
  - Live Lighthouse Performance / Accessibility / SEO / Best Practices scores against production URL.
  - Live cross-device visual inspection across 320px, 375px, 390px, 768px, 1024px, 1440px, and 1920px viewports.
  - Live Google Places API review fetch once credentials are added.
