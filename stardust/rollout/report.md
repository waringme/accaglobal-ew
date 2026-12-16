# Rollout report — www.accaglobal.com → aem-eds (2026-12-16)

```
rollout — https://www.accaglobal.com/gb/en.html → aem-eds (main--eebdfa6c--aemcoder.aem.live)
Pages       84 total · 84 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale  (83 migrated + /gb/en/search built in D2)
Templates   4 page templates + search: landing 1/1 · article 61/61 · program 8/8 · campaign 13/13 · search 1/1
Blocks      10 module blocks total · 10 delivered · 0 pending
Quality     health 97/100 · open P1 0 / P2 0 / P3 0 (1 P2 accepted at parity) · 124 source-parity findings, informational
Pixel table prototypes 4/4 PASS at 1440 and 360 · deployed 83/83 PASS at 1440 (pixel-only 83/83), 82/83 + 1 documented override at 360 (pixel-only 83/83) — gates/{prototypes,all}-{1440,360}/summary.md
Design      drift advisory only; one-off looks in stardust/replica/design-debt.json
To deliver  none
Content     0 pages awaiting a content track
Scope       83 of 100 planned URLs live on the source; 12 answered 404 on the source and 5 redirect (recorded in the redirects sheet decision, not delivered)
```

## What's missing

Nothing pending, stale or failed. The 360 override: `/gb/en/learning-provider/why-partner-with-acca/benefits` — the source page leaves its article column unclosed, so its footer columns are inset at 360; the delivered page renders the shared footer like every other article (documented in `stardust/replica/gates/all-360/summary.json`).

## Site assembly

- Served sitemap 84 = assembled 84 (`assemble.mjs --verify-origin`); `/` → `/gb/en` (the source root geo-redirects), 200 on aem.page and aem.live.
- Redirects sheet `/redirects.json` live: 85 rows (root + every source `.html` path → its extensionless path).
- Query index (`helix-query.yaml`) 83 rows; DA block library published to authors (`da-library.mjs`).
- Links: 135 source links localized; 77 internal targets all 200; out-of-plan targets stay on www.accaglobal.com (`stardust/direction.md` § Link-audit decision).

## Dynamic parity (`stardust/qa/dynamics-report.md`)

| feature | status | check | result |
|---|---|---|---|
| header mega-menu, drawer, section menu | done | dom-count ×2 | PASS |
| Global region/locale selector | interim (A-3) | dom-count | PASS |
| search (query index + /gb/en/search) | done | fetch-json, search-query (2 = source's 2) | PASS |
| AdButler adverts | done | dom-count | PASS |
| webvideocore video | done | video-plays | PASS |
| page errors on archetypes + search | done | no-page-errors | PASS |
| martech (tags, consent) | scaffolded-off (A-1) | martech gate | PASS |

## Owner actions

- Switch on analytics, tags and consent when ready: every part ships disabled (`stardust/martech-handoff.md`, `stardust/martech-contract.json`, `scripts/martech.js`).
- Confirm the web licence of the Proxima Nova brand faces for the new origin (register R-01, `fonts/LICENSING.md`).
- Decide the locale list of the "Global" selector (A-3); today it is the source's list, linking to the source's locale sites.
- Search covers the migrated pages only until the rest of the site moves (A-4).
- 13 links carried from the source are dead on the source itself (`stardust/rollout/link-audit.json`); repair them in the authored pages if wanted.
- Register R-02 / R-03 (template width caps) stay deferred as on the source; R-04 adds one visually-hidden heading on the empty Audiences page.
- Header behaviour on the live host (`stardust/chrome/header-parity.json`, published stage, 2 of 3 rounds): scroll states match at 390 and 1440 except one source-side recorder artefact (classed `instrument`); 8 open-state crops (hover and drawer/search/country panels) differ by 3–10 % against a 2 % bar, classed `accept-residual` in `stardust/chrome/header-decisions.json`. Behaviour, links and keyboard paths pass; a site-owner sign-off (`by`, `at`) closes them.
