# Indograce Projects — Official Marketing & Lead-Generation Platform

Dark forged-steel web platform for **Indograce Projects** (`indograce.com`), a pre-engineered steel building (PEB), roofing, and structural interiors contractor based at 16th Milestone, Thonnakkal, Trivandrum, Kerala.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 + CSS custom properties in `styles/tokens.css`
- **3D & Motion**: React Three Fiber + Drei + Postprocessing (Bloom), GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion
- **CMS**: Sanity schemas in `/sanity/schemas/` with automatic fallback to typed data in `/content/*.ts`
- **Forms & Delivery**: React Hook Form + Zod validation + `/api/quote` (honeypot, rate-limit, Resend email, WhatsApp deep link)
- **SEO**: Dynamic `opengraph-image.tsx`, `sitemap.ts`, `robots.ts`, Schema.org JSON-LD (`LocalBusiness`, `BreadcrumbList`, `FAQPage`, `Article`, `CreativeWork`), and 301 legacy redirects in `next.config.ts`

---

## Local Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

### Scripts

- `pnpm dev` — Run local development server
- `pnpm build` — Build production bundle
- `pnpm start` — Start production server
- `pnpm lint` — Run ESLint
- `npx tsc --noEmit` — Strict TypeScript check

---

## Environment Variables (`.env.example`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://indograce.com`) |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Optional Sanity project ID (falls back to `/content/*.ts` when empty) |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset (`production`) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version (`2024-11-01`) |
| `SANITY_API_TOKEN` | Read/write token for private datasets or webhooks |
| `RESEND_API_KEY` | Resend API key for quote enquiry emails |
| `RESEND_FROM_EMAIL` | Verified sender address (`quotes@indograce.com`) |
| `LEAD_DESTINATION_EMAIL` | Destination inbox (`info@indograce.com`) |
| `LEADS_WEBHOOK_URL` | Optional Sanity / Google Sheets lead storage endpoint |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`) |

---

## Sanity CMS & Fallback Content

Schemas are ready in [`sanity/schemas/`](file:///c:/Users/MADHAV%20MP/Desktop/studio%20vygrid/indograce.com/sanity/schemas/index.ts):
- `category` · `project` · `post` · `testimonial` · `settings`

Whenever `NEXT_PUBLIC_SANITY_PROJECT_ID` is unset, [`lib/sanity.ts`](file:///c:/Users/MADHAV%20MP/Desktop/studio%20vygrid/indograce.com/lib/sanity.ts) seamlessly reads fallback typed data from [`content/`](file:///c:/Users/MADHAV%20MP/Desktop/studio%20vygrid/indograce.com/content/):
- `content/categories.ts` (all 12 categories & sub-categories)
- `content/projects.ts` (featured and catalog projects)
- `content/posts.ts` (blog articles)
- `content/testimonials.ts`
- `content/faqs.ts`
- `content/site.ts`

---

## Deployment on Vercel

1. Push repository to GitHub/GitLab.
2. Import project in **Vercel** (`Framework Preset: Next.js`, `Install Command: pnpm install`, `Build Command: pnpm build`).
3. Configure environment variables (`RESEND_API_KEY`, `LEAD_DESTINATION_EMAIL`, optional `NEXT_PUBLIC_SANITY_*`, `NEXT_PUBLIC_GA_ID`).
4. Point `indograce.com` DNS to Vercel and verify `sitemap.xml` and `robots.txt` in Google Search Console.

---

## `[CLIENT TO CONFIRM]` Checklist

- Real photography from completed sites (`public/images/projects/*`) to replace architectural placeholder images.
- Verified metrics for `Why Indograce` (`Faster Construction` % and `Affordable Pricing` sample savings).
- Project specs (`size`, `span`, `duration`, `client`) in `content/projects.ts`.
- Verified client testimonials in `content/testimonials.ts`.
- Official YouTube handle and exact Thonnakkal GPS coordinates (`lib/seo.ts`).
- Vector logo file if preferred over `<Logo />` SVG component (`components/ui/Logo.tsx`).
