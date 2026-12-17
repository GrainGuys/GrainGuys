# Cloudflare Insights / Web Analytics console errors

If the browser console shows errors like:

- `Cross-Origin Request Blocked` for `https://static.cloudflareinsights.com/beacon.min.js/...`
- `None of the “sha512” hashes in the integrity attribute match...` (computed hash of empty body)

that script is **injected by Cloudflare**, not by GrainGuys HTML in this repo. A failed/blocked fetch (ad blocker, network filter, regional block) yields an empty body, so SRI fails.

## Fix (Cloudflare dashboard)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com) → your zone / Workers site for `grainguys.co.uk`.
2. Turn off **Web Analytics** automatic injection (and/or **Browser Insights** / RUM if listed), **or** remove the site from Web Analytics.
3. Purge cache / wait for deploy, then hard-reload.

You do **not** need the beacon for the site to work. Analytics can stay off.

## Not site bugs

- `background.js` / `Promised response from onMessage listener` — browser **extension**, ignore.
- Font preload unused warnings — addressed in-repo by loading `css/fonts.css` immediately after the Inter preloads.
