# Tokyo Isesaki &mdash; Website

Official website of **Tokyo Isesaki International Education Foundation Pvt. Ltd.**, a Japan study & work counselling centre and Japanese language school in New Road, Pokhara, Nepal (MOEST 2082/83, Reg. No. 899).

This repository contains the public website (**frontend**) and the API that will power its forms and data (**backend**).

| | |
|---|---|
| **Repository** | <https://github.com/PocomatDevineers/Tokyo-Isesaki-> |
| **Frontend** | Next.js 16 (App Router) &middot; React 19 &middot; TypeScript &middot; Bun |
| **Backend** | Express 5 &middot; TypeScript &middot; Node.js 22.9+ |
| **Status** | Frontend complete and responsive. Backend scaffolded (health check only). Forms are not connected yet &mdash; see [Roadmap](#roadmap). |

---

## Table of contents

1. [Quick start](#quick-start)
2. [Repository structure](#repository-structure)
3. [Environment variables](#environment-variables)
4. [Available scripts](#available-scripts)
5. [Frontend architecture](#frontend-architecture)
6. [Styling guide](#styling-guide)
7. [SEO, performance and accessibility](#seo-performance-and-accessibility)
8. [Backend architecture](#backend-architecture)
9. [Common tasks](#common-tasks)
10. [Quality checklist before you push](#quality-checklist-before-you-push)
11. [Git workflow](#git-workflow)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)
14. [Roadmap](#roadmap)
15. [Contributors and partners](#contributors-and-partners)

---

## Quick start

### Prerequisites

| Tool | Version | Used for |
|---|---|---|
| [Bun](https://bun.sh) | 1.4 or newer | Installing packages and running the frontend |
| [Node.js](https://nodejs.org) | 22.9 or newer | Running the backend (and Next.js tooling) |
| [Git](https://git-scm.com) | any recent | Version control |

### 1. Clone

```bash
git clone https://github.com/PocomatDevineers/Tokyo-Isesaki-.git
cd Tokyo-Isesaki-
```

### 2. Run the frontend

```bash
cd frontend
bun install
bun run dev
```

Open <http://localhost:3000>.

### 3. Run the backend (optional &mdash; only needed when working on the API)

```bash
cd backend
bun install
cp .env.example .env        # PowerShell: Copy-Item .env.example .env
bun run dev
```

Check it is running: <http://localhost:4000/api/health> should return `{"status":"ok", ...}`.

> **Windows tip:** all commands above work in PowerShell. Run frontend and backend in two separate terminal windows.

---

## Repository structure

```text
Tokyo-Isesaki-/
|-- frontend/                     Public website (Next.js)
|   |-- app/                      Routes - one folder per page
|   |   |-- layout.tsx            Root layout: fonts, metadata, JSON-LD, header, footer
|   |   |-- page.tsx              Home page
|   |   |-- about/                About us
|   |   |-- services/             Services
|   |   |-- study-in-japan/       Study in Japan guide
|   |   |-- schools/              Partner schools directory
|   |   |-- courses/              Japanese language courses
|   |   |-- success-stories/      Student success stories
|   |   |-- blog/                 Articles
|   |   |-- contact/              Contact + booking form (#book) + office map
|   |   |-- not-found.tsx         404 page
|   |   |-- sitemap.ts            /sitemap.xml
|   |   |-- robots.ts             /robots.txt
|   |   |-- opengraph-image.png   Social sharing image
|   |   `-- globals.css           All site styles
|   |-- components/               Reusable UI (see below)
|   |-- lib/seo.ts                Site URL, metadata helper, structured data
|   |-- public/                   Static files: logos, icons, partner logos
|   |-- next.config.ts            Next.js configuration
|   |-- AGENTS.md                 Notes for AI coding tools (written by `next dev` - commit it, do not edit)
|   `-- README.md                 Short pointer to this file
|
`-- backend/                      API (Express)
    |-- src/
    |   |-- server.ts             Starts the server, graceful shutdown
    |   |-- app.ts                Builds the Express app (middleware + routes)
    |   |-- config/env.ts         Validated environment variables
    |   |-- routes/               URL -> handler mapping (index.ts mounts all)
    |   |-- controllers/          Request/response handling (empty for now)
    |   |-- services/             Business logic (empty for now)
    |   |-- middleware/           404 and central error handler
    |   `-- utils/app-error.ts    Error class with an HTTP status
    |-- tests/
    `-- .env.example              Template for backend settings
```

---

## Environment variables

Never commit real `.env` files &mdash; they are ignored by Git.

### Frontend &mdash; `frontend/.env.local`

| Variable | Required | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Yes, in production** | `https://tokyoisesaki.edu.np` | The live domain. Used for canonical URLs, the sitemap, robots.txt, Open Graph and structured data. |

If it is not set, the site falls back to Vercel's production URL (when hosted on Vercel) and then to `https://tokyoisesaki.edu.np`. **Set it to the real domain before launch**, otherwise search engines receive wrong links.

### Backend &mdash; `backend/.env` (copy from `.env.example`)

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `NODE_ENV` | No | `development` | `production` hides error details from API responses. |
| `PORT` | No | `4000` | Port the API listens on. |
| `CORS_ORIGIN` | **Yes** | &mdash; | The frontend address allowed to call the API, e.g. `http://localhost:3000`. The server refuses to start without it. |
| `DATABASE_URL` | Not yet | &mdash; | Reserved for the PostgreSQL database layer. |

---

## Available scripts

### Frontend (`cd frontend`)

| Command | What it does |
|---|---|
| `bun run dev` | Development server with hot reload on port 3000. **Not** for performance testing. |
| `bun run build` | Production build (`next build --webpack`). Also type-checks the project. |
| `bun run start` | Serves the production build on port 3000. |
| `bun run prod` | `build` + `start` in one step. |
| `bun run lint` | Runs ESLint. |

### Backend (`cd backend`)

| Command | What it does |
|---|---|
| `bun run dev` | Starts the API with auto-restart on file changes. Reads `.env`. |
| `bun run build` | Compiles TypeScript to `dist/`. |
| `bun run start` | Runs the compiled API from `dist/`. |
| `bun run typecheck` | Type-checks without building. |

---

## Frontend architecture

### Key ideas

- **Server components by default.** Pages and most components render on the server and ship no JavaScript. Only four components run in the browser (marked `"use client"`): the header menu, the enquiry form, the schools filter and the blog filter. Keep it that way &mdash; every new client component makes the site slower on phones.
- **Content lives in data, not in markup.** Lists such as navigation, services, articles and images are defined once in `components/site-data.ts` and rendered by the pages.
- **One stylesheet.** All styling is in `app/globals.css` (see [Styling guide](#styling-guide)).
- **Next.js 16 is new.** Some APIs differ from older tutorials. When in doubt, read the docs that ship with the installed version in `frontend/node_modules/next/dist/docs/`.

### Notable settings in `next.config.ts`

| Setting | What it does |
|---|---|
| `redirects()` | Permanent redirects for renamed or removed pages (currently `/counselling` &rarr; `/contact`). |
| `images` | Serves AVIF/WebP, caches optimised images for 31 days, allows remote images from `images.unsplash.com` only. |
| `experimental.inlineCss` | Puts the CSS inside the HTML so the first page draws faster on mobile data. |
| `experimental.optimizePackageImports` | Loads only the `lucide-react` icons that are actually used. |
| `cacheComponents`, `partialPrefetching` | Next.js 16 caching and link-prefetching features. Read the bundled docs before changing them. |
| `experimental.agentFeedback` | Makes `next dev` write the feedback section of `AGENTS.md`. |
| `poweredByHeader: false` | Hides the `X-Powered-By: Next.js` header. |

### Pages

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Home: hero, services, pathways, articles, call to action |
| `/about` | `app/about/page.tsx` | |
| `/services` | `app/services/page.tsx` | |
| `/study-in-japan` | `app/study-in-japan/page.tsx` | |
| `/schools` | `app/schools/page.tsx` | Uses `SchoolsDirectory` (search + filters) |
| `/courses` | `app/courses/page.tsx` | |
| `/success-stories` | `app/success-stories/page.tsx` | |
| `/blog` | `app/blog/page.tsx` | Uses `BlogExplorer` (search + categories) |
| `/contact` | `app/contact/page.tsx` | Booking/enquiry form at `#book`, Google Map of the office |
| `/counselling` | &mdash; | Permanent redirect to `/contact` (in `next.config.ts`) |

All "Book counselling" buttons point to `/contact#book`.

### Components

| File | Type | Purpose |
|---|---|---|
| `components/header.tsx` | Client | Top contact bar, main navigation, mobile menu (closes with <kbd>Esc</kbd>) |
| `components/footer.tsx` | Server | Footer links, office details, partners, contributors |
| `components/logo.tsx` | Server | Site logo (`light` variant for dark backgrounds) |
| `components/ui.tsx` | Server | Shared building blocks: `ButtonLink`, `SectionTitle`, `PageHero`, `CtaBand`, `ArticleCard` |
| `components/enquiry-form.tsx` | Client | Configurable form (`fields` prop). Currently shows a thank-you message only &mdash; **not connected to the backend yet** |
| `components/schools-directory.tsx` | Client | Search and filter for schools (placeholder data) |
| `components/blog-explorer.tsx` | Client | Search and category filter for articles |
| `components/site-data.ts` | Data | `NAV_ITEMS`, `IMAGES`, `SERVICES`, `PATHWAYS`, `ARTICLES`, `DESTINATIONS` |
| `lib/seo.ts` | Helper | `SITE_URL`, `buildPageMetadata()`, `getOrganizationJsonLd()`, `getBreadcrumbJsonLd()` |

---

## Styling guide

All styles are in **`frontend/app/globals.css`**. Pages use readable class names (for example `footer-grid`, `office-map`) rather than utility classes.

### Design tokens

Use these variables instead of hard-coding colours:

| Token | Value | Use |
|---|---|---|
| `--red` | `#c8102e` | Brand red: buttons, accents, focus rings |
| `--navy` | `#172033` | Headings, dark sections |
| `--ink` | `#1f2937` | Body text |
| `--muted` | `#687182` | Secondary text |
| `--cream` | `#faf8f5` | Light section backgrounds |
| `--line` | `#e6e7eb` | Borders |
| `--shadow` | &mdash; | Standard card shadow |
| `--radius` | `18px` | Standard corner radius |

Fonts: **DM Sans** (`--font-dm-sans`) and **Manrope** (`--font-manrope`), loaded through `next/font` in `app/layout.tsx`.

### Breakpoints

| Range | Target |
|---|---|
| `<= 1240px` | Small laptops |
| `761px - 1024px` | Tablets |
| `<= 760px` | Phones |
| `<= 380px` | Small phones |

### Rules for changing CSS

1. **Do not change the colour theme or visual identity** without approval from the project owner.
2. **Add new styles at the end** of `globals.css`, in a block with a clear comment, for example `/* Footer: partners + contributors (start) */ ... (end)`. This keeps changes easy to find and review.
3. **Use a unique prefix for new class names** (e.g. `footer-partner`, not `partner-logo`). Generic names can clash with existing styles on other pages.
4. **Scope responsive changes in media queries** so desktop layouts are not affected.
5. **Respect reduced motion:** wrap any new animation or movement in `@media (prefers-reduced-motion: reduce)` overrides.

---

## SEO, performance and accessibility

### SEO

- **Every page exports metadata** using `buildPageMetadata({ title, description, path, keywords })` from `lib/seo.ts`. This sets the title, description, canonical URL, Open Graph and Twitter cards.
- **Structured data:** organisation JSON-LD is added in `app/layout.tsx`; use `getBreadcrumbJsonLd()` for page breadcrumbs.
- **Sitemap and robots:** `app/sitemap.ts` and `app/robots.ts`. **When you add a page, add it to `PUBLIC_ROUTES` in `sitemap.ts`.** The sitemap's "last modified" date is set automatically to the time of each build, so you do not need to update it by hand.
- **Renamed or removed pages must redirect** to their replacement in `next.config.ts` (see `/counselling`), so old links and search results keep working.

### Performance

- Use **`next/image`** for every image, with `width`/`height` (or `fill` + `sizes`). Only the main hero image should load eagerly.
- Prefer **server components**; add `"use client"` only when a component needs state or browser events.
- Keep partner logos and other small images in **WebP** and under ~10 KB.
- Remote images are allowed from `images.unsplash.com` only (`next.config.ts` &rarr; `images.remotePatterns`).

### Accessibility

- Every interactive element must work with the keyboard and show a visible focus style.
- Icon-only links need an `aria-label`; decorative icons get `aria-hidden="true"`.
- Images that show content (course, article and pathway cards) need a short `alt` text that describes them, e.g. `alt={title}`. Use `alt=""` only for purely decorative images.
- Use the `visually-hidden` class for text that should be read by screen readers but not shown (e.g. "Learn more **about Visa Assistance**").
- A "Skip to main content" link is built into the layout &mdash; keep the `<main id="main-content">` wrapper.

---

## Backend architecture

The API is an Express 5 app written in TypeScript (ES modules).

**Request flow:** `helmet` (security headers) &rarr; `cors` (only `CORS_ORIGIN` allowed) &rarr; JSON body parser (100 KB limit) &rarr; routes under `/api` &rarr; 404 handler &rarr; central error handler.

### Endpoints

| Method | Path | Response |
|---|---|---|
| `GET` | `/api/health` | `{ "status": "ok", "uptime": <seconds> }` |

There are no automated tests yet. `backend/tests/` is ready for them; add a `test` script to `package.json` when the first test is written.

### Conventions

- **Layers:** `routes/` maps URLs &rarr; `controllers/` handle the request and response &rarr; `services/` hold the business logic (no Express code in services).
- **Errors:** throw `new AppError(statusCode, message)` from `utils/app-error.ts`. The central error handler turns every error into the same shape: `{ "message": "..." }`. In development, unexpected errors also include `detail`.
- **Configuration:** read settings only through `config` from `config/env.ts`, never `process.env` directly. Missing or invalid settings stop the server at startup with a clear message.
- **Imports** use the `.js` extension (`./routes/index.js`) because the project compiles to native ES modules.

---

## Common tasks

### Add a new page

1. Create `frontend/app/<route>/page.tsx`.
2. Export metadata:
   ```tsx
   import type { Metadata } from "next";
   import { buildPageMetadata } from "@/lib/seo";

   export const metadata: Metadata = buildPageMetadata({
     title: "Page title",
     description: "One or two sentences that describe the page (about 150 characters).",
     path: "/route",
   });
   ```
3. Build the page from the shared components (`PageHero`, `SectionTitle`, `CtaBand`, ...).
4. Add the route to `PUBLIC_ROUTES` in `app/sitemap.ts`.
5. If it belongs in the menu, add it to `NAV_ITEMS` in `components/site-data.ts`.

### Edit navigation, services or articles

Edit the arrays in `components/site-data.ts`. The pages update automatically.

### Add or change a partner or contributor (footer)

Edit the lists at the top of `components/footer.tsx`:

```tsx
const PARTNERS: Partner[] = [
  { name: "Partner name", logo: "/partners/partner-file.webp", href: "https://partner-site.com" },
];

const CONTRIBUTORS: Contributor[] = [
  { name: "Full Name", href: "https://www.linkedin.com/in/profile/" },
];
```

- Put the logo in `frontend/public/partners/` (square, white background, WebP, under 10 KB).
- Leave `href` empty (`""`) to show a logo or name without a link.
- Contributor initials are generated automatically from the name.

### Change the office map location

In `app/contact/page.tsx`, update `MAP_QUERY`. For an exact pin, open the office on Google Maps &rarr; **Share** &rarr; **Embed a map** and use that address.

### Add an API endpoint

1. Create `backend/src/routes/<name>.routes.ts` with an Express `Router`.
2. Mount it in `backend/src/routes/index.ts`: `apiRouter.use("/<name>", <name>Router);`
3. Put logic in `services/`, request handling in `controllers/`, and throw `AppError` for expected errors.
4. Run `bun run typecheck`.

---

## Quality checklist before you push

- [ ] `bun run lint` passes (frontend).
- [ ] `bun run build` succeeds (frontend) / `bun run typecheck` passes (backend).
- [ ] Checked the changed pages at **390px** (phone), **768px** (tablet) and **1280px** (desktop) &mdash; no sideways scrolling.
- [ ] Keyboard check: <kbd>Tab</kbd> reaches every link and button, focus is visible.
- [ ] No colour or design changes that were not approved.
- [ ] New pages are in the sitemap; removed pages have a redirect.
- [ ] No `.env` files, secrets or large unused files are committed.

### Measuring performance correctly

Lighthouse results on a laptop vary a lot. For a fair result:

1. Test the **production build**: `bun run build`, then `bun run start` (never `bun run dev`).
2. Open a **Guest window** with no extensions:
   ```powershell
   Start-Process chrome -ArgumentList "--guest", "http://localhost:3000"
   ```
3. DevTools &rarr; Lighthouse &rarr; **Mobile**. Run **3 times** and use the middle score.
4. After deployment, use <https://pagespeed.web.dev> &mdash; this is the score Google uses.

---

## Git workflow

- `main` is the live branch. Keep it working at all times.
- **Always pull before you push:**
  ```bash
  git pull --rebase --autostash origin main
  git push origin main
  ```
  If Git reports a `CONFLICT`, stop and resolve it (or ask a teammate) &mdash; never force-push to `main`.
- Commit only the files you meant to change (`git add <file> ...`), and check with `git status` first.
- Write clear commit messages in the imperative mood:
  `Footer: link partner logos`, `Contact: add office map`, `Fix search icon alignment on Schools`.

---

## Deployment

### Frontend

The frontend runs on any host that supports Next.js (for example Vercel or a Node.js server).

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. Build and start:
   ```bash
   bun install
   bun run build
   bun run start
   ```
3. After the first deploy:
   - Submit `https://<domain>/sitemap.xml` in **Google Search Console**.
   - Check the site with **PageSpeed Insights**.
   - Create or update the **Google Business Profile** with the same name, address and phone number as the website.

### Backend

1. Set `NODE_ENV=production`, `PORT` and `CORS_ORIGIN` (the live frontend URL).
2. `bun install`, `bun run build`, then `bun run start`.
3. Use `/api/health` for uptime monitoring.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `EADDRINUSE: port 3000` | Another server is still running. PowerShell: `Get-NetTCPConnection -LocalPort 3000 -State Listen \| ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }` |
| Build fails with errors about pages that no longer exist | The build cache is stale. Delete it and build again: `Remove-Item -Recurse -Force .next` (PowerShell) or `rm -rf .next` |
| `git push` rejected ("fetch first") | Someone pushed before you. Run `git pull --rebase --autostash origin main`, then push again. |
| `git add` fails with "pathspec did not match" | One of the file names is wrong or the file was deleted. Git adds nothing in that case &mdash; fix the name and run it again. |
| Backend stops with `Missing environment variable: CORS_ORIGIN` | Create `backend/.env` from `.env.example`. |
| Low Lighthouse score locally | Make sure you are testing the production build in a Guest window (see [Measuring performance correctly](#measuring-performance-correctly)). |

---

## Roadmap

Planned before or shortly after launch:

- [ ] Connect the enquiry/booking form to the backend (store enquiries and send an email notification).
- [ ] Add the database layer (PostgreSQL) to the backend.
- [ ] Replace placeholder content: statistics, testimonials, team, partner schools and stock photos.
- [ ] Confirm the exact office pin on the contact map.
- [ ] Add a Privacy Policy page (required once the form collects personal data).
- [ ] Set `NEXT_PUBLIC_SITE_URL`, deploy, and set up Google Search Console and Google Business Profile.

---

## Contributors and partners

**Contributors**

- **Aditya Karki** &mdash; [LinkedIn](https://www.linkedin.com/in/aditya-karki-749444290/)
- **Sujal Tiwari** &mdash; [LinkedIn](https://www.linkedin.com/in/sujal-tiwari-b72945381/)

**In partnership with**

- [Pocomat Devineers](https://pocomat.com/pocomatdevineers-home)
- [Pocomat](https://pocomat.com/computeracademy-home)

---

&copy; 2026 Tokyo Isesaki International Education Foundation Pvt. Ltd. All rights reserved. This is a private project; the code and content may not be copied or reused without permission.