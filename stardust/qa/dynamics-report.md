# Dynamics parity check — https://main--eebdfa6c--aemcoder.aem.live — 2026-12-16T12:38:21.361Z

Replayed 9 checks over 11 features · pass 9 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega-menu, mobile drawer, section menu | M | done | dom-count | PASS | 314 × header .cmp-navigation a (min 5) | servedbyadbutler.com:200×3 |
| header mega-menu, mobile drawer, section menu | M | done | dom-count | PASS | 5 × header .rf-country-selector-regions-nav-item-link (min 3) | servedbyadbutler.com:200×3 |
| Global region/locale selector | I18N | interim | dom-count | PASS | 1 × header .rf-country-selector-trigger (min 1) | servedbyadbutler.com:200×4 |
| header search → results page | S | done | fetch-json | PASS | 200 · 83 rows · keys columns,data,offset,limit,total,:type |  |
| header search → results page | S | done | search-query | PASS | 2 results (source 2) · first: business angels · matches the source | servedbyadbutler.com:200×2 |
| AdButler advert placements | A | done | dom-count | PASS | 2 × .advert a img, .advert img (min 1) | servedbyadbutler.com:200×4 |
| webvideocore video player | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 3 (ok) | servedbyadbutler.com:200×1 play.webvideocore.net:200×3 |
| no uncaught exceptions on the archetypes | A | done | no-page-errors | PASS | none on 5 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (3 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- YouTube (V) — done
- member/student area links (X) — done
- AEM runtime artefacts (CSRF, Granite/CQ globals) (D) — done
- authored card list (L) — done
