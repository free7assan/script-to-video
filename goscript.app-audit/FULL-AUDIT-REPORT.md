# GoScript — SEO Audit

**Target:** https://www.goscript.app/ (canonical host; `goscript.app` 308s to `www`)
**Date:** 2026-12-11
**Business type:** SaaS (YouTube script generation)
**Method:** claude-seo v2.7.1 — `crawl_site.py` (60 pages, depth 3), sitemap parse, live header/meta/asset probes, PageSpeed API unavailable (429 shared quota) so performance measured directly.
**Raw corpus:** `goscript.app-audit/raw/crawl-summary.json`

---

## Scorecard

| Area | State | Verdict |
|---|---|---|
| Crawlability | robots.txt ok, sitemap ok, 0 broken internal links | Good |
| Indexability | `/pricing` + every 404 redirect to `/login` | **Critical** |
| Duplicate content | 2,700 near-duplicate post URLs, 784 duplicate sitemap entries | **Critical** |
| Internal linking | blog index links 28 of 9,878 posts | **Critical** |
| Titles / descriptions | homepage title 8 chars, 8 URLs share one title+description | High |
| Structured data | 0 JSON-LD on homepage and `/pricing`; Article+Breadcrumb on posts | High |
| Social / OG | no `og:image` anywhere on homepage | High |
| Performance | TTFB 0.23–0.32 s, 96 KB render-blocking CSS, 187 KB PNG hero | Medium |
| AI / GEO | `llms.txt` present (572 B), no `ai.txt`, no AI directives in HTML | Medium |
| Tag pages | 2,376 indexable tag pages, ~503 words each | Medium |

---

## Critical

### C1. `/pricing` is unreachable to crawlers — 307 to `/login`
```
GET /pricing  ->  307  location: /login?redirect=%2Fpricing  ->  200
```
`/pricing` is listed in `sitemap.xml` at `priority 0.7`. Googlebot follows the 307, lands on `/login`, and indexes that instead. The pricing page — the conversion page for a paid SaaS — has zero crawlable content (2 words after redirect). Every internal link to `/pricing` passes equity into a login wall.

**Fix:** allow unauthenticated GET on `/pricing`; gate only the checkout action. If the page must stay gated, remove it from the sitemap and stop linking it.

### C2. Every unknown URL 307s to `/login` instead of returning 404
```
GET /this-does-not-exist-xyz  ->  307  location: /login?redirect=%2Fthis-does-not-exist-xyz
```
With 12,259 sitemap URLs, any stale or mistyped URL becomes an infinite soft-404 that burns crawl budget and can index login as the answer for arbitrary queries.

**Fix:** return a real 404 status with a not-found page; only redirect for known app routes.

### C3. 2,700 near-duplicate blog URLs, all self-canonical and indexable
1,881 slug families have more than one variant. Example pair, both `200`, both `index, follow`, both in the sitemap, each canonical to itself:

| URL | Title | Words |
|---|---|---|
| `/blog/a-b-testing-framework-2025-complete-guide` | Complete Guide to A/B Testing Framework 2025… | 764 |
| `/blog/a-b-testing-framework-complete-guide` | Complete Guide to A/B Testing Framework… | 885 |

Patterns: `-2025` / `-2026` suffixes, `-3-0`, `-v2`, numeric variants. At 9,878 posts this reads as scaled near-duplicate content.

**Fix:** pick one canonical per family (keep the higher-traffic variant), 301 the rest, and stop emitting year-suffixed duplicates from the generator.

### C4. Blog index links 28 of 9,878 posts
`/blog` contains 28 unique `/blog/...` hrefs and no pagination links. The remaining ~9,850 posts are reachable only through tag pages and the sitemap, so crawl depth and internal PageRank are effectively zero for most of the library.

**Fix:** add paginated `/blog/page/N` (crawlable `<a href>`, not JS-only) or a dated archive; link tags from the index.

### C5. 784 duplicate `<loc>` entries in `sitemap.xml`
13,067 `<loc>` lines, 12,259 unique. Duplicate entries dilute sitemap trust and waste crawl allocation.

**Fix:** dedupe at generation time and assert uniqueness in a test.

