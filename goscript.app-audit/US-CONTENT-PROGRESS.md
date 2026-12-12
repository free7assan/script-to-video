# US Content Batch — Progress

Date: 2026-12-12.

## Delivered

| Batch | File | Articles | Cluster |
|---|---|---|---|
| 1081 | `src/lib/blog/articles/batch-1081-us-local-business.ts` | 19 | US local service businesses |
| 1082 | `src/lib/blog/articles/batch-1082-us-personal-finance.ts` | 20 | US personal finance, business, career |
| 1083 | `src/lib/blog/articles/batch-1083-us-holidays.ts` | 21 | US holidays, shopping events, tax season |
| 1084 | `src/lib/blog/articles/batch-1084-us-youtube-monetization.ts` | 21 | YouTube monetization rules for US creators |
| 1085 | `src/lib/blog/articles/batch-1085-goscript-product.ts` | 20 | GoScript product: what it does, plans, features |
| 1086 | `src/lib/blog/articles/batch-1086-goscript-workflow.ts` | 20 | GoScript workflow: generation, hooks, retention, batching |
| 1087 | `src/lib/blog/articles/batch-1087-goscript-niches.ts` | 20 | GoScript for 20 creator niches |
| 1088 | `src/lib/blog/articles/batch-1088-us-creator-problems.ts` | 20 | US creator problems and how GoScript solves them |
| 1089 | `src/lib/blog/articles/batch-1089-us-creator-solutions.ts` | 20 | US creator problems: production, growth, sustainability |

**181 new articles**, all unique slugs (checked against the 9,884 existing), all US-spelled, each 900–1,400 words with a distinct angle.

Verified:
- `tsc --noEmit` → 0 errors
- 8 sampled pages → **200** (`/blog/hvac-youtube-ads-script`, `/blog/roofing-company-video-marketing`, `/blog/pool-service-video-marketing`, `/blog/401k-explained-video-script`, `/blog/credit-score-explained-video-script`, `/blog/thanksgiving-video-ideas-creators`, `/blog/tax-season-content-us`, `/blog/black-friday-video-marketing-small-business`)
- all 21 batch-1084 pages → **200**
- sitemap: **9,850** `<loc>`, 0 duplicates, new slugs present

## Batch 1084 — US YouTube monetization (21 articles)

| Slug | Angle |
|---|---|
| `w9-tax-form-youtube-creators` | The W-9 Google requires before paying US creators |
| `irs-1099-youtube-income` | 1099-NEC vs 1099-MISC, boxes, timing |
| `schedule-c-youtube-creator` | Line-by-line Schedule C walkthrough |
| `self-employment-tax-youtube-adsense` | The 15.3% SE tax with a worked example |
| `sales-tax-youtube-merch-nexus` | Economic nexus and print-on-demand |
| `us-youtube-premium-revenue` | Premium pool and why US watch time pays more |
| `shorts-ad-revenue-us-rpm` | Shorts pool math and realistic US RPM |
| `youtube-shopping-us-creators` | Product tagging, commissions, FTC disclosure |
| `ftc-ai-disclosure-youtube-us` | AI content disclosure under FTC and YouTube rules |
| `youtube-tax-deductions-us-creator` | Deductions that hold up vs ones that do not |
| `us-state-income-tax-youtube-creator` | No-tax states, domicile, part-year returns |
| `youtube-creator-llc-us` | LLC vs S-corp election and when each pays |
| `youtube-sponsorship-rates-us-creators` | 2026 rate ranges by format and niche |
| `youtube-brand-deal-contract-us` | Payment terms, usage rights, exclusivity, kill fees |
| `youtube-payout-threshold-us` | $100 threshold, monthly cycle, payment holds |
| `youtube-memberships-us-tax` | Memberships and Super Chat as SE income |
| `youtube-adsense-payment-us-bank` | Verification, name matching, common holds |
| `youtube-monetization-us-vs-global-rpm` | The US vs global RPM gap |
| `youtube-adsense-1099-mismatch` | Reconciling the 1099 against your records |
| `youtube-creator-health-insurance-us` | Marketplace, COBRA, the SE health deduction |
| `youtube-creator-retirement-us` | IRA vs SEP IRA vs Solo 401(k) |

## Remaining clusters (from `US-KEYWORD-MAP.md`)

| Cluster | Planned | Status |
|---|---|---|
| US education (SAT/ACT, admissions, scholarships) | 20 | not started |
| Health & fitness (US) | 20 | not started |
| Insurance & real estate (deeper) | 20 | not started |
| Creator business / sponsorships (US) | 20 | not started |

## Why not 1,000 at once

1,000 distinct articles is ~1M words. Templated generation would recreate the thin-content problem the audit found (2,700 duplicate blog URLs). Batches of ~20 per cluster keep every page genuinely distinct.
