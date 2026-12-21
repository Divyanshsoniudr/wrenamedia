# Wrena Media website

Marketing site for Wrena Media: 11 pages, built from the design canvas
"Wrena Media website" (desktop and mobile frames for every page).

## Stack

| Part | Choice | Notes |
|---|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript | Every page is prerendered as static HTML. Only the form endpoint runs on the server. |
| Styling | Plain CSS with custom properties | `app/globals.css` holds the tokens (`--ink`, `--hot`, `--yellow`, `--green`, `--white`, `--line`, `--soft`) and shared parts. Each page has its own `styles.css`, scoped to that page with `:where(.pg-<page>)`, so styles never leak between pages. |
| Fonts | Bricolage Grotesque and Figtree, self-hosted via Fontsource | No call to Google Fonts. |
| Icons | Phosphor (MIT), inlined as SVG | |
| Images | `next/image` with static imports | Served as AVIF or WebP at the right size. Photos are from Unsplash (free licence), in black and white. |
| Work page | Markdown files in `content/work/` | Read at build time by `lib/work.ts`. |
| Forms | `app/api/lead/route.ts`, emailing through Zoho ZeptoMail's API | Sender is set as reply-to. Spam is blocked by a hidden field, and Cloudflare Turnstile is checked when its secret is set. |
| SEO | Metadata per page, `app/sitemap.ts`, `app/robots.ts` | Thank-you pages are not indexed. |
| Hosting | Vercel | Image optimisation and the form endpoint work with no extra setup. |

## Run it

Needs Node 20 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build
npm start          # serve the production build
```

## Project layout

```
app/
  layout.tsx              fonts, global styles, nav, footer
  globals.css             tokens and shared styles
  page.tsx, styles.css    Home
  <page>/page.tsx         each page, with its own styles.css next to it
  work/saltwave-skincare  the case study
  api/lead/route.ts       form endpoint
  sitemap.ts, robots.ts
components/               SiteNav (client), SiteFooter, Closing band, Shot (Work page samples)
content/work/*.md         Work page projects
lib/work.ts               reads the Work projects
assets/photos/            photos, optimised by next/image
public/                   favicon
```

## Forms setup

Forms are emailed to you through **Web3Forms** (free: 250 submissions a month).

1. The access key lives in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_KEY`. Submissions go to the email the key was created with.
2. On Vercel, add the same variable under Project Settings > Environment Variables, then redeploy.
3. Manage the key and see past submissions at app.web3forms.com.

The key is not a secret; Web3Forms designs it to sit in the page.

Alternative: remove `NEXT_PUBLIC_WEB3FORMS_KEY` and fill in the ZeptoMail values in `.env.example`; the forms then post to `/api/lead` instead.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. It detects Next.js; keep the defaults.
3. Add the environment variables above, including `SITE_URL` set to your domain.

## Add a Work project

Create `content/work/store-name.md`:

```
---
order: 4
tag: "Checkout"
kind: "checkout"        # product, checkout or theme
store: "Store name"
figure: "+10%"
metric: "Checkout completion"
summary: "What changed, in one sentence."
caseStudy: "/work/store-name"   # optional
---
```

## Before launch

Demo content to replace: store names (Saltwave Skincare, Indigo Loom,
Northpeak Gear), all result figures, the phone-demo product, and the
legal clauses, which need a lawyer's review. Real client quotes or ratings
go in the first screen next to the results.
