# Dynamic features — accaglobal.com (replica, 83 live pages of the 100-page plan)

Source: `stardust/current/_dynamics.json` (4 archetypes probed: home, loans guide, accountancy-redefined, applied-skills-courses; reach rolled up from the crawl over 83 pages) and `stardust/dynamics/dynamic-features.generated-plan.json` (48 draft rows), curated here. Hands-off: every non-`self` row ships its interim tier; the owner decisions are batched below as named assumptions, none is `decided-out`.

## Listings contract

none — no listing block on the 83 pages (no client-rendered lists, `client-rendered 0` on every archetype). The only index consumer is site search (F-05): `/query-index.json` needs `title`, `description`, `path`, `lastModified` (default helix-query.yaml columns).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F-01 | chrome-drawer + m-modal-trigger-aria-haspopup-* | header mega-menu, mobile drawer, section "Filter" menu (aria-haspopup) | M | 83/83 chrome; 9/83 triggers | rebuild-native | runtime (header block) | self | planned | chrome-interaction | none — header contract is the spec | stardust/chrome/header-contract.json; triggers 9/83 |
| F-02 | chrome-locale | "Global" region/locale selector | I18N | 83/83 chrome | rebuild-native | runtime (header block) | needs-business-decision | interim | locale-tree | A-3: list kept verbatim, links point to the source origin's locale sites | header-contract 1440 hover/click/key; form header-region-select |
| F-03 | t-tag-manager-adobe-launch, t-analytics-adobe-analytics-*, a-experimentation-adobe-target, a-cms-app-settings-object-adobedatalayer, a-cms-app-settings-object-datalayer | Adobe Launch (Analytics, ECID, Target, data layer) | T | 83/83 | embed-passthrough | embed (scripts/martech.js) | needs-business-decision | scaffolded-awaiting-owner | martech | A-1: route disabled until the owner enables it | assets.adobedtm.com launch-EN4c8bea…; Target POST 80/83; smetrics.accaglobal.com CNAME |
| F-04 | t-consent-onetrust, v-iframe-without-src-runtime-injected-embed | OneTrust CMP (+ its text-resize iframe) | T | 83/83 | embed-passthrough | embed (scripts/martech.js) | needs-business-decision | scaffolded-awaiting-owner | martech | A-1: `consent.cmp` disabled (the tag manager injects it on the source) | data-domain-script 0190c628-…; cdn.cookielaw.org 83/83 |
| F-05 | chrome-search | header search overlay → results page | S | 83/83 chrome | index-backed | widget (search) + /gb/en/search page | self | done | search-index-backed | A-4: corpus is the migrated pages (smaller than the source's — parity note) | probe "business angels" on source: no visible count; top titles Business Angels (types-finance), Business angels (P4 article, out of scope), Business Angels (applying-finance) |
| F-06 | t-tag-manager-google-tag-manager, t-analytics-google-analytics-ads, t-marketing-ad-retargeting-pixel, t-analytics-session-replay, t-rum-error-monitoring, t-unknown-* (linkedin, snapchat, tiktok, facebook, tapad, adservice, siteimprove, sc-static, confirmit, webvideocore, yt3), a-unknown-* (adbutler, google, linkedin, on.aws, confirmit, webvideocore, litix, ipapi, gstatic, jnn-pa) | tags fired by the tag managers: GTM/GA/Ads, ad & retargeting pixels, Contentsquare, Sentry, Siteimprove, Confirmit feedback, video analytics, geo-IP | T | 83/83 | embed-passthrough | embed (via the tag-manager routes) | needs-business-decision | scaffolded-awaiting-owner | martech | A-1: loaded only through the owner-enabled tag managers; nothing re-implemented | hosts listed in stardust/current/dynamic-features.generated.md |
| F-07 | v-video-youtube | YouTube embeds | V | 2/4 archetypes | embed-passthrough | embed (video block) | self | planned | media | none (player ids are public) | youtube.com/embed/hgShpKdaPWA |
| F-08 | x-sign-in-account-links | links into member/student areas (find-an-accountant, qualifications) | X | 3/4 archetypes | static-snapshot | content | self | planned | link | links migrated as authored; reason: they deep-link to source-origin pages / myACCA, no auth UI on the migrated pages | hrefs in captured pages |
| F-09 | d-first-party-data-file-get-libs-granite-csrf-token-json, a-cms-app-settings-object-granite, a-cms-app-settings-object-cq | AEM runtime artefacts (CSRF token fetch, Granite/CQ globals) | D/A | 82/83 | static-snapshot | content | self | planned | — | reason: no consumer on the migrated pages (no submitting form) — revisit at rollout | GET /libs/granite/csrf/token.json 82/83 |
| F-10 | a-unknown-third-party-host-servedbyadbutler-com | AdButler advert placements (leaderboard + sidebar, rotating creatives) | A | article + program + campaign archetypes | embed-passthrough | block (advert) | self | planned | embed | none (public placement ids; B2 re-detect 2026-12-15) | _dynamics.json; replica captureState adbutler setIDs |
| F-11 | t-unknown-third-party-host-play-webvideocore-net | webvideocore video player iframe | V | program archetype | embed-passthrough | embed (video block) | self | planned | media | none (player id public; B2 re-detect 2026-12-15) | _dynamics.json; replica residual (program) |
| F-12 | l-listing-candidate-ul-9-cards | authored card list (9 items) | L | program/campaign archetype | static-snapshot | content | self | planned | listing | none — authored list, delivered as captured content | _dynamics.json |
| F-13 | t-unknown-third-party-host-* (linkedin, snapchat, tiktok, facebook, tapad, siteimprove, google ads/adservice, sc-static), t-analytics-adobe-analytics-experience-cloud-id*, a-unknown-third-party-host-digitalfeedback-euro-confirmit-com, a-unknown-third-party-host-www-google-com, a-unknown-third-party-host-px-ads-linkedin-com, a-unknown-third-party-host-7s-* | marketing / analytics beacons fired by the tag managers (F-03, F-06) | T | 83/83 | embed-passthrough | runtime (martech contract, disabled) | needs-business-decision | interim | martech | owner enables routes in stardust/martech-contract.json (all disabled; martech-handoff.md) | _dynamics.json; B2 re-detect 2026-12-15 |

## Decision batch

One message to the owner (hands-off: each recorded as a named assumption, the interim tier ships):

- **A-1 Tags and consent (F-03, F-04, F-06):** which tags run on the new host, the property ids, OneTrust domain-script reuse, the smetrics collector CNAME, and Target activities. Interim: everything carried over in `stardust/martech-contract.json` and `scripts/martech.js`, every part disabled; `stardust/martech-handoff.md` is the switch guide.
- **A-3 Locale list (F-02):** which locales the switcher lists. Interim: the source list verbatim, linking to the source's locale sites.
- **A-4 Search corpus (F-05):** results cover the migrated pages only until the rest of the site moves.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none — no owner statement; hands-off never writes decided-out | — |
