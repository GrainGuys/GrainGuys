# Admin CMS (Sanity) — MVP

Status: scaffolded on branch for GRA-6. Requires a Sanity project id before live editing.

## Scope (MVP)

- **Admin panel:** Sanity Studio in `studio/`
- **Editable content:** Blog posts (add / edit / remove via Studio + sync scripts)
- **Not yet:** Projects gallery pages, FAQs, services copy (schema stub for Project only)

## How it works

1. Editors use Sanity Studio (browser) to manage `blogPost` documents.
2. `scripts/build-blog-from-sanity.mjs` pulls published posts into `cms/generated/articles.json`.
3. `scripts/render-blog-from-json.py` writes SEO-friendly static `blog/*.html` and patches `blog.html`.
4. Optional: with `js/cms-config.js` projectId set, `js/cms-blog.js` can refresh the listing from the Sanity CDN even before a rebuild.

## Setup checklist for the owner

- [ ] Create Sanity project + `production` dataset
- [ ] Paste project id into the four config files listed in `cms/README.md`
- [ ] `cd studio && npm install && npx sanity login && npm run import:seed`
- [ ] Publish a test edit → run sync scripts → deploy

## Brand / content rules (unchanged)

- Phone `07709 034572`, email `info@grainguys.com`
- Service area: Birmingham / West Midlands / surrounding areas / B42 only
- Do not invent NAP or ratings
