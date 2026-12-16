---
id: split-row
version: 0.1.0
lifecycle: interim
---

# Split row

## 1. Requirements

## 2. Rules and reasons

campaign text row (AEM grid: 6 | offset 1 + 5 from 1024, stacked below): cell 1 =
main copy, cell 2 = side copy (heading, text) and an optional video. A paragraph holding only
a link to a video host becomes the embedded player; the link text is the player's title and
the authored link stays in the DOM (visually hidden) so authors can edit it.
Template-slotted: cells map to columns in order; a missing cell leaves its column out.
Contract: design/components/split-row.json
