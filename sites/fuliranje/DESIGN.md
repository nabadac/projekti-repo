---
name: Fuliranje
description: The Advent food gathering on Strossmayerov trg, in the event's own identity: candy-stripe bands, a striped "F", condensed uppercase type on cream.
colors:
  krem: "#f6eee3"
  krem-2: "#ece1d1"
  crvena: "#bf3129"
  crvena-2: "#9f241d"
  roza: "#e592b1"
  roza-text: "#a8395f"
  mint: "#5fa684"
  zelena: "#2c5e3f"
  zelena-2: "#1d3f2a"
  plava: "#2d4be4"
  tinta: "#1d2b22"
  tinta-2: "#4b5a4f"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(46px, 7.4vw, 104px)"
    fontWeight: 800
    lineHeight: 0.9
  display-light:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.5em"
    fontWeight: 300
  hero:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(70px, 13vw, 170px)"
    fontWeight: 800
    lineHeight: 0.82
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "0.06em"
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  button: "2px"
  chip: "999px"
spacing:
  section-y: "clamp(80px, 12vh, 130px)"
  section-x: "clamp(16px, 5vw, 72px)"
components:
  button:
    backgroundColor: "{colors.crvena}"
    textColor: "{colors.krem}"
    rounded: "{rounded.button}"
    padding: "11px 20px"
  status-pill:
    backgroundColor: "{colors.zelena}"
    textColor: "{colors.krem}"
    rounded: "{rounded.chip}"
  category-glazba:
    backgroundColor: "{colors.zelena}"
  category-kultura:
    backgroundColor: "{colors.plava}"
  category-djeca:
    backgroundColor: "{colors.roza}"
    textColor: "{colors.tinta}"
---

## Overview

The site wears Fuliranje's own identity, taken from its Instagram: a cream ground framed by candy-stripe bands, the striped "F" logo, and condensed uppercase type set in a heavy and a light weight, like the weekly programme posters. Real food photography from the event carries the appetite. Motion: the striped curtain in the opening parts to uncover six dishes; every chapter then fills the screen and stays pinned until the next slides over it (the covered one scales to 94% and darkens); elements rise in as they enter, photos wipe in from the bottom; Lenis smooths the scroll. Reduced motion turns all of it off.

## Colors

- **Krem** is the reading ground. Every poster panel sits on it.
- **Stripes** are always two-colour pairs: red/pink, red/cream, dark green/mint, blue/mint. They appear as section dividers, the top bar edge, the order slip, the curtain and the logo.
- **Category coding** follows the posters: Glazba green, Kultura i radionice blue, Za djecu pink. Pink is a fill only; as text it darkens to `roza-text`.
- **Crvena** is the headline and action colour. Full sections use flat brand fields: dark green for Danas, blue for Vrijeme, deep green for the footer.

## Typography

Barlow Condensed carries the voice: 800 uppercase for headlines and names, 300 uppercase for the second line of a headline (the poster's "CHEF IVAN PAŽANIN" weight), 700 for times and labels. Barlow sets running text and descriptions.

## Layout

Each chapter opens with a two-line headline (heavy red, light ink) and a short note to the right. The weekly programme is a seven-column board like the poster, scrolling sideways with snap on narrow screens, with today's column in red. Menu huts flow in two columns with a 3px ink rule under each hut name.

## Components

- **Curtain**: 6–12 stripe columns, each split into two patterns at a different height, echoing the logo stem. They part from the centre outwards.
- **Status pill**: live open/closed state from the published hours.
- **Event row**: time, name, note, category tag. Past events fade; a running event says "traje".
- **Next up**: red panel with a red/cream stripe edge and a countdown.
- **Moj tanjur**: cream slip with a stripe top, fixed bottom-right, total prefixed "od" from published prices only.

## Do's and Don'ts

- Do keep times and prices to what was published; say when one is missing.
- Do use stripes in pairs from the brand palette, never gradients.
- Don't add drop shadows to cards beyond the slip and the quote panel.
- Don't put a label above a headline; the light second line does that job.
