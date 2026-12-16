# Site guide — www.accaglobal.com → main--eebdfa6c--aemcoder.aem.live

> Generated 2026-12-16 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-15 to 2026-12-16. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 84 pages in `content/` (84 verified), plus 8 other documents (/footer, /gb/en/campaigns/campaign-nav, /gb/en/campaigns/footer, /gb/en/campaigns/nav, /gb/en/campaigns/renew-your-subscription-nav, /gb/en/campaigns/study-hub-plus/footer, /gb/en/campaigns/study-hub-plus/nav, /nav).
- **Not migrated as pages:** 5 URLs that redirected on the source (now redirect rows). Listed in `stardust/state.json` → `site.redirects`, `site.sourceMissing`, `site.appRoutes`.
- **Blocks:** 34 in `blocks/`. **Redirects:** 85 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `candidate-advert` block, and what do I re-check if I change it?"
- "Build a new `article` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.accaglobal.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/gb/en/business-finance/applying-finance/bank-loans` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Switch on analytics, tags and consent when ready: every part ships disabled (`stardust/martech-handoff.md`, `stardust/martech-contract.json`, `scripts/martech.js`).
- Confirm the web licence of the Proxima Nova brand faces for the new origin (register R-01, `fonts/LICENSING.md`).
- Decide the locale list of the "Global" selector (A-3); today it is the source's list, linking to the source's locale sites.
- Search covers the migrated pages only until the rest of the site moves (A-4).
- 13 links carried from the source are dead on the source itself (`stardust/rollout/link-audit.json`); repair them in the authored pages if wanted.
- Register R-02 / R-03 (template width caps) stay deferred as on the source; R-04 adds one visually-hidden heading on the empty Audiences page.

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| "Global" region/locale selector | interim | A-3: list kept verbatim, links point to the source origin's locale sites |
| Adobe Launch (Analytics, ECID, Target, data layer) | scaffolded-awaiting-owner | A-1: route disabled until the owner enables it |
| OneTrust CMP (+ its text-resize iframe) | scaffolded-awaiting-owner | A-1: `consent.cmp` disabled (the tag manager injects it on the source) |
| tags fired by the tag managers: GTM/GA/Ads, ad & retargeting pixels, Contentsquare, Sentr… | scaffolded-awaiting-owner | A-1: loaded only through the owner-enabled tag managers; nothing re-implemented |
| marketing / analytics beacons fired by the tag managers (F-03, F-06) | interim | owner enables routes in stardust/martech-contract.json (all disabled; martech-handoff.md) |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary brand faces (Proxima Nova) self-hosted as captured — deferred (`stardust/replica/inconsistency-register.md`)
- **R-02** Content max-width differs between templates (1400 vs 1248) — deferred (`stardust/replica/inconsistency-register.md`)
- **R-03** One home-page module capped at 1184px — deferred (`stardust/replica/inconsistency-register.md`)
- **R-04** Audiences page renders no heading on the source — applied (E-full-site, 2026-12-16) (`stardust/replica/inconsistency-register.md`)
- **Accepted:** ICON DIFF "iconLinkedIn.svg" — Same file (social/iconLinkedIn.svg) rehosted under the prototype origin — url() rehosting policy; glyph identical (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "iconTwitter.svg" — Same file (social/iconTwitter.svg) rehosted under the prototype origin — url() rehosting policy; glyph identical (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "iconYouTube.svg" — Same file (social/iconYouTube.svg) rehosted under the prototype origin — url() rehosting policy; glyph identical (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "iconTiktok.svg" — Same file (social/iconTiktok.svg) rehosted under the prototype origin — url() rehosting policy; glyph identical (`stardust/replica/accepted.json`)
- **Accepted:** ICON DIFF "iconFacebook.svg" — Same file (social/iconFacebook.svg) rehosted under the prototype origin — url() rehosting policy; glyph identical (`stardust/replica/accepted.json`)
- **Decision:** Link-audit decision (E2, 2026-12-16) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| back-to-top | fixed pink pill that appears past two viewports of scroll and returns the page to the top | 9 | — |
| candidate-accordion | campaign accordion, closed panels with a chevron, one bordered group per run of items | 4 | article, grey* |
| candidate-advert | sidebar advertisement | 83 | article, leaderboard |
| candidate-bio | people bios | 2 | spaced |
| candidate-body-copy | body copy with an optional second column holding a bordered link list | 62 | article, figure, links*, hub*, jumplinks, lead, lead-tail |
| candidate-breadcrumb | black breadcrumb bar under the article banner | 64 | — |
| candidate-date-promo | grey promo band | 1 | — |
| candidate-gateway | hub gateway cards | 1 | — |
| candidate-hero-banner | article page banner | 61 | — |
| candidate-hub-grid | hub tile grid | 1 | — |
| candidate-list-cards | campaign band of text cards | 3 | black, cols-3*, grey |
| candidate-list-default | campaign list of page teasers | 6 | grey, featured, split, stack*, grid, inset, cols-3*, rule |
| candidate-page-intro | the article's lead paragraph, large bold standfirst above the body | 53 | — |
| candidate-page-share | vertical share rail | 61 | — |
| candidate-quote | pull quote | 1 | — |
| candidate-related-panel | bordered aside panel | 18 | sidebar, links, documents, info |
| candidate-section-menu | article sibling navigation in the left rail | 61 | — |
| candidate-sequence | numbered step sequence | 2 | grey |
| candidate-story | "The big stories" | 1 | — |
| candidate-table-row | key facts table | 1 | — |
| candidate-tabs | vertical tabs | 7 | grey, bios*, white* |
| candidate-teaser | the campaign teaser family | 20 | hero, outline, white, red, text-box*, promo, mega, primary*, quote, dark, media*, spaced*, no-stop*, small*, cols-1*, full-stop*, … (+21) |
| candidate-text | campaign rich text in the page padding | 10 | intro, title, narrow*, button*, joined*, top*, wide*, end*, jump* |
| candidate-text-image | hub rows of copy beside a picture | 1 | — |
| cta-band | brand-gradient band | 1 | — |
| page-hero | knockout hero over a full-bleed photo | 1 | — |
| panel-list | a row of black tiles, three across from 1000px | 1 | — |
| split-row | campaign text row | 3 | pair* |
| wtd | "What do you want to do today?" | 1 | — |

In `blocks/` but used by no content document: columns, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| article | — | — |
| campaign | — | — |
| landing | — | — |
| program | — | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (0 pending), not open items for this site.
