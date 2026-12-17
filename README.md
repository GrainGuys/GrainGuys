# GrainGuys

Official website for **GrainGuys** — a professional handyman and carpentry service offering reliable repairs, assembly, painting, flooring, and custom woodwork for homeowners and businesses across Birmingham and the West Midlands.

Live site: [https://grainguys.co.uk](https://grainguys.co.uk)

---

## Project Overview

Static, multi-page marketing site (HTML/CSS/JS) for services, projects, testimonials, FAQs, and lead capture. No PHP runtime required.

---

## Features

- **Home, About, Services** (8 detail pages), **Projects** (18 detail pages), Testimonials, FAQs, Contact, 404
- Responsive nav (SlickNav), Swiper carousels on home/about, GSAP/WOW motion (respects `prefers-reduced-motion`)
- Contact + quote forms via **Web3Forms** (see [`todo.md`](todo.md))
- Multi-step **appointment request** wizard (`booking.html` + `js/booking.js`) — preferred date/time, soft West Midlands postcode check, unique booking reference; submits via Web3Forms as a **Pending** request (not live calendar availability)
- **Admin CMS (Sanity)** for blog add/edit/remove — see [`cms/README.md`](cms/README.md) and [`docs/admin-cms.md`](docs/admin-cms.md) (requires Sanity project id)
- SEO: unique meta, canonicals, Open Graph, `robots.txt`, `sitemap.xml`, JSON-LD
- Performance: WebP images, self-hosted Inter (`css/fonts.css`), deferred non-critical JS/CSS
- Cloudflare Insights `beacon.min.js` console noise: mitigated via `_headers` `no-transform` (and/or disable Web Analytics in the dashboard) — see [`docs/cloudflare-web-analytics.md`](docs/cloudflare-web-analytics.md)

---

## Technology Stack

| Layer | Technologies |
|-------|--------------|
| Markup & styling | HTML5, CSS3, Bootstrap 5 |
| Scripting | JavaScript, jQuery 3.7 |
| Animation | GSAP, ScrollTrigger, SplitText, WOW.js |
| UI | Swiper, SlickNav, CounterUp (where used) |
| Typography | Self-hosted Inter (WOFF2) |
| Icons | Font Awesome |
| Forms | Web3Forms (free) |

---

## Project Structure

```
GrainGuys/
├── index.html                 # Homepage
├── about.html
├── services.html / service-*.html
├── projects.html / project-*.html
├── testimonials.html, faqs.html, contact.html, booking.html, 404.html
├── robots.txt, sitemap.xml
├── css/                       # Bootstrap, custom.css, plugins
├── js/                        # function.js, booking.js + plugins
├── fonts/                     # Inter WOFF2
├── images/                    # Logos, photos (JPG/PNG + WebP)
├── todo.md                    # Forms key + deploy checklist
├── .assetsignore              # Cloudflare static exclusions
└── .github/workflows/pages.yml
```

---

## Getting Started

```bash
git clone <repo-url>
cd GrainGuys
npx serve .
# or: python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

### Forms

1. Create a free key at [web3forms.com](https://web3forms.com) for `info@grainguys.co.uk`
2. In `js/function.js` set:
   ```js
   var WEB3FORMS_ACCESS_KEY = "your-key-here";
   ```
3. Test contact + quote forms with network access

Details: [`todo.md`](todo.md).

---

## Deployment

**GitHub Pages:** push to `master` runs [`.github/workflows/pages.yml`](.github/workflows/pages.yml), which publishes a filtered `_site` artifact (excludes docs/tooling).

**Cloudflare:** domain DNS is on Cloudflare; optional Pages cutover is documented in `todo.md`. `.assetsignore` excludes non-public files for Workers/Pages static assets.

NAP for schema/footer: Birmingham / West Midlands / B42 · `07709 034572` · `info@grainguys.co.uk`

---

## Development Notes

- Styles: `css/custom.css` (avoid editing vendor CSS)
- Behaviour: `js/function.js`
- Do not invent business data (reviews, street address, ratings)
- Never commit Web3Forms keys or `.env` secrets

---

## License

Copyright © GrainGuys. All rights reserved.
