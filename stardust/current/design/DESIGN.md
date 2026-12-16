---
name: "ACCA Global"
colors:
  background: "#ffffff"
  text-primary: "#2d2d2d"
  primary: "#c80000"
  heading: "#000000"
  border: "#dcdcdc"
  surface: "#f2f2f2"
  text-secondary: "#595959"
  accent-1: "#e50068"
typography:
  h1:
    fontFamily: "'proxima-nova', Arial, sans-serif"
    fontSize: "64px"
    fontWeight: 800
  h2:
    fontFamily: "'proxima-nova', Arial, sans-serif"
    fontSize: "64px"
    fontWeight: 800
  h3:
    fontFamily: "'proxima-nova', Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  h4:
    fontFamily: "'proxima-nova', Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 700
  body:
    fontFamily: "'proxima-nova', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
rounded:
  primary: "2px"
  pill: "100px"
spacing:
  "8": "8px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  gap: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    rounded: "{rounded.primary}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.background}"
    rounded: "0px"
    padding: "24px"
  input:
    rounded: "{rounded.primary}"
    padding: "8px 12px"
---
<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-12-15T17:55:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/
  synthesizedInputs: []
  stardustVersion: 1.0.0
-->

# Design System: ACCA Global

## Overview
**Creative North Star: "The Institutional Red Full Stop"**

The ACCA site is a white, information-dense institutional surface punctuated by one saturated brand red (#c80000). Headlines are set heavy (Proxima Nova ExtraBold, 64px on heroes) and frequently close with a coloured full stop — "Bank loans." with the stop in #e50068 — the single most recognisable typographic move. Black bands (campaign sub-navigation, the home "Is accountancy boring?" strip) and full-bleed photographic heroes with a dark scrim give pages their rhythm; everything else is quiet grey hairlines (#dcdcdc) and dark-grey text (#2d2d2d).

Two chrome families coexist: the global header (utility bar, search, Apply now, MyACCA, Global selector, eight-item mega navigation) with a three-column footer, and the campaign header (logo only) with a slim social + legal footer.

**Key Characteristics:**
- One brand red for primary actions and links on hover; no secondary accent colour beyond the magenta full stop and the red→magenta campaign gradient.
- Heavy display type, regular-weight body at 16px.
- Square geometry: 2px radius on buttons, 0 on cards.
- Guide pages follow a fixed three-column grid: section menu, article, advert rail.

## Colors
A white canvas with near-black text and one red; greys do the structural work.

### Primary
- **ACCA Red** (#c80000): primary buttons ("Apply now"), link hover colour, active menu markers.

### Secondary
- **Full-stop Magenta** (#e50068): the coloured full stop in hero titles; end stop of the campaign gradient `linear-gradient(143.57deg, #c80000 31.5%, #e50068)`.

### Neutral
- **White** (#ffffff): page background and card surfaces.
- **Ink** (#2d2d2d): body text and links at rest.
- **Black** (#000000): headings, campaign sub-nav bands, dark story bands.
- **Mid Grey** (#595959): secondary text, captions.
- **Hairline** (#dcdcdc): borders, menu dividers, card outlines.
- **Mist** (#f2f2f2): utility bar and advert panels.

### Named Rules
**The One Red Rule.** Red is reserved for action and emphasis; it never fills large areas except campaign gradient bands.

## Typography
**Display / Body Fonts:** Proxima Nova ('proxima-nova', Arial, sans-serif), self-hosted at 400, 700 and 800. One family carries everything; weight does the hierarchy.

### Hierarchy
- **Display** (800, 64px): hero titles (h1/h2 in hero banners), white on photography.
- **Headline** (800, 56px / 34px / 32px): section titles on home and campaign pages.
- **Title** (700, 26px): h3 in guide body copy and cards.
- **Subtitle** (700, 22px): h4, card titles, intro paragraphs.
- **Body** (400, 16px): paragraphs, lists, menu items.
- **Label** (400/700, 14px): buttons in chrome, breadcrumb, footer links.

## Layout
Guide pages use a 12-column grid: section menu at 2–3/12, the article at 7–8/12 of the remainder, an advert/partner rail to the right. Heroes are full-bleed. The content cap is recorded by the cap probe in `stardust/replica/sizing.json`. Spacing runs on an 8px base (8, 16, 24, 32, 40, 48, 64) with 24px grid gaps.

## Elevation & Depth
Mostly flat. **Shadow Vocabulary:** `rgba(0,0,0,0.16) 0 1px 6px 0` on primary buttons; `rgba(0,0,0,0.2) 0 4px 8px 0` on raised cards and menus. Photographic heroes use a 50% black scrim instead of elevation.

## Shapes
Square: 2px radius on buttons and inputs, 0 on cards and panels. Circles appear only in icons (share buttons, social icons).

## Components
- **Buttons** — confident and square: #c80000 fill, white 16px/700 label, 12px 24px padding, 2px radius, subtle shadow; hover lightens to #d33333 with a #a00000 border. A white outlined variant ("Request info") sits beside it in the header.
- **Hero banner** — full-bleed photo with scrim, centred white 64px/800 title ending in a magenta full stop; a black breadcrumb bar sits directly beneath.
- **Section menu** — "Back to <parent>" in red with a left chevron, current page bold, siblings as a hairline-separated list.
- **Cards / teasers** — white, hairline border or none, image above title; campaign teasers alternate image and text.
- **Navigation** — global mega navigation with eight top-level items; campaign pages carry a logo-only header.
- **Advert rail** — grey (#f2f2f2) panel labelled "Advertisement" with a single creative.

## Do's and Don'ts
### Do:
- **Do** end hero titles with the coloured full stop exactly as the source does.
- **Do** keep buttons at 2px radius, #c80000, 12px 24px padding.
- **Do** keep Proxima Nova at 400/700/800 only.

### Don't:
- **Don't** round cards or panels; the source uses 0 radius.
- **Don't** introduce a second accent colour.
- **Don't** drop the advert rail or section menu on guide pages.
