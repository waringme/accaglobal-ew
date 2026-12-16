# Learnings

## 2026-12-16 — accaglobal replica, rollout D–H

- **`gate-all.mjs --compare-only` after pruned captures rewrites every row as an error.** A passed page's PNGs are pruned at C-final, so a compare-only rebuild meant to merge one `--only` re-gate turned 81 passing rows into errors. Recovery: `git checkout` the width's gate dir except the re-gated page. Rule: after an `--only` re-gate of a page that already passes, leave the summary alone (the run file records the new measurement); rebuild with `--compare-only` only when the captures are on disk.
- **A D2-built search page must stay indexable for the served-sitemap check.** With `Robots: noindex` the page left the served sitemap while its coverage row stayed, and `assemble --verify-origin` failed 83 vs 84. Exclude it from the query index (`helix-query.yaml` exclude) instead of noindexing it.
- **`verify.mjs` reads a widget link `/widgets/<name>/<name>.html` as a broken internal page link.** Author the widget href with the module's `.js` extension (the widget block takes the name before the dot), which the link check treats as an asset.
- **Indexing needs a re-publish after `helix-query.yaml` lands.** Pages published before the yaml existed stayed out of the index (404) until one bulk `POST /live/<org>/<site>/<ref>/*` with the coverage paths; the index answered 83 rows on the next poll.
- **A source page with no heading fails rollout verify's one-`<h1>` rule.** Replica keeps it headless visually; one visually-hidden `<h1>` with the captured title, logged as a register entry, satisfies both.
