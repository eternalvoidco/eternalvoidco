# SEO implementation summary

Production deployment was authorized after local verification. Sales remain closed.

## What changed

- Homepage title and description were already the approved lines and were left unchanged.
- `/shop` now serves a real collection document instead of the homepage shell.
- Each Season One tee has a stable URL under `/shop/`.
- Size guide, comparison, front-and-back details, chapter notes, The Codes, and The Atelier have crawlable pages.
- The same destinations exist in French, Italian, and German, with reciprocal hreflang.
- Homepage product names, menu garment links, The Codes, The Atelier, and Size & Fit now point at those URLs. On the homepage, a plain click can still open the existing overlay. Modified clicks and no-JavaScript visits follow the URL.
- Sitemap lists the new canonical routes. `seo-review` is disallowed in robots.txt.

## Local preview

From the repository root:

```
node scripts/build-seo-pages.mjs
node tests/seo/check.mjs
```

Serve the repository with the Vercel rewrites, or open `/collection/index.html` and `/collection/endzustand-tee/index.html` directly. `/shop` resolves only when the rewrite is active.

## Page count

14 English destinations, and 14 each in French, Italian, and German. 56 generated routes.

## Keyword to URL

| Intent | URL | Decision |
| --- | --- | --- |
| Eternal Void designer label | `/` | Implement, metadata already approved |
| Collection | `/shop` | Implement |
| Endzustand Tee | `/shop/endzustand-tee` | Implement |
| Levitate Tee | `/shop/levitate-tee` | Implement |
| Insigne trilogy | `/shop/insigne-ivoire`, `/shop/insigne-noir`, `/shop/insigne-azure` | Implement as separate existing pieces |
| The Fallen / The Sigil / The Eternal | `/chapters/the-fallen`, `/chapters/the-sigil`, `/chapters/the-eternal` | Implement from approved chapter copy |
| Size guide | `/size-guide` | Implement |
| Compare cuts | `/compare` | Implement |
| Front and back details | `/details` | Implement with existing garment views |
| EV emblem | `/the-codes` | Implement |
| About the label | `/the-atelier` | Implement from legal identity and existing story facts |
| Néant | `/fragrance` | Keep existing page |
| EV for Artists | `/for-artists` | Keep existing page |
| Heavyweight, embroidery, silhouette, artwork filters | `/shop` | Merge into collection |
| Italian made | none | Defer |
| GSM, care, lookbook, press | none | Defer |

## Release checklist

- Review the Insigne fit versus size-chart conflict before release.
- Confirm `/shop` rewrite on a preview deployment.
- Recheck homepage metadata after any later edit.
- Do not open sales as part of this SEO pass.
- Ask Search Console to recrawl `/` and `/shop` after release.

## 30 / 60 / 90

- Day 30: check whether `/`, `/shop`, and the five product URLs are indexed.
- Day 60: compare non-brand impressions and click-through by page and language.
- Day 90: compare collection visits and product-page engagement. Do not treat rankings as promised.

## Checks run

- `node scripts/build-seo-pages.mjs`
- `node tests/seo/check.mjs`

Local checks: `node tests/seo/check.mjs`, local Googlebot crawl of the 56 routes, and browser passes on collection, product, compare, details, size guide, homepage menu overlay, and a 390 px collection view.

Search Console submission depends on authenticated access after production is live.
