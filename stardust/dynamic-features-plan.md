# Dynamic features plan — accaglobal.com replica

| phase | features | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|---|
| chrome (foundation) | F-01, F-02 | header block: mega-menu, drawer, section filter menu, locale list | nav document (DA) per header contract | chrome-parity + chrome-compare at 1440/360 | A-3 | in foundation |
| media | F-07 | YouTube embed in a video/embed block | one row: player URL | gate rows on the pages carrying it | none | small |
| search | F-05 | helix-query.yaml (code branch) + search widget + /gb/en/search results page | no authored rows (widget) | parity.json `search-query`: term "business angels", expectIncludes `/gb/en/business-finance/types-finance/business-angels`, `/gb/en/business-finance/applying-finance/business-angels` | A-4 | medium |
| martech | F-03, F-04, F-06 | stardust/martech-contract.json, stardust/martech-handoff.md, scripts/martech.js (martech-scaffold.mjs before deploy) — all parts disabled | none | dynamics-check `martech`: `/` requests no route or CMP host | A-1 | small |
| static | F-08, F-09 | links as content; AEM artefacts not carried | — | content gate | none | none |
