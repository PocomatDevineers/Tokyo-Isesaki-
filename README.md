# Tokyo Isesaki

Official website of **Tokyo Isesaki International Education Foundation Pvt. Ltd.** (MOEST 2072/73, Reg. No. 899), a Japan study & work counselling centre and Japanese language school in New Road, Pokhara, Nepal. A Next.js 16 App Router + React 19 + TypeScript frontend with server-first rendering, per-page SEO metadata and structured data, a responsive hand-written design system, and an Express 5 + TypeScript API scaffold prepared for form handling and data.

---

## Key Capabilities

- **Server-First Frontend (`frontend/app`)**: Next.js 16 App Router with `cacheComponents` and partial prefetching. Eight public routes (`/`, `/about`, `/services`, `/study-in-japan`, `/courses`, `/success-stories`, `/blog`, `/contact`) plus a custom `not-found.tsx`. Only three components ship client JavaScript (`header`, `enquiry-form`, `blog-explorer`); everything else renders on the server.
- **SEO Layer (`frontend/lib/seo.ts`)**: `buildPageMetadata()` for per-page title, description, canonical URL, Open Graph and Twitter cards; `getOrganizationJsonLd()` (injected in `app/layout.tsx`) and `getBreadcrumbJsonLd()` structured data; generated `sitemap.xml` (`app/sitemap.ts`) and `robots.txt` (`app/robots.ts`); single `SITE_URL` source driven by `NEXT_PUBLIC_SITE_URL`; permanent `/counselling` -> `/contact` redirect in `next.config.ts`.
- **Content as Data (`frontend/components/site-data.ts`)**: Navigation (`NAV_ITEMS`), services, study pathways, articles, destinations and image sources defined once and rendered by the pages. Footer partners and contributors are configured as typed arrays (`PARTNERS`, `CONTRIBUTORS`) in `components/footer.tsx`, with optional links and auto-generated initials.
- **Design System (`frontend/app/globals.css`)**: Single stylesheet with design tokens as CSS custom properties (`--red`, `--navy`, `--ink`, `--muted`, `--cream`, `--line`, `--shadow`, `--radius`), DM Sans and Manrope via `next/font`, and responsive layers at `<=1240px`, `761-1024px`, `<=760px` and `<=380px`. Shared building blocks in `components/ui.tsx`: `ButtonLink`, `SectionTitle`, `PageHero`, `CtaBand`, `ArticleCard`.
- **Contact & Booking (`frontend/app/contact`)**: One merged enquiry and booking form at `/contact#book` (every "Book counselling" button links here ) with optional preferred date and time, built from the `EnquiryForm` component (fields defined once in `lib/enquiry-fields.ts` and shared with the server validation), that emails each request to the office through a Server Action and Resend, plus a lazily loaded Google Maps embed of the office (`MAP_QUERY`).
- **Accessibility**: Skip-to-content link, visible `:focus-visible` states, keyboard-closable mobile menu (<kbd>Esc</kbd> returns focus to the toggle), `visually-hidden` labels for repeated links, `aria-label`s on icon-only and external links, and `prefers-reduced-motion` overrides for all motion.
- **Performance**: `next/image` everywhere (only above-the-fold hero images load eagerly, everything else lazy-loads), AVIF/WebP output, `optimizePackageImports` for `lucide-react`, WebP partner logos under 5 KB, and no client JavaScript in the footer or page sections.
- **API Scaffold (`backend/src`)**:
  - Express 5 app factory (`app.ts`) separated from the server (`server.ts`) for testability, with graceful `SIGINT`/`SIGTERM` shutdown and a 10-second forced-exit fallback.
  - `helmet` security headers, `cors` restricted to `CORS_ORIGIN`, and a 100 KB JSON body limit.
  - Fail-fast environment validation (`config/env.ts`): the server refuses to start without `CORS_ORIGIN` or with an invalid `PORT`.
  - Central error handler with a uniform `{ "message": string }` response shape, `AppError(statusCode, message)` for expected errors, and error details hidden when `NODE_ENV=production`.
  - `GET /api/health` liveness endpoint.

---

## Local Development Quickstart

