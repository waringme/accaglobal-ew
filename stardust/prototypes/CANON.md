# ACCA replica canon (shared layers, gated on gb-en-html)

Import in every archetype prototype, before the page's own CSS/JS:

```html
<link rel="stylesheet" href="canon.css">
<script src="canon.js" defer></script>
```

Body class `page-header--knockout` = transparent header over a hero (home); omit it for
pages whose header is solid (verify against the new archetype's live chrome first).
Content root: `<main id="main" class="page-main page-main__content">` (gate `--main 'main#main'`).
Gate chrome regions: `GATE_CHROME_REGION='header=div.cmp-header|header.cmp-header;footer=div.cmp-footer|div.cmp-footer'`
(the live footer `div.cmp-footer` sits INSIDE `main#main`; the prototype mirrors that).

## canon.css

- **Fonts**: `@font-face` proxima-nova 400/700/800 (`assets/fonts/ProximaNova-*.woff2`, register R-01),
  `icomoon` (`acca-icon-font.woff`: arrow `\e907`, cpd `\e96e`, exam `\e962`), `rf-icomoon` (payment `\e908`).
  Stack: `'proxima-nova', 'Liberation Sans', Arimo, Arial, sans-serif` (`--font-brand`).
- **Tokens** (`:root`): `--c-red #c80000`, `--c-pink #e50068`, `--c-red-hover #d33333`, ink/grey ramp
  (`--c-ink-1a`, `--c-ink-2d`, `--c-body #595959`, `--c-muted-5c`, `--c-grey-bg #f2f2f2`, `--c-rule #dcdcdc`),
  `--grad-brand` (131deg red→pink), container (`--container-max 1400px`, `--container-pad` 5% → 70px ≥1000),
  header vars (`--header-*`, `--utility-bar-height 37px`, `--header-min-height` 80 → 162 ≥1320,
  `--main-header-placeholder-knockout`, `--leaderboard-ad-height`).
- **Base**: html 62.5% / border-box, body 16/24 #595959 antialiased + optimizeLegibility, resets.
- **Grid** (source float grid): `.grid-container` (max 1400, margins contained via ::before/::after table),
  `.grid-row` (40px v-margins, −2.5% / −1.25% / −15px), `.grid-row--inside`, `.grid-col`,
  `.grid-col--half-at-1000`, `.grid-col--third-at-600`.
- **Icons**: `.icon-glyph` + `--right|--cpd|--exam|--payment`.
- **Shared modules**:
  - Leaderboard ad `.advert-container.advert-container--top-page > .advert-container__frame-inner > .advert`
    (320×40 / 728×90 ≥768); sidebar ad `.advert-container--side-bar` + `.advert-legend`.
  - Borderless iconed button `.rf-btn-container` (`--stacked`) > `a.rf-btn > .rf-btn__text + .rf-btn__icon`.
  - Black tiles `.panel-list > .panel-list__inner.grid-row > .grid-col.panel-list__panel > .panel-tile.scheme-black`
    (`__title`, `__content`).
  - Body copy `.body-copy` (`.t-heading-5`, `__title`, `__content`) and `.link-list > .link-list__item > a.link-list__link`
    (+ `.link-list__icon`, hover: #d33333 + icon translateX 15px).
  - Hidden gateway trio `.hub-trio` (display:none; live A/B test hides it — parity only).
- **Header** `header.cmp-header` (`--relative|--fixed|--hidden|--inverted|__scrolled--down|__scrolled--up|
  --open-mobile*|--search-open|--menu-open`): utility bar `__utilitybar`, controls row `.cmp-header-controls`
  (logo pair `__logo-item--default|--inverted`, search `__search`, actions `__actions`/`__apply`/`__myacca`,
  country selector `.rf-country-selector-trigger` + `.rf-country-selector` (regions nav/region/global message),
  mobile buttons `__mobile-button--search-open|--search-close|--menu-open|--menu-close`), navigation
  `.cmp-header__navigation > .cmp-navigation` (level-0 `.is-mega-menu` first item = 6-column mega menu,
  others 250px dropdowns, `.mega-menu-show`), mobile drawer toolbar `.cmp-header__toolbar--mobile`,
  page dim `.main-navigation-overlay`.
- **Footer** `div.cmp-footer` (`__top` columns with `__top-item-text` / mobile accordion `__top-item-toggle`,
  `__middle` logo + `__social` (icons as `::before content:url()`), `__bottom` utility links).

## canon.js (lifted from the source header module)

- Scroll state machine (`toggleNavOnScroll`): reset ≤ leaderboard height; hide past header+leaderboard on
  scroll down (fixed+hidden, then scrolled--down); show on scroll up (fixed, scrolled--up, inverted).
- ≥1320: header inverts on hover; level-0 menus open after 500 ms hover / close 500 ms after leave,
  click outside closes; country selector click toggles `--active` classes + region tabs.
- <1320: actions + utility links moved into the drawer toolbar; drawer (scroll-locked, opacity .3s),
  search panel; footer accordions (`aria-expanded`).

## Page layer (gb-en-html only)

`gb-en-html.css` / `gb-en-html.js`: knockout hero `.page-hero` (+ chevron bounce 400 ms / 2 s), CTA band
`.cta-band`, "What do you want to do today?" `.s10-wtd` (capped 1184 item body, register R-03; audience data
`gb-en-html-wtd.json`), "The big stories" `.story-box` (`.story-feature`, `.story`, `.story-tag`).
Candidates for promotion to canon if the article/program templates reuse them: `.cta-band`, `.story-box`.

## Page layer (article template: gb-en-business-finance-types-finance-loans-html)

`gb-en-business-finance-types-finance-loans-html.css` (no page JS): solid header (no body class),
hero banner `.cmp-hero-banner > .hero-banner-inner > h2.hero-banner-title` (+ `__stop` pink full stop; bg image
inline with the 50% black overlay gradient; 44/92/116/136px padding at <768/768/1320/1600), black breadcrumb
`.cmp-breadcrumb-container > .cmp-breadcrumb-inner > ul.cmp-breadcrumb-nav > li.cmp-breadcrumb-nav-item`
(keep the source's whitespace around link text — it is the 4px gap after each "/"), content area
`.page-main__content-area.grid-container > .grid-row` = `.aside` (2/12 ≥1200, 3/12 ≥960) + `.main` (10/12, 9/12)
with `.main__left` (8/12 ≥1400, 7/12 ≥1000) / `.main__right` (sidebar ad), the section menu `.section-menu`
(up/current/sibling rows; collapses to 0 height + 50px margin below 960 — no toggle is rendered on live),
the desktop share rail `.rf-page-share` (icomoon glyphs `\e938 \e937 \e93a \e92f \e933`, hidden <960),
`.page-intro` (22/36 700 #000) and the article body-copy variant (`.article-container .body-copy`: no padding,
first child margin 20px, `•` bullets at left 15px, li+li 12px).
Candidates for promotion to canon when another template reuses them: hero banner, breadcrumb, content-area grid
columns, section menu, share rail (all likely shared by the 61 article pages and other guide templates).

## Page layer (program template: gb-en-campaigns-accountancy-redefined-html)

`gb-en-campaigns-accountancy-redefined-html.css` / `.js` (campaign clientlib `accarelaunch`), body class `page-campaign`:
same header/footer modules as canon with campaign content (2 utility links, Apply now + outline "Request info",
"myACCA", bordered 312×51 search bar with slim icon, region trigger = `div[role=button]` + Chevron-right rotated 90°,
4-column footer top with an empty 4th item, footer inside `<footer class="site-footer">`).
Container model `--pg-pad` 24 / 32 (≥768) / 64 (≥1320) / 144 (≥1600) side padding, no max-width (`--container-max: none`);
full-bleed bands escape it with negative margins. Modules: `.teaser-hero` (image + 66% black overlay, pink full stop),
`.teaser-promo--red|--dark` (grid → row-reverse flex ≥1320, action column overflows by its 24px margin as live),
`.teaser-video` (webvideocore iframe), `.audience-grid` + `.audience-card` (outline cards, red body on hover),
`.v-tabs` (vertical red tabs, state classes `cmp-tabs__tab--active` / `cmp-tabs__tabpanel--active`), `.teaser-quote`,
`.ad-slot` (third-party 225×225 creative), `.back-to-top` (`is-visible` past 2 viewports). Gate `--main main`,
`GATE_CHROME_REGION='header=div.cmp-header|header.cmp-header;footer=div.cmp-footer|div.cmp-footer'`.

Back-port candidates (page-scoped today, flagged for canon):
- The campaign header never morphs on scroll (motion-observe: static at every sampled y). canon.js still runs the global
  scroll state machine; the page neutralises its classes in CSS (`.page-campaign .cmp-header--fixed/--hidden/__scrolled--*`).
  A template switch in canon.js (e.g. `body.page-campaign` → no scroll machine) would remove the dead class churn.
- Campaign container overrides (`--container-max: none`, 64px header/nav paddings ≥1320) apply to every campaign/program page.
- Below 1320 the campaign drawer repeats each mega-menu parent link atop its sub-list (page JS mirrors it).

## Page layer (campaign template: gb-en-campaigns-study-hub-plus-applied-skills-courses-html)

Cumulative: loads canon.css/.js + the program layer (`gb-en-campaigns-accountancy-redefined-html.css`/`.js`, body
`page-campaign`), then `gb-en-campaigns-study-hub-plus-applied-skills-courses-html.css` (no page JS). Same gate args as the
program (`--main main`, same `GATE_CHROME_REGION`). Simplified Study Hub+ chrome: `header.cmp-header--simplified` (logo +
one outline "Contact us" = `.cmp-header__request`, no utility bar/search/nav) and `.cmp-footer--simplified` (no link
columns; middle row margin 0; 32px bottom margin). New modules: `.teaser-hero--red` (gradient band, 32/64 padding, dark
full stop, white `.cta-solid-light` CTA), `.split-row` (AEM grid 6 | offset 1 + 5 ≥1024) with `.text-block` +
`.video-embed` (YouTube), `.v-tabs--grey` (grey vertical tabs, red active tab) holding `.course-list` / `.course-card`
(list-default 50-50 grid; stretched anchor, hover image scale 1.05 .5s + title #c80000), `.outline-grid` (teaser-outline
cards in a gap container, reusing `.audience-card`), `.teaser-quote--black`, `.mega-cta`. Back-port candidates: the
simplified header/footer variants and the red hero for other Study Hub+ campaign pages.

## Canon changes log

- 2026-12-15 (article archetype): `.cmp-header__logo-item--inverted { opacity: 0 }` by default — only the
  knockout body shows the white logo (chrome-parity found both logos visible on the solid header). Home unaffected
  (knockout rules win); gb-en-html 1440 re-gated 0.16% aligned, Δh 1px.
- 2026-12-15: `.cmp-footer__social-text { line-height: 24px }` — the live sr-only label inherits 24px (invisible;
  source-spec wrap parity).

## Caveats for the next archetypes

- Campaign/program templates cap content at 1248px (register R-02): override `--container-max` per template.
  (Program archetype finding: the 1248 cap is the hero title `max-width: 1248px` ≥1600; the campaign shell itself is fluid.)
- Ads (leaderboard + sidebar) are third-party rotating creatives; the gate masks them as self-varying rows.
- Hero banner images rotate client-side on article pages (server HTML names one image; browsers load others):
  prototypes author the server-declared image and log the hero band as a capture-state residual.
- `source-spec capture` does not read GATE_CHROME_REGION: its chrome inventory auto-detects the wrong regions and
  writes a bad `gates/<slug>-<w>/chrome-live.json` — delete it before the first gate round (or pass --no-chrome).
- Units declared in units.json must be visible at every gate width (a desktop-only family fails the 360 round).
- The live header state at y=0 after a scroll pass is `relative + scrolled--down` (translated −100%), which
  is what stitched captures show; a fresh load shows it untranslated.
