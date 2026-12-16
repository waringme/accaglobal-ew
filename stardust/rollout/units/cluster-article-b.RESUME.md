# cluster-article-b: resume note (part B in progress) — 2026-12-16

## State
- 28 pages (render units article-5..8, `cluster-article-b.paths`): advanced `extracted → directed`, rendered as
  Path A′ siblings (`render-cmds.sh`, 7 rendered per unit), `modules[]` recorded, units article-5..8 `done` in
  `stardust/migrate/progress.json`. Deployed 28/28 (preview + live, ledger `ledger-cluster-article-b.json`);
  coverage rows `deployed` with lowercase preview URLs (EIS → eis).
- Work dir `stardust/.work/rollout/cluster-article-b/` (git-ignored): `probes/extract.mjs` (adds jump links,
  accordion items, Text Section titles, figures, info-panel description/button, nested right column),
  `probes/gen.mjs` (re-runnable for all 28), `probes/hub.mjs` (MUST run after gen: rebuilds the
  why-partner-with-acca hub page — it has no article column), `media-all.json` (26 uploaded to media/gb-en).
- Learning-provider pages needed: `candidate-related-panel info` (description + red button),
  `candidate-accordion article` (bordered item holding a table), `candidate-body-copy article jumplinks|figure`,
  section style `advert-inline` (benefits: the source nests .main__right inside .main__left), and for the hub
  five new blocks (candidate-date-promo, -hub-grid, -quote, -text-image, -gateway), `candidate-advert
  leaderboard`, `candidate-body-copy article lead|lead-tail`, section style `wide`. Contracts drafted + filled,
  `design-validate --new-blocks …` exit 0.
- Sidecars: presence (main#main=body + variable advert; hub: `.main > .advert-container=.candidate-advert`),
  masks = the source hero band measured per page (1440 272:304/376/416; 360 140:128/168/208, hub 140:328),
  `article-body-list-items.pages` +20.

## Gate
- 1440 round 1: 25/28 (EIS capture error — wrong-case URL, fixed via coverage; benefits-of-exemption fonts
  not loaded on EDS; why-partner benefits Δh 280 — advert under the article on the source → advert-inline).
- 360 round 1: 27/28 (why-partner benefits: footer columns inset on the source by the same broken nesting —
  footer is frozen → residual candidate).

## Next
1. 1440 round 2 for eis, benefits-of-exemption, why-partner benefits; 360 round 2 for benefits (or decide).
2. Re-confirm part A (32) + archetype types-finance/loans at 1440 and 360 (`--skip-existing --recapture-eds`)
   since shared block CSS/JS changed (all changes are variant-scoped).
3. update-coverage --gate (both widths), freeze check, gate-evidence --unit over all 60, rollout progress entry,
   journal, commit "recorded done".

## Done 2026-12-16
Unit recorded done in stardust/rollout/progress.json (60/60 live, gated at 1440 and 360). Nothing left to resume.
