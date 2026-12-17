# Admin CMS (Sanity) — MVP

Status: **live on `master`**. Project `qp0bjeg6` / dataset `production`. Studio verified locally.

## Scope (MVP)

- **Admin panel:** Sanity Studio in `studio/`
- **Editable content:** Blog posts (add / edit / remove via Studio + sync scripts)
- **Not yet:** Projects gallery pages, FAQs, services copy (schema stub for Project only)

## How it works

1. Editors use Sanity Studio (browser) to manage `blogPost` documents.
2. `scripts/build-blog-from-sanity.mjs` pulls published posts into `cms/generated/articles.json`.
3. `scripts/render-blog-from-json.py` writes SEO-friendly static `blog/*.html` and patches `blog.html`.
4. Optional: `js/cms-blog.js` can refresh the listing from the Sanity CDN when configured.

## Owner checklist

- [x] Create Sanity project + `production` dataset (`qp0bjeg6`)
- [x] Wire project id into `cms/sanity.project.json`, `js/cms-config.js`, `studio/sanity.config.js`, `studio/sanity.cli.js`
- [x] `cd studio && npm install && npx sanity login && npm run import:seed` (local)
- [ ] After content edits: run sync scripts → commit regenerated HTML → deploy

## Everyday commands

```bash
cd studio && npm run dev          # http://localhost:3333
# after publish in Studio, from repo root:
node scripts/build-blog-from-sanity.mjs
python3 scripts/render-blog-from-json.py
```

## Brand / content rules (unchanged)

- Phone `07709 034572`, email `info@grainguys.co.uk`
- Service area: Birmingham / West Midlands / surrounding areas / B42 only
- Do not invent NAP or ratings