---

## High

### H1. Homepage title is 8 characters
`<title>GoScript</title>` — no value proposition, no keyword. Blog and post titles are fine (15–71 chars).
**Fix:** e.g. `GoScript — YouTube Script Generator Built on Proven Video Patterns` (~65 chars).

### H2. Eight URLs share one title and one description
`/`, `/blueprints`, `/channels/new`, `/login`, `/pricing`, `/scripts/new`, `/signup?plan=free`, `/video/analyze` all serve title `GoScript` and the same 114-char description. Caused by app routes inheriting root metadata while redirecting to login.
**Fix:** per-route `metadata` exports; `noindex` on `/login`, `/signup`, and app routes.

### H3. No `og:image` on the homepage
`twitter:card` is `summary_large_image` but no `og:image` or `twitter:image` is emitted, so shares render blank.
**Fix:** add a 1200×630 OG image via `metadata.openGraph.images`.

### H4. Zero JSON-LD on the homepage and `/pricing`
Posts carry `Article` + `BreadcrumbList` (22 pages), tag pages carry `CollectionPage` (29). The two commercial pages have none.
**Fix:** `SoftwareApplication` + `Offer` (Free/Starter $4.99/Pro $19.99) on `/`, `Product`/`Offer` on `/pricing`, `Organization` sitewide.

### H5. `/login` is `index, follow`
A login page in the index competes with the homepage for brand queries.
**Fix:** `robots: { index: false }` on `/login` and `/signup`.

---

## Medium

### M1. Optimized images are not cached
```
/_next/image?url=%2Fhero-script-generator.png&w=1920  ->  cache-control: public, max-age=0, must-revalidate
```
Every visit revalidates. WebP negotiation does work (33 KB vs 187 KB PNG), so the format is fine — the cache header is not.

### M2. Hero requests `w=3840`
The hero is requested at 3840 px wide; 187 KB as PNG, 33 KB as WebP. A `sizes` value matching the rendered slot would cut the mobile payload further.

### M3. 96 KB of render-blocking CSS + 39 KB inline script
Two stylesheets (79 KB + 16 KB) block first paint; 39 KB of inline script sits in the document head area.

### M4. 2,376 indexable tag pages at ~503 words
Tag pages are thin, near-identical in template, and all `index, follow`. They are also the main crawl path to posts.
**Fix:** keep tags that have ≥3 posts and real search demand; `noindex, follow` the long tail.

### M5. `lastmod` is identical on all 12,259 URLs
Every entry carries `2026-12-07T15:42:26.586Z`, so `lastmod` carries no signal.
**Fix:** emit the real per-post modification date.

### M6. No `ai.txt`; `llms.txt` is minimal
`llms.txt` returns 200 but is 572 bytes with three links and no post index. `ai.txt` 307s to login.
**Fix:** expand `llms.txt` with key pages and a post index; add `ai.txt` with explicit crawler policy.

---

## What is already correct

- `robots.txt` allows `/`, blocks `/api/`, `/admin/`, `/settings`, `/dashboard`, and declares the sitemap.
- `goscript.app` → `www.goscript.app` is a single 308 hop; no redirect chains anywhere in the crawl.
- TTFB 0.23–0.32 s across three samples; homepage HTML 66 KB.
- 0 broken internal links, 0 missing titles, 0 missing descriptions, 0 duplicate H1s across 60 crawled pages.
- Every `<img>` has an `alt`; 57 images go through `next/image`.
- Posts have `Article` + `BreadcrumbList`; canonicals are absolute and self-referential.
- `lang="en"`, single `<h1>` per page, `robots: index, follow` on public pages.

---

## Not verified

- Core Web Vitals field data (CrUX) and Lighthouse scores — PageSpeed API returned 429 (shared anonymous quota exhausted). Performance findings above are direct measurements, not lab scores.
- Whether Google has already indexed the duplicate post variants — needs Search Console.
- Backlink profile — not run (no Moz/Bing/DataForSEO credentials detected).
- Orphan status of the 9,850 unlinked posts is inferred from the 28-link blog index, not confirmed against crawl logs.
