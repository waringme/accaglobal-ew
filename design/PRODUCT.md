<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-15T17:30:00Z
  readArtifacts:
    - stardust/current/pages/gb-en-html.json
    - stardust/current/pages/
    - stardust/state.json
  synthesizedInputs: []
  stardustVersion: 1.0.0
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred — basis: the home page's audience bands and navigation ("Begin your accountancy journey", "Members", "Students", "Employers", "Learning providers", "Affiliates").

Prospective and current accountancy students, ACCA members needing CPD and exam services, employers, and learning providers (tuition providers and universities seeking accreditation or partnership). The captured roster also serves small-business owners researching finance options (the "Business Finance" guide, developed in partnership with Barclays).

## Product Purpose

ACCA (the Association of Chartered Certified Accountants) is "the global body for professional accountants" (captured meta description). The site recruits students into the ACCA Qualification, serves members (CPD hub, exam booking, payments via myACCA), runs time-bound campaigns (Accountancy Redefined, Study Hub Plus, public-finance advocacy, tariffs insights) and publishes guidance content such as the Business Finance guide and learning-provider accreditation information.

## Positioning

_provenance: inferred — basis: home hero copy "Accountancy redefined" and "Start your career in finance with ACCA".

A global professional body presenting itself as forward-looking ("In a world transformed by AI and rapid change, we've redefined what accountants can be, do and achieve") while remaining an authoritative, institutional source.

## Capabilities and Constraints

- Global site with a country/locale selector ("Global") and a myACCA account link in the header.
- Campaign microsites share the brand but run their own simplified header (logo only) and footer.
- Third-party consent (OneTrust) gates analytics and tags on every page.
- Forms (newsletter/registration) appear on the Study Hub Plus campaign pages.

## Brand Commitments

- Register: `brand` — a marketing/information site, not a tool.
- Personality observed: institutional, confident, red-on-white with black bands; headline full stops rendered in brand red ("Bank loans." / "Business Finance.").
- Anti-references observed: none stated by the owner; replica keeps the current design verbatim.

## Evidence on Hand

- `stardust/current/pages/*.json` + `*.html` — 83 live captures (Playwright, rendered DOM sidecars).
- `stardust/current/assets/screenshots/` — full-page captures at 1440.
- `stardust/current/assets/fonts/` — Proxima Nova Regular/Bold/ExtraBold (woff2).
- `stardust/current/assets/css/` — the source stylesheets (global clientlib and campaign "relaunch" clientlibs).
- `stardust/current/assets/logo.svg`, `favicon.ico`.
- `stardust/current/_computed-styles.json` — computed-style census at 1440 and 360.

## Product Principles

_provenance: inferred — basis: the captured navigation and page structure.

- Guide each audience to its next step (apply, book an exam, pay, find tuition).
- Keep guidance content navigable: breadcrumb, section menu and back-links on every guide page.
- Campaigns are focused: fewer navigation choices, a single call to action per band.

## Accessibility & Inclusion

The source offers a skip-to-main-content link, an accessibility page in the footer, and alt text on the logo ("ACCA Global - Logo"). Replica preserves these as captured.
