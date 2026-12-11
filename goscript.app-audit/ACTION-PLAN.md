# GoScript — Action Plan

Ordered by impact per unit of effort. Each item names the check that proves it worked.

## Quick wins (this week)

| # | Fix | Surface | Effort | Verify |
|---|---|---|---|---|
| 1 | Serve `/pricing` to signed-out visitors (gate checkout only) | `src/app/pricing/page.tsx` | S | `curl -I https://www.goscript.app/pricing` returns 200, not 307 |
| 2 | Return real 404s instead of 307 to `/login` | `src/app/not-found.tsx` + middleware | S | `curl -I .../nope` returns 404 |
| 3 | `noindex` on `/login` and `/signup` | route `metadata` | S | `<meta name="robots" content="noindex">` in HTML |
| 4 | Homepage title with a value proposition | `src/app/layout.tsx` / `page.tsx` metadata | S | title 50–65 chars, contains "YouTube script" |
| 5 | Add `og:image` (1200×630) | `metadata.openGraph.images` | S | `og:image` present in HTML |
| 6 | Dedupe `sitemap.xml` | sitemap route | S | unique `<loc>` count == total `<loc>` count |
| 7 | Per-route titles/descriptions for the 8 duplicate-metadata URLs | route `metadata` exports | S | no two URLs share a title |

## Strategic (this month)

| # | Fix | Surface | Effort | Unblocks | Verify |
|---|---|---|---|---|---|
| 8 | Canonicalise the 1,881 duplicate slug families: keep one, 301 the rest | blog content + redirect map | L | 9, 10 | sampled pairs return 301 to one canonical |
| 9 | Stop generating year-suffixed duplicate slugs | blog generator | M | 8 | new posts produce one URL per topic |
| 10 | Paginated `/blog/page/N` with crawlable links | `src/app/blog` | M | crawl depth for 9,850 posts | every post reachable ≤3 clicks from `/blog` |
| 11 | `noindex, follow` the thin tag tail; keep tags with ≥3 posts | tag route | M | crawl budget | tag sitemap shrinks to high-value tags |
| 12 | `SoftwareApplication` + `Offer` JSON-LD on `/` and `/pricing` | layout + pricing page | M | rich results | 0 → 1+ JSON-LD blocks on both |
| 13 | Real per-URL `lastmod` in the sitemap | sitemap route | S | recrawl priority | `lastmod` values differ across posts |
| 14 | Cache headers on `/_next/image` | `next.config` | S | LCP repeat visits | `cache-control` no longer `max-age=0` |
| 15 | Right-size hero `sizes` (drop `w=3840`) | hero component | S | LCP | mobile requests ≤1080 px variant |
| 16 | Expand `llms.txt`, add `ai.txt` | `public/` | S | AI citation | both return 200 with content |

## 30-day recheck

Re-run `crawl_site.py` and compare: `/pricing` status, 404 status, duplicate `<loc>` count, duplicate slug families, blog-index link count, JSON-LD block count on `/`.

## Leading indicators (no re-audit needed)

- Search Console → Pages: "Page with redirect" and "Duplicate, Google chose different canonical" counts falling.
- Search Console → Crawl stats: crawl requests to `/login` falling.
- Search Console → Enhancements: `SoftwareApplication` / `Offer` detected.
