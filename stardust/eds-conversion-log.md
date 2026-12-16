# EDS conversion log — accaglobal.com replica

## 2026-12-15T18:25:34Z — publish decision

- **Decision: publish** (made by the run owner before this run; recorded once, not asked). Every delivered page, the redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the aem.live origin — deploy-batch.mjs without `--no-publish`, or POST https://admin.hlx.page/live/….
- Martech: carried over with every contract part disabled (stardust/martech-contract.json, scripts/martech.js); enabling stays with the owner.

## 2026-12-15 — C-deliver unit foundation (C0)

- Foundation lifted from canon.css: styles/styles.css (base, float grid, rf-btn, button system, EW edit-mode repaint),
  styles/fonts.css (Proxima Nova 400/700/800 + icomoon + rf-icomoon, register R-01), styles/tokens.css generated
  from design/tokens (`design-tokens.mjs from-css` → `css`; `check` in `npm run lint`). Class names kebab-cased
  (BEM `a__b`/`a--b` → `a-b`) to satisfy stylelint; values unchanged.
- Header/footer: template-slotted from /nav (sections leaderboard, utility, brand, navigation, tools, country) and
  /footer (links, social, legal); behaviour lifted from canon.js (scroll state machine, 500 ms hover mega menu,
  country selector, drawer, search, footer accordions). Knockout header = page metadata `Theme: knockout`.
  Variant selection: page metadata `nav` / `footer` point at another document; a nav document without a
  `navigation` section renders `cmp-header-simplified`, a footer document without `links` renders
  `cmp-footer-simplified` (campaign Study Hub+ chrome; its CSS lands with that archetype as a foundation request).
- Out-of-scope chrome links repointed to https://www.accaglobal.com (absolute); in-scope coverage paths root-relative.
- AdButler placements (F-10, captureState restore): scripts/adbutler.js fetches one creative per load for the
  leaderboard (header) and the sidebar (candidate-advert); the authored creative is the fallback.

## 2026-12-15 — C-deliver unit archetype-landing (gb-en-html)

- Decode tiers: page-hero, cta-band, candidate-body-copy, candidate-advert = template-slotted; wtd (audience rows),
  candidate-story (story rows), panel-list (tiles) = reconstructive (one unit per authored row).
- Plan deviation: candidate-body-copy and candidate-advert were planned as `reuse` (convertedBy the article
  archetype) but the landing unit ran first, so they were built here; the article unit reuses them.
  page-hero, cta-band, wtd, panel-list are blocks the B plan did not list (home-only modules).
- The hidden "hub-trio" module (display:none on the source, live A/B test) is not authored: nothing renders.
- eds-schema: section-schema reads <section> only; a cta-band placeholder row and the LI unit tag were added so
  qa-gate's order/unit matching lines up.

## 2026-12-15 — C-deliver unit archetype-article (gb-en-business-finance-types-finance-loans-html)

- Page: content/gb/en/business-finance/types-finance/loans.html → /gb/en/business-finance/types-finance/loans
  (Template: article). Sections: hero | breadcrumb | article (section menu, page share, page intro, body copy
  `article`, advert `article`). Hero title authored as the page's single h1 (source h2; same look).
- Decode tiers: candidate-hero-banner, candidate-page-intro, candidate-advert = template-slotted;
  candidate-breadcrumb, candidate-section-menu, candidate-page-share = list-driven (authored ul moved whole, the
  unlinked item = current page); candidate-body-copy `article` = whole cell moved into one slot (prose, no repeat).
- Article layout: the section holding candidate-section-menu (`.candidate-section-menu-container`) becomes the
  source float grid (rail menu+share | article | sidebar advert, source widths per breakpoint) from
  candidate-section-menu.css; every other block / default content in that section flows in the article column.
- Reused landing blocks (backward-compatible): candidate-body-copy gains look `article` (JS branch + CSS, default
  path untouched); candidate-advert gains look `article` (CSS only) and a legend fallback — a single-paragraph
  cell is delivered unwrapped (bare text), so the "Advertisement" legend was dropped on /gb/en too; it now renders.
- Pipeline deltas seen on the delivered .plain.html: single-paragraph cells unwrapped (intro, back link, legend —
  blocks move childNodes, not only elements); `<br>` inside `<strong>` dropped (authored after the strong);
  trailing `&nbsp;` at a paragraph end is trimmed (source "purchases.&nbsp;" wraps one extra line at 1440 → −24 px).
- eds-schema: the prototype has no <section>; schema generated from a probe copy wrapping each module as one
  section in EDS block order (stardust/.work/rollout/archetype-article/probes/proto-sections.html); body-copy
  P/UL runs removed from repeats (prose, not a repeat group). qa-gate cap row is not judgeable on the harness
  (build-harness head has no styles/tokens.css → --container-max unset); judged on the preview origin instead.
- delivery-lint P1 one-cta-per-p on the "Other options" paragraph: a false positive (lead-in <strong> + inline
  prose links, none inside strong/em, so decorateButtons never buttonizes them); kept as the source authored it.

## 2026-12-15 — C-deliver unit archetype-program (gb-en-campaigns-accountancy-redefined-html)

- Page `/gb/en/campaigns/accountancy-redefined`, metadata `Template: program`, `nav: /gb/en/campaigns/nav`,
  `footer: /gb/en/campaigns/footer` (new campaign chrome documents: no leaderboard, 2 utility links,
  Apply now + Request info + myACCA; program footer columns). Media scope `media/gb-en-campaigns/`.
- Decode tiers: candidate-teaser hero / promo (red full, dark) / video / quote = template-slotted (nodes
  classified by content: image, video link, pretitle before the heading, lone-link CTAs);
  candidate-teaser outline = reconstructive (head row = the row without a link, one card per row,
  heading link unwrapped into a stretched card link); candidate-tabs = reconstructive (one-cell row
  before the first tab = headline, then label | panel rows); back-to-top = new block (authored label in a
  role=button control, is-visible past 2 viewports). candidate-advert reused unchanged.
- Video: authored as a link to the player URL; the block embeds it (iframe) and keeps the link
  visually hidden for editing. New-tab CTAs get a JS screen-reader hint (`@ew-exempt`).
- davids-model 🟡 D1/D3 justified: the teaser/tabs/advert/back-to-top rows are bespoke components
  (variant classes, label|panel pairs, one-cell headline rows), not default content.
- Program-only chrome overrides (static header, campaign header/footer spacing, ad slot) live under
  `body.program` in candidate-teaser.css; foundation requests filed. localize-links not run over the
  tree (it would rewrite the foundation's absolute out-of-scope links).
