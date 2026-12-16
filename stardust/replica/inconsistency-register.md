# Inconsistency register — accaglobal.com replica

Everything not listed here is frozen; any design delta found by the gate is a
defect, not an improvement.

## R-01 — Proprietary brand faces (Proxima Nova) self-hosted as captured

- **Evidence:** the source serves Proxima Nova Regular/Bold/ExtraBold (400/700/800) from
  assets.accaglobal.com; captured files stardust/current/assets/fonts/ProximaNova-{Regular,Bold,ExtraBold}.woff2.
- **Finding:** the brand typeface is a commercial (Mark Simonson) face; its web licence for the new
  origin is the site owner's to confirm — a licensing item, not a visual change.
- **Minimal change:** none to the design — the captured files ship as-is in styles/fonts.css with the brand
  family first; deploy's licensing alert (fonts/LICENSING.md + hand-off line) records the owner action.
- **Status:** deferred
- **Where:** all page types (every text run)

## R-02 — Content max-width differs between templates (1400 vs 1248)

- **Evidence:** cap-probe at probeWidth 2560 (stardust/replica/sizing.json capRegister): contentMaxWidth
  1400px on the home page and guide pages (gb/en.html, business-finance/types-finance/loans.html), 1248px on
  the campaign templates (campaigns/accountancy-redefined.html, campaigns/study-hub-plus/applied-skills-courses.html).
- **Finding:** two clientlib families (global /etc.clientlibs/acca/ and campaign /etc.clientlibs/accarelaunch/)
  cap content differently; it is a per-template trait of the source, not an in-page defect.
- **Minimal change:** none — each template keeps its own measured cap (1400 global, 1248 campaign).
- **Status:** deferred
- **Where:** landing + article (1400) vs program + campaign (1248)

## R-03 — One home-page module capped at 1184px

- **Evidence:** cap-probe on https://www.accaglobal.com/gb/en.html: `div.s10-wtd__inner > div.s10-wtd__items`
  items capped at 1184px while the page container is 1400px (stardust/replica/sizing.json capRegister).
- **Finding:** a single section narrower than its siblings; intent cannot be told from the capture.
- **Minimal change:** none — recreated at the measured 1184px.
- **Status:** deferred
- **Where:** landing (home) — the "s10-wtd" section only

## R-04 — Audiences page renders no heading on the source

- **Evidence:** stardust/current/pages/gb-en-campaigns-accountancy-redefined-audiences-html.json:
  `headings` [] and `body` [] (the source page is an empty campaign shell: breadcrumb, advert, back-to-top);
  rollout verify requires one `<h1>` per delivered page.
- **Minimal change:** one visually-hidden `<h1>` carrying the page's captured title ("Audiences"), in a
  section styled `visually-hidden` (styles/styles.css) — no pixel of the rendered page changes.
- **Status:** applied (E-full-site, 2026-12-16)
- **Where:** /gb/en/campaigns/accountancy-redefined/audiences only
