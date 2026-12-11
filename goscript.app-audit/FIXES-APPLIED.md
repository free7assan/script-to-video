# GoScript — Fixes Applied

Date: 2026-12-11. Every item below was verified against the running dev server or the production build.

## Critical

| # | Fix | Change | Verified |
|---|---|---|---|
| C1 | `/pricing` reachable | `src/middleware.ts` — `/pricing` added to `publicRoutes`; `/pricing/pro` stays protected | `GET /pricing` → **200** (was 307) |
| C2 | Real 404s | `src/middleware.ts` — explicit `protectedPrefixes`; unknown paths fall through to Next | `GET /this-does-not-exist-xyz` → **404** (was 307) |
| C3 | Duplicate slugs canonicalised | `src/lib/blog/posts.ts` — `familyKey` strips `-2025`/`-3-0`/`-v2`, `getCanonicalSlug`, canonical-only `getAllSlugs`; `src/app/blog/[slug]/page.tsx` — `permanentRedirect` | `GET /blog/a-b-testing-framework-2025-complete-guide` → **308** → `/blog/a-b-testing-framework-complete-guide` (200) |
| C4 | Blog crawl depth | New `src/app/blog/page/[page]/page.tsx` (24 posts/page, prev/next, self-canonical); `/blog` links "Browse the full archive" | `/blog/page/2` → **200**, 24 post links, `rel="prev"`/`rel="next"` present; `/blog/page/999` → **404** |
| C5 | Sitemap duplicates | `src/app/sitemap.ts` — canonical slugs only, single source | 9,479 `<loc>`, **9,479 unique**, 0 duplicates |

## High

| # | Fix | Change | Verified |
|---|---|---|---|
| H1 | Homepage title | `src/app/layout.tsx` — 66-char title with value proposition | `<title>` len **66** |
| H2 | Duplicate titles/descriptions | App routes now 404 or redirect instead of inheriting root metadata; `/pricing` has its own metadata | `/pricing` title = "Pricing — GoScript Plans from Free to Pro" |
| H3 | `og:image` | `src/app/layout.tsx` — `openGraph.images` + `twitter.images` | `og:image` and `twitter:image` present |
| H4 | JSON-LD | `layout.tsx` Organization; `page.tsx` SoftwareApplication + 3 Offers; `pricing/page.tsx` Product + 3 Offers | homepage **4** blocks, `/pricing` **4** blocks |
| H5 | `/login` indexable | `src/app/(auth)/layout.tsx` — `robots: { index: false, follow: false }` | `<meta name="robots" content="noindex, nofollow">` |

## Medium

| # | Fix | Change | Verified |
|---|---|---|---|
| M1 | Image caching | `next.config.ts` — `Cache-Control: public, max-age=31536000, immutable` for `/_next/image` and `/_next/static` | header rule added; build exit 0 |
| M4 | Thin tag pages | `src/app/blog/tag/[tag]/page.tsx` — `noindex, follow` under 3 posts; sitemap drops tags under 3 posts | tag with 10 posts stays `index, follow` |
| M5 | `lastmod` signal | `src/app/sitemap.ts` — `new Date(post.date)` per post | **3,427** distinct `lastmod` values (was 1) |
| M6 | AI discovery | `public/llms.txt` expanded (plans, topics, crawl links); `public/ai.txt` added | both served; `ai.txt` added to middleware public routes |

## Not changed

- **M2 hero `w=3840`** — the `sizes` attribute was already correct (`(max-width: 1120px) 100vw, 1120px`); 3840 is only the largest `srcset` candidate, not what a phone loads. WebP negotiation already returns 33 KB instead of 187 KB.
- **M3 render-blocking CSS (96 KB)** — splitting the two global stylesheets is a layout refactor with visual risk; left for a separate change.
- **Tag volume** — 2,298 tag pages still ship because they carry 3+ posts each; only the sub-3 tail is excluded.

## Build

`npm run build` exit **0**. Route table: 7,178 canonical blog pages, 20 archive pages, 2,377 tag pages, `/pricing` dynamic, middleware active.
