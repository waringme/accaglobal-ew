---
id: candidate-hub-grid
version: 0.1.0
lifecycle: interim
---

# Candidate hub grid

## 1. Requirements

## 2. Rules and reasons

hub tile grid (source .rf-hub-trio-container .block): photo tiles with an
optional tag and a white title box, a red text tile, a video tile. Two tiles a row from 768px,
wide | narrow then narrow | wide (the source's alternating trio rhythm); stacked below.
Reconstructive, one tile per row, classified by content (never by index):
  image cell + text cell   photo tile: a text-only paragraph is the tag, the link is the title
                           (the whole tile is its hit area); a link to a video player makes the
                           tile a video tile (click swaps the photo for the embedded player)
  one cell, heading        red tile: the heading, then the link as the tile's call to action
Contract: design/components/candidate-hub-grid.json
