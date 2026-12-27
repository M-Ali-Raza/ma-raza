# Muhammad Ali Raza | Portfolio

A fast, interactive portfolio for a full-stack developer, built with Next.js, TypeScript and Tailwind CSS.

**Live site:** https://ma-raza.vercel.app/

## Features

- **Bento project grid** with slide-over case study drawers (overview and trade-offs, an interactive architecture diagram, and a sandbox preview)
- **Command palette** (`Ctrl/Cmd + K`) to jump to sections, copy my email, download my resume, open social links and toggle the theme
- **Live telemetry card** that measures real round-trip latency to a Next.js route handler (`/api/health`)
- **Dual-track contact section**: a resume and email panel for hiring teams, and a validated inquiry form (Server Action) for freelance clients
- **Light and dark themes** with no flash on load
- **SEO basics**: metadata, sitemap, robots and a generated Open Graph image
- Server Components by default, with client code only in interactive leaf components

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, cmdk, lucide-react, Resend (email), Upstash Redis (rate limiting), deployed on Vercel.

## Getting started

```bash
git clone https://github.com/M-Ali-Raza/ma-raza
cd ma-raza
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

Create a `.env.local` file in the project root:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for the sitemap and social preview |
| `RESEND_API_KEY` | Sends contact form emails through Resend |
| `CONTACT_TO_EMAIL` | Address that receives contact form messages |
| `UPSTASH_REDIS_REST_URL` | Upstash REST URL for contact form rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash REST token |

Everything works locally without these. In development the contact form logs the message to the terminal, and rate limiting is skipped when the Upstash variables are missing.

## Project structure

```
src/
  app/
    page.tsx                  # Home page
    projects/[slug]/          # Case study pages
    api/health/route.ts       # Telemetry endpoint
    actions/contact.ts        # Contact form Server Action
    sitemap.ts, robots.ts, opengraph-image.tsx
  components/
    bento/                    # Grid, drawer, architecture diagram, sandbox
    CommandPalette.tsx, ContactTabs.tsx, TelemetryCard.tsx, ...
  data/
    site.ts                   # Name, bio, links, skills
    projects/                 # Project content (typed)
  lib/theme.ts                # Shared theme helper
```

## Customizing

- Personal details, bio and skills: `src/data/site.ts`
- Projects (copy, stack, links, trade-offs, architecture nodes): `src/data/projects/`
- Screenshots: `public/projects/<slug>.png` (about 1600×900)
- Resume: `public/resume.pdf`

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Deployment

Deployed on Vercel. Import the repo, add the environment variables above, and every push to `main` redeploys automatically.