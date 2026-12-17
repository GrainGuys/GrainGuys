# GrainGuys CMS (Sanity)

Headless CMS admin for blog content. The public site stays static HTML on Cloudflare; Sanity is the editor UI.

## What you get

| Piece | Path | Role |
|-------|------|------|
| Admin Studio | `studio/` | Add / edit / unpublish blog posts |
| Project config | `cms/sanity.project.json` + `js/cms-config.js` | Public project id + dataset |
| Seed data | `cms/seed/blog-posts.ndjson` | Existing 5 articles for first import |
| Fetch → JSON | `scripts/build-blog-from-sanity.mjs` | Pull published posts |
| JSON → HTML | `scripts/render-blog-from-json.py` | Regenerate `blog.html` + `blog/*.html` |
| Live listing overlay | `js/cms-blog.js` | Optional: refresh index from CDN when configured |

Projects schema exists in Studio for later; the site build for projects is not wired yet.

## One-time setup

1. Sanity project is linked: **`qp0bjeg6`** / dataset **`production`**.
2. Project id is already set in:
   - `cms/sanity.project.json`
   - `js/cms-config.js`
   - `studio/sanity.config.js`
   - `studio/sanity.cli.js`
3. Install and run the studio (login required once on your machine):

```bash
cd studio
npm install
npx sanity login
npm run import:seed    # imports cms/seed/blog-posts.ndjson
npm run dev            # http://localhost:3333
```

4. In Sanity Manage → API → CORS origins, allow:
   - `http://localhost:3333`
   - `https://grainguys.co.uk`
   - `https://www.grainguys.co.uk` (if used)
   - your Studio deploy host (if using `npm run deploy`)

5. Keep the dataset **public read** for the blog CDN queries (default for public content), or add a read token later if you lock the dataset down.

6. Optional live blog overlay: after CORS is set and posts exist in Sanity, set `liveOverlay: true` in `js/cms-config.js`. It stays `false` by default so the static HTML is authoritative and browsers do not hit CORS errors.

## Everyday workflow

1. Edit posts in Studio (`npm run dev` or hosted Studio).
2. Publish.
3. Sync static HTML into the repo (SEO-friendly pages):

```bash
node scripts/build-blog-from-sanity.mjs
python3 scripts/render-blog-from-json.py
```

4. Commit the regenerated `blog.html` / `blog/*.html` and deploy as usual.

Project id `qp0bjeg6` is configured. After Studio edits, run the sync scripts above so Cloudflare still serves static HTML for SEO.

## Security notes

- Never commit a Sanity **write** token.
- `js/cms-config.js` only holds the public project id (read via CDN).
- Studio login uses Sanity accounts — invite only trusted editors.
