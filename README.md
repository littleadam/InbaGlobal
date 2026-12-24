# INBA Global Trade — public website (local preview)

A self-contained, static marketing website. No build step, no framework and no
npm install required. It uses an export–import service theme in deep forest
emerald, vivid emerald green and warm gold, with crisp mint-white section
backgrounds, a container-grid and trade-lane hero, a shipment-manifest desk
card, sector tiles, an evidence ledger, a sample buyer checklist and a
structured enquiry form.

The messaging is aimed at foreign buyers who cannot travel to India:
"Missing your staff in India for an order? We're here." — with short-term
contract staff available from **one week**, billed only for the period engaged,
with no long-term lock-in.

## Run locally

From this folder:

```bash
python3 -m http.server 8002
```

Then open **http://localhost:8002**. You can also double-click `index.html`,
but a local server is recommended so fonts and links behave as they will when
hosted.

## Published files

- `index.html` — the entire public site: company profile, staff on demand (from
  one week), capabilities, engagement models, workflow, sample buyer checklist
  (`#checklist`), buyer commitment, governance, sectors, verification, buyer
  desk, supplier desk, direction, FAQ, trade CTA and requirement form
- `styles.css` — shared design system plus the EXIM service theme and section
  styles
- `script.js` — mobile menu, scroll reveals, copy buttons and enquiry form
- `assets/fonts/` — bundled Inter and Fraunces fonts (works offline)
- `favicon.svg` — site icon

Internal company documents and source drafts are kept locally and are not
linked from the public website.

## Contact details (reused from Inba Softwares)

- Email: `arulmuruga.ad@gmail.com`
- Phone / WhatsApp: `+91 78450 23186`
- Location: Chennai, Tamil Nadu, India

Search for these values in `index.html` and `script.js` (the form's mail
recipient is in `script.js`).

The proposed future contact points from the source brief —
`www.inbaglobaltrade.com` and `info@inbaglobaltrade.com` — are shown only as
**proposed; subject to availability**. The working contact details above are
used for every call to action.

## Editing

- **Colours:** the active palette is defined in the final "Emerald & Warm Gold"
  override block at the end of `styles.css` (`:root` there sets `--navy`,
  `--teal`, `--teal-dark`, `--teal-light`, `--gold`, `--bg` and `--line`). Edit
  that block to change the site theme; earlier palette sections are overridden
  by it.
- **Company name:** search for `INBA Global Trade` across the HTML files.
- **Branding:** the company is presented as **INBA Global Trade Private
  Limited**; no LLP claim is made here.

The enquiry form has no backend — it validates the fields and opens the
visitor's email app with a prefilled message. Nothing is stored by the website.

## Content notes

- The sample buyer checklist lives inside `index.html` (`#checklist`,
  INBA-BC-01) — not as a separate page — and is suggested in the hero, workflow
  and trade CTA. It is an illustrative template, not a contractual document: it
  distinguishes verified facts, supplier declarations and unconfirmed items,
  and states that verification is not a guarantee.
- Claim language is deliberately careful: verification is evidence-based, not
  a guarantee; paid promotion is kept separate from verification outcomes; and
  the marketplace is described as a future product.

## Still needs a human decision

These cannot be fixed in the site files alone:

- Register the proposed domain and business email, then update the contact
  details and canonical URLs in `index.html` and the JSON-LD block.
- Confirm the trade name and widen the MOA objects clause with a Company
  Secretary; add CIN and registered office details to the footer after
  incorporation.
- Get professional GST/intermediary, FEMA, labour and FDI review of the
  individual services and short-term staffing arrangements before selling in
  target markets.
- Replace the `mailto:` form with a real backend (Formspree/Web3Forms/Zoho) with
  auto-reply and GDPR/DPDP consent, privacy and security pages.
- Add a trademark registration for the INBA Global Trade brand.

## Hosting

Hosted on GitHub Pages as its own repository:

- Repo: `littleadam/InbaGlobal`
- Live site: https://littleadam.github.io/InbaGlobal/

The canonical URL in `index.html` points to this address.
