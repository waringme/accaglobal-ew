# cluster-article-a: done (part A gated) — 2026-12-16

## Result
- 32 pages (render units article-1..4, paths in `cluster-article-a.paths`) live on `main--eebdfa6c--aemcoder.aem.live`.
- Gate (preview origin, `gate-all.mjs --only <32 slugs> --eds-host main--eebdfa6c--aemcoder.aem.page --max-browsers 3`):
  1440 32/32 pass (round 2 + confirm), 360 32/32 pass (round 2). No page reached the round cap.
- update-coverage `--gate` recorded (1440 and 360), foundation-freeze check unchanged, `gate-evidence --unit @slugs` exit 0.
- Summary in `stardust/rollout/progress.json` → `units.cluster-article.gates.partA` (status stays "running": part B to do).

## Fixes made in this session
- candidate-section-menu: an expanded current item keeps its nested list (hub pages).
- candidate-related-panel: the document link wraps stamp + name, as the source does.
- candidate-hero-banner: the pink stop is a real `<span>` (heading text matches the source "x .").
- candidate-body-copy: `article links` variant (bordered link list) and a 40px gap between consecutive article body copies.
- cashflow: the source's empty links panel is kept (`candidate-related-panel links`, blank title).
- presence.json `variable` must be an ARRAY (a string is ignored). units.json `article-body-list-items` is now
  scoped by `pages[]` (13 pages with body bullet lists), `templates: []`.
- masks.json (1440 and 360): the hero band of all 32 pages, because the source hero banner rotates per request.

## Recipe for part B (article-5..8, 28 pages)
Work dir `stardust/.work/rollout/cluster-article-a/` (git-ignored; copy it to `cluster-article-b/` and change `W`):
1. `slugs.txt` = the unit's slugs; advance them `extracted → directed` with state.mjs.
2. `node <W>/probes/extract.mjs <W>/extract.json <slug…>` — reads `stardust/current/pages/<slug>.html` offline
   (JS off, network blocked) and dumps the article slots (hero, crumbs, menu with nested children, body, panels, adverts).
3. `node <W>/probes/gen.mjs [--only slug,…]` — writes `content/<path>.html` (lowercase), `siblings/<slug>-proposed.html`,
   `gen-report.json`, `media-manifest.json` and `stardust/rollout/units/cluster-article-a.paths` (rename for B).
   `--only` overwrites gen-report/media-manifest/paths with the subset: back them up first.
4. Render: `render-cmds.sh` (migrate.mjs render … `--source <slug>=siblings/<slug>-proposed.html`), one line per render unit.
5. Hand patches gen does not do: a source `.link-list-container` → `candidate-body-copy article links` block
   (one `<ul>` of links) after the body copy (credit-cards). Check the source for other link lists.
6. Media: `da-media-upload.mjs` with the media manifest; lint (delivery-lint, davids-model-lint, media-reconcile).
7. Deploy: `deploy-batch.mjs --org aemcoder --repo eebdfa6c --branch main --content content --paths <file>
   --ledger stardust/deploy/ledger-cluster-article-<x>.json --log <W>/deploy.log [--force]` (through run-bg).
8. Sidecars before gating: presence.json entries (`main#main=body`, `variable: [".advert-container--side-bar=.candidate-advert"]`),
   masks.json hero band (1440 `272:304`; 360 `140:128` + 40 per extra title line), add pages with body bullet lists
   to `units.json` `article-body-list-items.pages`.
