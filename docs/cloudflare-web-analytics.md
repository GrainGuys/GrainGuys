# Cloudflare Insights / Web Analytics console errors

If the browser console shows errors like:

- `Cross-Origin Request Blocked` for `https://static.cloudflareinsights.com/beacon.min.js/...`
- `None of the “sha512” hashes in the integrity attribute match...` (computed hash of empty body)

that script is **injected by Cloudflare** into HTML for `grainguys.co.uk`, not shipped in this repo’s markup. A failed/blocked fetch (Firefox Enhanced Tracking Protection, ad blocker, network filter) yields an empty body, so SRI fails. The computed hash `z4PhNX7v…` is the SHA-512 of an empty string.

GitHub Pages (`grainguys.github.io/GrainGuys/`) does **not** get this injection.

## Repo mitigation (preferred)

[`_headers`](../_headers) sets:

```http
Cache-Control: public, max-age=0, must-revalidate, no-transform
```

Cloudflare’s docs state that with `public, no-transform`, the proxy will not modify the response body, so the beacon snippet is **not** auto-injected. After this deploys to the Workers site, hard-reload and confirm the `data-cf-beacon` script is gone from View Source.

## Dashboard fix (still valid)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com) → Web Analytics for `grainguys.co.uk`.
2. **Manage site** → **Disable** automatic injection (and/or Browser Insights / RUM if listed).
3. Purge cache if needed, then hard-reload.

You do **not** need the beacon for the site to work.

## Not site bugs

- `background.js` / `Promised response from onMessage listener` — browser **extension**, ignore.
- Font / hero “preload was not used” — removed in PR #11; Inter loads via early `css/fonts.css`; hero is a CSS background.
- FOUC “layout was forced” from early preloader JS — removed in PR #11; CSS + `function.js` dismiss the preloader.
- Firefox `glyf: Glyph bbox was incorrect` on Font Awesome WOFF2 — font-file metadata noise; harmless to rendering.
