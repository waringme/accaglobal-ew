<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-15T21:34:27.549Z · input stardust/current/_dynamics.json (4 pages, 37 findings) · target probe https://main--eebdfa6c--aemcoder.aem.live · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-servedbyadbutler-com | A | unknown third-party host servedbyadbutler.com | 4/4 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "servedbyadbutler.com" |
| 2 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 4/4 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 4/4 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-experimentation-adobe-target | A | experimentation: Adobe Target | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which experiments move to the new host |  |
| 5 | a-unknown-third-party-host-7s-d309b5b93ece4e188e0aa4e9c7906f | A | unknown third-party host 7s-d309b5b93ece4e188e0aa4e9c7906f0f.ecs.us-west-1.on.aws | 4/4 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-digitalfeedback-euro-confirmit-co | A | unknown third-party host digitalfeedback.euro.confirmit.com | 4/4 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 4/4 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 8 | a-cms-app-settings-object-adobedatalayer | A | CMS / app settings object adobeDataLayer | 4/4 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 9 | a-cms-app-settings-object-granite | A | CMS / app settings object Granite | 3/4 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 10 | a-cms-app-settings-object-cq | A | CMS / app settings object CQ | 2/4 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 11 | d-first-party-data-file-get-libs-granite-csrf-token-json | D | first-party data file GET /libs/granite/csrf/token.json | 3/4 (reach 82/83) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 12 | l-listing-candidate-ul-9-cards | L | listing candidate ul (9 cards) | 1/4 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 13 | m-modal-trigger-aria-haspopup-chrome-only-button-content | M | modal trigger aria-haspopup (chrome only) → button:content | 3/4 (reach 9/83) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 14 | m-modal-trigger-aria-haspopup-chrome-only-listbox-content-bu | M | modal trigger aria-haspopup (chrome only) → listbox:content/button:content | 1/4 (reach 9/83) | rebuild-native | runtime | self | delivered-by-capture | chrome-interaction | none (the header contract is the spec) | output already carries "Thinking of joining ACCA?" |
| 15 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-consent-onetrust | T | consent: OneTrust | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 17 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | t-analytics-session-replay | T | analytics: session replay | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 19 | t-analytics-adobe-analytics-experience-cloud-id | T | analytics: Adobe Analytics / Experience Cloud ID | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 21 | t-unknown-third-party-host-sc-static-net | T | unknown third-party host sc-static.net | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | t-analytics-adobe-analytics-experience-cloud-id-first-party- | T | analytics: Adobe Analytics / Experience Cloud ID (first-party subdomain — needs a CNAME on the new host) | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 23 | t-unknown-third-party-host-adservice-google-com | T | unknown third-party host adservice.google.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 24 | t-unknown-third-party-host-tr-snapchat-com | T | unknown third-party host tr.snapchat.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-unknown-third-party-host-pixel-tapad-com | T | unknown third-party host pixel.tapad.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 26 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 4/4 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 27 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 28 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 29 | t-unknown-third-party-host-uk1-siteimprove-com | T | unknown third-party host uk1.siteimprove.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-unknown-third-party-host-tr6-snapchat-com | T | unknown third-party host tr6.snapchat.com | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 4/4 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 32 | t-unknown-third-party-host-analytics-ipv6-tiktokw-us | T | unknown third-party host analytics-ipv6.tiktokw.us | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-unknown-third-party-host-11016-global-siteimproveanalytics | T | unknown third-party host 11016.global.siteimproveanalytics.io | 4/4 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-unknown-third-party-host-play-webvideocore-net | T | unknown third-party host play.webvideocore.net | 2/4 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "play.webvideocore.net" |
| 35 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 4/4 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 36 | v-video-youtube | V | video: YouTube | 2/4 | embed-passthrough | content | self | delivered-by-capture | media-as-url | none (player ids are public) | output already carries "www.youtube.com" |
| 37 | x-sign-in-account-links | X | sign-in / account links | 3/4 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://www.accaglobal.com/gb/en/campaig" |

## Triage

- **Ships autonomously (reproducibility `self`):** 6 row(s) — read-settings, sheet-sync, chrome-interaction.
- **One owner decision batch:** 24 row(s) — inspect the XHR, add a vendor row · which experiments move to the new host · index-driven or editorially curated? · which tags run on the new host; property ids · CMP domain script reuse on the new host · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 7 row(s) — no work.
- **Host-bound on the target:** 1 of 1 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/6 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 21
- **detect** — 9
- **interactive** — 2
- **data** — 1
- **listings** — 1
- **embeds** — 1
- **media** — 1
- **register** — 1