> **Requirements**: [Bun](https://bun.sh) 1.4+, [Node.js](https://nodejs.org) 22.9+ and Git. All commands work in Windows PowerShell; run the frontend and backend in separate terminals.

```powershell
# 1. Clone the repository
git clone https://github.com/PocomatDevineers/Tokyo-Isesaki-.git
cd Tokyo-Isesaki-

# 2. Install and start the frontend (http://localhost:3000)
cd frontend
bun install
bun run dev

# 3. (Optional) In a second terminal, from the repository root, start the API (http://localhost:4000)
cd backend
Copy-Item .env.example .env
bun install
bun run dev

# 4. (Optional) Confirm the API is up
Invoke-RestMethod http://localhost:4000/api/health
```

`bun run dev` is for development only. To test the real site (and before measuring performance), use the production build:

```powershell
cd frontend
bun run build
bun run start
```

---

## Environment Variables

Real `.env` files are git-ignored. Only `backend/.env.example` and `frontend/.env.example` are committed. Copy `frontend/.env.example` to `frontend/.env.local` and fill in the values.

| Variable | Where | Required | Default | Purpose |
|---|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `frontend/.env.local` | Production | `https://tokyoisesaki.edu.np` | Live domain used for canonical URLs, sitemap, robots.txt, Open Graph and JSON-LD |
| `EMAILJS_SERVICE_ID` | `frontend/.env.local` | **Yes**, for the form to send | none | [EmailJS](https://www.emailjs.com) email service ID (`service_...`) used by the enquiry form's Server Action |
| `EMAILJS_TEMPLATE_ID` | `frontend/.env.local` | **Yes**, for the form to send | none | EmailJS template ID (`template_...`). The template sets the recipient (`tokyoisesaki88@gmail.com`) and uses `{{subject}}`, `{{{html}}}`, `{{reply_to}}` and `{{from_name}}` |
| `EMAILJS_PUBLIC_KEY` | `frontend/.env.local` | **Yes**, for the form to send | none | EmailJS public key (Account > General) |
| `EMAILJS_PRIVATE_KEY` | `frontend/.env.local` | **Yes**, for the form to send | none | Secret EmailJS private key (Account > Security). All four are server only: never prefix them with `NEXT_PUBLIC_` |
| `NODE_ENV` | `backend/.env` | No | `development` | `production` hides error details from API responses |
| `PORT` | `backend/.env` | No | `4000` | API port |
| `CORS_ORIGIN` | `backend/.env` | **Yes** | none | Frontend origin allowed to call the API, e.g. `http://localhost:3000` |
| `DATABASE_URL` | `backend/.env` | Not yet | none | Reserved for the PostgreSQL layer |

---

## Customizing & Extending

**Add a page**: create `frontend/app/<route>/page.tsx`, export metadata, and register the route:

```tsx
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Page title",
  description: "About 150 characters describing the page.",
  path: "/route",
});
```

Then add the route to `PUBLIC_ROUTES` in `app/sitemap.ts`, and to `NAV_ITEMS` in `components/site-data.ts` if it belongs in the menu. Renamed or removed pages must get a permanent redirect in `next.config.ts`.

**Edit content**: navigation, services, pathways and articles live in `components/site-data.ts`.

**Add a partner or contributor**: add an entry to `PARTNERS` or `CONTRIBUTORS` in `components/footer.tsx`. Partner logos go in `frontend/public/partners/` (square, white background, WebP, under 10 KB). An empty `href` renders the item without a link.

**Change the map pin**: update `MAP_QUERY` in `app/contact/page.tsx` (Google Maps -> Share -> Embed a map gives the exact location).

**Add an API endpoint**: create `backend/src/routes/<name>.routes.ts`, mount it in `routes/index.ts` with `apiRouter.use("/<name>", <name>Router)`, keep business logic in `services/` and request handling in `controllers/`, and throw `AppError` for expected errors. Imports use the `.js` extension (native ES modules).

**Styling rules**:

1. Do not change the colour theme or visual identity without approval from the project owner.
2. Use the design tokens instead of hard-coded colours.
3. Append new styles at the end of `globals.css` inside a commented block, e.g. `/* Footer: ... (start) */` ... `(end)`.
4. Give new classes a feature prefix (`footer-partner`, not `partner-logo`) to avoid clashing with existing styles.
5. Scope responsive changes in media queries and add `prefers-reduced-motion` overrides for any motion.

> Next.js 16 introduces breaking changes compared with older tutorials. When in doubt, read the version-matched docs in `frontend/node_modules/next/dist/docs/`.

---

## Testing & Verification

There is no automated test suite yet. Before every push:

```powershell
# Frontend: lint, then production build (also type-checks)
cd frontend
bun run lint
bun run build

# Backend: type-check
cd ../backend
bun run typecheck
```

Manual checks:

- Changed pages at **390px**, **768px** and **1280px**: no horizontal scrolling, nothing overlapping.
- Keyboard only: <kbd>Tab</kbd> reaches every link and control with a visible focus ring.
- New pages appear in `/sitemap.xml`; removed pages redirect.

Measuring performance (local Lighthouse scores vary widely between runs and machines):

```powershell
# With `bun run start` running, open a clean Guest window (no extensions, no stored data)
Start-Process chrome -ArgumentList "--guest", "http://localhost:3000"
```

Run Lighthouse in **Mobile** mode three times and take the middle score. After deployment, [PageSpeed Insights](https://pagespeed.web.dev) is the reference result.

---

## Git Workflow

```powershell
git status                                   # confirm exactly what changed
git add <files>                              # stage only intended files
git commit -m "Footer: link partner logos"   # imperative, scoped message
git pull --rebase --autostash origin main    # always integrate teammates' work first
git push origin main
```

`main` is the live branch. Never force-push to it. On a `CONFLICT`, stop and resolve it before continuing.

---

## Deployment

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain on the host.
2. Frontend: `bun install`, `bun run build`, `bun run start` (any host that runs Next.js, e.g. Vercel or a Node.js server).
3. Backend: set `NODE_ENV=production`, `PORT` and `CORS_ORIGIN` (live frontend URL), then `bun install`, `bun run build`, `bun run start`. Use `/api/health` for uptime monitoring.
4. After launch: submit `/sitemap.xml` in Google Search Console, check PageSpeed Insights, and keep the Google Business Profile's name, address and phone identical to the website.

---

## Verification Status

- **Verified**: every public route at 14 viewport widths (320px-1920px) with no horizontal overflow; production Lighthouse on the home page: **Accessibility 100, Best Practices 100, SEO 100**; footer links and keyboard focus states; `/counselling` redirect.
- **Varies by machine**: local Lighthouse **Performance** measured between 77 and 89 on a laptop. Needs confirmation with PageSpeed Insights after deployment.
- **Not verified**: a real production deployment.

---

## Known Limitations

- **Form email is sent through EmailJS**: every submission of `EnquiryForm` goes to the `sendEnquiry` Server Action (`frontend/app/actions/send-enquiry.ts`), which validates it on the server and sends it server-side through the EmailJS REST API; the EmailJS template delivers it to `tokyoisesaki88@gmail.com` with the visitor's address as Reply-To. If any `EMAILJS_*` variable is missing or EmailJS does not accept the email, the form shows the office phone numbers and email instead of the success message. "Allow EmailJS API for non-browser applications" must be enabled in EmailJS (Account > Security). No confirmation email is sent to students.
- **Simple spam protection**: a honeypot field, a 3-second minimum fill time and an in-memory limit of 5 requests per IP address per 10 minutes. The limit resets when the server restarts and is not shared between several server instances.
- **Backend is a scaffold**: only `GET /api/health` exists. There is no database or authentication. (Form email is sent by the Next.js frontend server, not this API.)
- **Placeholder content**: statistics, testimonials, team and stock photos from `images.unsplash.com` must be replaced with real content.
- **Approximate map pin**: the contact map uses an address query, not a confirmed pin.
- **No Privacy Policy page**: required once the form collects personal data.
- **No automated tests or CI**: quality checks are manual (see [Testing & Verification](#testing--verification)).
- **Default site URL**: without `NEXT_PUBLIC_SITE_URL`, canonical URLs and the sitemap point to `https://tokyoisesaki.edu.np`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `EADDRINUSE` on port 3000 | `Get-NetTCPConnection -LocalPort 3000 -State Listen \| ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }` |
| Build errors about deleted pages | Stale cache: `Remove-Item -Recurse -Force .next`, then build again |
| `git push` rejected ("fetch first") | `git pull --rebase --autostash origin main`, then push |
| `git add` reports "pathspec did not match" | A path is wrong or the file was deleted; Git stages nothing. Fix the path and retry |
| API exits with `Missing environment variable: CORS_ORIGIN` | Create `backend/.env` from `.env.example` |

---

## Project Map

| Path | Purpose |
|---|---|
| `frontend/app/layout.tsx` | Root layout: fonts, global metadata, organisation JSON-LD, header, footer |
| `frontend/app/<route>/page.tsx` | One folder per public page |
| `frontend/app/globals.css` | All styles and design tokens |
| `frontend/components/` | Header, footer, logo, shared UI, form, schools and blog explorers, site data |
| `frontend/lib/seo.ts` | Site URL, metadata builder, structured data |
| `frontend/public/` | Logos, icons, web manifest, partner logos |
| `frontend/next.config.ts` | Images, redirects, caching and build configuration |
| `backend/src/app.ts` | Express app factory (middleware order, routes) |
| `backend/src/server.ts` | Server start-up and graceful shutdown |
| `backend/src/config/env.ts` | Validated environment configuration |
| `backend/src/routes/` | API routes (`index.ts` mounts all) |
| `backend/src/middleware/` | 404 and central error handling |

---

## Contributors & Partners

### Contributors

| Name | Profile |
|---|---|
| Aditya Karki | [LinkedIn](https://www.linkedin.com/in/aditya-karki-749444290/) |
| Sujal Tiwari | [LinkedIn](https://www.linkedin.com/in/sujal-tiwari-b72945381/) |
| Sachin Gurung | [LinkedIn](https://www.linkedin.com/in/sachin-gurung-90b45a359/) |
| Anita Poudel | [LinkedIn](https://www.linkedin.com/in/anita-paudel-55300236b/) |

### In Partnership With

| Partner | Website |
|---|---|
| Pocomat Devineers | [pocomat.com/pocomatdevineers-home](https://pocomat.com/pocomatdevineers-home) |
| Pocomat | [pocomat.com/computeracademy-home](https://pocomat.com/computeracademy-home) |

The website footer reads from `CONTRIBUTORS` and `PARTNERS` in `frontend/components/footer.tsx`. When you add a person or a link there, update these tables too.

---

## License

Proprietary. &copy; 2026 Tokyo Isesaki International Education Foundation Pvt. Ltd. All rights reserved. The code and content may not be copied, distributed or reused without written permission.

Thankyou
