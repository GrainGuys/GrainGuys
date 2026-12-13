# GrainGuys — Forms & Deploy TODO

Honest checklist for **grainguys.co.uk** (static HTML on GitHub Pages today; Cloudflare DNS).

---

## Current status

| Item | Status |
| ---- | ------ |
| Static site (HTML/CSS/JS) | Ready |
| Domain on Cloudflare (`grainguys.co.uk`) | Done |
| Contact form → Web3Forms | Code wired — **access key still required** |
| Quote form (`#requestquoteForm` on home + about) | Code wired — **same access key required** |
| Fake newsletter form | Removed (footer is call/email CTA) |
| Wrong-brand Nextdoor (Harry Builders) | Removed from footers, reviews, JSON-LD |
| Legacy `form-process.php` | Deleted |
| GitHub Pages deploy | Active (`.github/workflows/pages.yml` publishes filtered `_site`) |
| Cloudflare Pages production cutover | Optional / not started |

---

## 1. Finish Web3Forms (required for live enquiries)

Forms use the free [Web3Forms](https://web3forms.com) API from the browser. No PHP.

### Done in code

- `#contactForm` on `contact.html` → `https://api.web3forms.com/submit`
- `#requestquoteForm` on `index.html` and `about.html` → same endpoint
- `#bookingForm` on `booking.html` → same endpoint via `js/booking.js` (appointment **request**, status Pending, unique `GG-…` reference)
- Honeypot `botcheck` on form types
- `js/function.js` posts with `fetch`, disables the button while sending, toasts success/error, resets only on success; exposes key for booking wizard
- Optional: enable Web3Forms **auto-response** so customers get an acknowledgement email (include booking reference from the subject line)

### You still need to

1. Create a free access key at [web3forms.com](https://web3forms.com) for `info@grainguys.co.uk`
2. In `js/function.js`, replace:
   ```js
   var WEB3FORMS_ACCESS_KEY = "REPLACE_WITH_YOUR_ACCESS_KEY";
   ```
3. Deploy, then test contact + quote forms on the live domain
4. Confirm email arrives (reply-to / field names look correct)
5. Optional: enable Web3Forms spam filtering / reCAPTCHA in their dashboard

Until the key is set, submit shows an error toast asking visitors to call or email instead.

### Contact fields

`fname`, `lname`, `email`, `phone`, `message`  
Subject: `New GrainGuys contact form message`

### Quote fields

`name`, `email`, `phone`, `date`, `location`, `urgency`, `services`, optional `message`  
Subject: `New GrainGuys quote request`

---

## 2. GitHub Pages (current)

Workflow builds a filtered `_site` directory (excludes `todo.md`, `README.md`, `.github`, tooling, etc.) then deploys.

Local preview:

```bash
npx serve .
# or: python -m http.server 8000
```

Forms need a real Web3Forms key and network access.

---

## 3. Optional later — Cloudflare Pages

Domain is already on Cloudflare. Connecting the repo to **Cloudflare Pages** (framework: None, output `/` or use `.assetsignore`) is optional for production; GitHub Pages can remain staging.

### Optional upgrade — Pages Function

Hide the form key server-side later with a Pages Function + Resend (or similar). Not required while Web3Forms free tier is enough.

---

## 4. Go-live checklist

- [ ] Paste `WEB3FORMS_ACCESS_KEY` in `js/function.js`
- [ ] Test contact form on production
- [ ] Test quote form on home / about
- [ ] Test appointment request wizard on `booking.html` (all steps + confirmation)
- [ ] Optional: turn on Web3Forms auto-response for customer acknowledgement
- [ ] Phone / email footer links verified
- [ ] (Optional) Point `grainguys.co.uk` at Cloudflare Pages

---

## References

- [Web3Forms docs](https://web3forms.com/docs)
- [Cloudflare Pages](https://developers.cloudflare.com/pages/)
