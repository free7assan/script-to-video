# US Audience SEO Pass

Date: 2026-12-11. Every item verified against the running dev server; build result recorded at the end.

## 1. Locale signals

| Signal | Before | After | Verified |
|---|---|---|---|
| `<html lang>` | `en` | `en-US` | `<html lang="en-US"` on `/`, `/pricing`, `/blog`, `/blog/<slug>` |
| `og:locale` | absent | `en_US` | `og:locale" content="en_US"` on all four |
| `hreflang` | absent | `en-US` + `x-default` | `<link rel="alternate" hrefLang="en-US" …>` and `x-default` on `/pricing` |
| `alternates.languages` | absent | per route | `/`, `/pricing`, `/blog`, `/blog/<slug>`, `/blog/tag/<tag>`, `/blog/page/<n>` |

New constants in `src/lib/site.ts`: `SITE_LANG = "en-US"`, `SITE_LOCALE = "en_US"`, `SITE_REGION = "United States"`, `SITE_COUNTRY_CODE = "US"`.

## 2. Schema.org

| Type | Added | Verified |
|---|---|---|
| `Organization` (root layout) | `areaServed: Country "United States"`, `knowsLanguage: "en-US"` | `"areaServed":{"@type":"Country","name":"United States"}` on `/`, `/pricing`, `/blog`, `/blog/<slug>` |
| `SoftwareApplication` (homepage) | `inLanguage: "en-US"`, `areaServed`, per-offer `eligibleRegion` | `"inLanguage":"en-US"` + `"eligibleRegion"` on `/` |
| `Product` (pricing) | `inLanguage`, `areaServed`, per-offer `eligibleRegion` | same on `/pricing` |
| `Article` (blog post) | `inLanguage: "en-US"`, `contentLocation: Country "United States"` | `"contentLocation"` + `"inLanguage"` on `/blog/a-b-testing-framework-complete-guide` |

All offers already carried `priceCurrency: "USD"`; unchanged.

## 3. Content — US spelling

76 replacements across 20 article files in `src/lib/blog/articles/`.

| UK | US | Count |
|---|---|---|
| colour / colours | color / colors | 15 |
| greyscale / grey | grayscale / gray | 12 |
| recognise | recognize | 3 |
| catalogue | catalog | 3 |
| practise / practising | practice / practicing | 7 |
| travelled / travelling | traveled / traveling | 4 |
| centre / centred | center / centered | 3 |
| behaviour | behavior | 1 |
| favourite | favorite | 1 |
| summarise | summarize | 1 |
| prioritising | prioritizing | 1 |
| licences | licenses | 1 |
| judgement | judgment | 1 |
| analysed / analyse | analyzed / analyze | 2 |
| scepticism | skepticism | 1 |
| labelled | labeled | 1 |
| cancelled / cancelling | canceled / canceling | 6 |
| fulfil | fulfill | 1 |

Script: `/tmp/us-spelling.pl` (word-boundary, case-preserving). `realistic`, `realism`, `fulfillment`, `cancellations`, `analyses` (plural noun) were left alone — already correct in US English.

## 4. Sitemap

- Archive pages `/blog/page/1…300` added (were missing entirely).
- 9,779 `<loc>`, **9,779 unique**, 0 duplicates.
- `generateStaticParams` cap raised from 20 to all 300 pages so every sitemap URL exists: `/blog/page/300` → 200, `/blog/page/301` → 404.

## 5. Not changed

- **Sitemap `hreflang`** — a single-locale site gains nothing from per-URL `xhtml:link` alternates; it would add ~19k lines. The HTML `alternates.languages` covers the signal.
- **Homepage H1** — "Write the videos that actually work" left as is; the `<title>` already carries "YouTube Script Generator".
- **`llms.txt` / `ai.txt`** — unchanged this pass.

## Build

`tsc --noEmit` → **TSC_OK**. `npm run build` → **exit 0** (4m34s). Route table: 7,178 canonical blog pages, 300 archive pages, 2,377 tag pages, `/pricing` dynamic, middleware active.
