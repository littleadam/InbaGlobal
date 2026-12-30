# Inba Global Ventures — public website (local preview)

A self-contained, static marketing and planning website. No build step, no framework and no
npm install required. It uses a deep forest emerald, vivid emerald green and warm gold theme on
mint-white section backgrounds.

The public messaging is aimed at foreign buyers who cannot travel to India:
"Missing your staff in India for an order? We're here." — with assignment-based local
representatives available from **one week**, billed only for the period engaged, with no
long-term lock-in. Product orders are contracted and paid directly between the buyer and the
Indian supplier; Inba Global Ventures contracts and invoices its own services separately.

## Run locally

From this folder:

```bash
python3 -m http.server 8002
```

Then open **http://localhost:8002**. You can also double-click `index.html`, but a local server
is recommended so fonts and links behave as they will when hosted.

## Published files

Public pages:

- `index.html` — the public homepage: company profile, local representative from one week,
  capabilities, engagement models, workflow, sample buyer checklist, buyer commitment,
  sectors, verification, FAQ, contact form and footer. It does **not** link to internal pages.
- `privacy.html` — public privacy notice covering data collected, use, sharing, cookies and
  hosting, retention, security, rights, international processing, children, changes and contact.
- `styles.css` — shared design system, emerald/gold theme overrides, checklist and printable
  document styles.
- `script.js` — mobile menu, scroll reveals, copy buttons, enquiry form and checklist progress.
- `assets/fonts/` — bundled Inter and Fraunces fonts (works offline).
- `favicon.svg` — site icon.

Internal planning pages (marked `noindex, nofollow`, not linked from the homepage or privacy
notice):

- `business-plan.html` — 23-section business plan including the legal and compliance summary.
- `company-registration.html` — 10-section incorporation checklist covering ownership,
  directors, beneficial ownership, the Singaperumal Koil home-terrace office, Government forms
  and post-incorporation compliance.
- `legal-compliance.html` — 15-section legal and compliance roadmap (service models, GST, LUT,
  FEMA 2026, shareholding, company-law deadlines, labour, contracts, DPDP, tax and launch
  checklist).

Source drafts (`business-plan.txt`, `website.txt`) are tracked for reference only and are not
linked from the site.

## Contact details

- Email: `arulmuruga.ad@gmail.com`
- Phone / WhatsApp: `+91 78450 23186`
- Location: Chennai, Tamil Nadu, India

The enquiry form has no backend — it validates the fields, requires agreement to the privacy
notice, and opens the visitor's email app with a prefilled message. Nothing is stored by the
website.

## Editing

- **Colours:** the active palette is defined in the final "Emerald & Warm Gold" override block
  at the end of `styles.css` (`:root` there sets `--navy`, `--teal`, `--teal-dark`,
  `--teal-light`, `--gold`, `--bg` and `--line`). Edit that block to change the site theme.
- **Company name:** use **Inba Global Ventures** (or **Inba Global Ventures Private Limited**
  where the legal entity is intended) across all HTML, CSS, JS and documentation.
- **Cache-busting:** bump `?v=YYYYMMDD` on `styles.css` and `script.js` links in all HTML pages
  after changing those files.
- **Content visibility:** `.reveal` elements are visible by default; animations only play after
  JavaScript adds `.visible`.
- **Legal disclaimers:** internal legal and compliance content must state that it is not
  legal, tax or compliance advice and should be verified with a practising CA, CS and lawyer.

## Content notes

- The sample buyer checklist lives inside `index.html` (`#checklist`) and reports label every
  finding as **Verified**, **Observed**, **Supplier-declared**, **Not independently verified** or
  **Outside scope**. Verification is evidence-based, never a guarantee.
- Claim language is deliberately careful: buyer approval is required at commercial steps; no
  supplier commissions are accepted; paid promotion is kept separate from verification; and the
  marketplace is described as a future product.
- Internal pages must not be linked from the public homepage; `index.html` and `privacy.html`
  must not carry a `noindex` robots meta tag.
