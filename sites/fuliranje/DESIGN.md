---
name: Fuliranje · Jelovnik
description: The Advent food gathering on Strossmayerov trg, set as a 1970s Zagreb gostionica menu in a bottle-green cloth cover.
colors:
  sukno: "#163a2d"
  sukno-deep: "#0f2b21"
  sukno-lift: "#1d4a3a"
  foil-gold: "#d2aa55"
  foil-gold-light: "#ecd291"
  order-slip: "#e2e9da"
  order-slip-shade: "#d3dec9"
  order-slip-rule: "#c4d1b9"
  carbon-ink: "#1c2a5f"
  carbon-ink-soft: "#46527f"
  stamp-red: "#b3302a"
  stamp-red-on-cloth: "#f3806f"
  daily-sheet: "#f3f5ee"
typography:
  copperplate:
    fontFamily: "Pinyon Script, Snell Roundhand, cursive"
    fontSize: "clamp(54px, 8vw, 96px)"
    fontWeight: 400
    lineHeight: 1
  copperplate-cover:
    fontFamily: "Pinyon Script, Snell Roundhand, cursive"
    fontSize: "clamp(84px, 14vw, 184px)"
    fontWeight: 400
    lineHeight: 0.95
  didone-hut:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(22px, 2.4vw, 27px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.06em"
  didone-dish:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.25
  didone-italic:
    fontFamily: "Bodoni Moda, Didot, serif"
    fontSize: "clamp(18px, 2vw, 22px)"
    fontWeight: 500
  typewriter:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  plate: "2px"
  stamp: "5px"
  checkbox: "3px"
  chip: "999px"
spacing:
  section-y: "clamp(80px, 12vh, 130px)"
  section-x: "clamp(16px, 5vw, 80px)"
  column-gap: "clamp(32px, 5vw, 72px)"
components:
  foil-plate:
    backgroundColor: "{colors.foil-gold}"
    textColor: "{colors.sukno-deep}"
    rounded: "{rounded.plate}"
    padding: "14px 26px"
  foil-plate-hover:
    backgroundColor: "{colors.foil-gold-light}"
  filter-chip:
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.chip}"
    padding: "6px 14px"
  filter-chip-active:
    backgroundColor: "{colors.carbon-ink}"
    textColor: "{colors.order-slip}"
  stamp:
    textColor: "{colors.stamp-red}"
    rounded: "{rounded.stamp}"
  order-slip:
    backgroundColor: "#eef2e6"
    textColor: "{colors.carbon-ink}"
---

## Overview

Fuliranje is one object: the house menu of a 1970s Zagreb gostionica. The front and back covers are bottle-green bookcloth with flat gold foil stamping. The inside pages are pale celadon order-slip paper printed in carbon-blue typewriter ink. Prices, dates and live status are red rubber stamps. The page refuses the Advent default of a festive photo over a grid of stall cards: there are no photographs and no cards. Ornament is hand-drawn SVG (the striped entrance arch, weather marks, a paperclip).

## Colors

- **Sukno** (cloth) is used only for the covers: hero, sticky top bar, back cover, and the "next date" block.
- **Foil gold** is flat: never a gradient, never bevelled. It gets a one-pixel emboss text-shadow at most.
- **Order-slip** celadon is the reading ground. It is grey-green on purpose; cream is out of this world.
- **Carbon ink** is all body text on paper. **Carbon ink soft** is secondary text, never grey.
- **Stamp red** is only for prices, dates, live status, tags and the checked state. On cloth it lightens to `stamp-red-on-cloth` for contrast.

## Typography

There are three voices, each with one job. **Copperplate** (Pinyon Script) sets chapter titles and the cover name, like a menu's handwritten headings. **Didone** (Bodoni Moda) sets hut names in tracked caps, dish names in regular weight, subtitles and bylines in italic, and price figures in bold red with a slight per-row rotation. **Typewriter** (Courier Prime) sets descriptions, notes and running text, like a daily menu typed on a machine. Copperplate titles need clear space below for their descenders.

## Layout

Each chapter is a page of the menu: a heading row with a 2px ink rule beneath, then content. The menu flows in two newspaper columns (`columns: 2 440px`) with a hairline column rule. Dishes are rows with a dot leader running to the price. Figure rows elsewhere (opening hours, the cover index) use the same dot-leader grammar.

## Elevation & Depth

Paper sheets laid on the page (the daily programme sheet and the order slip) cast a soft offset shadow and sit at a slight rotation. Nothing else is raised.

## Shapes

Shapes are nearly square: the foil plate at 2px, stamps at 5px. The only round shape is the filter chip, pill-shaped like a menu tab. The order slip has a perforated top edge.

## Components

- **Cover**: full-viewport cloth with a double gold inner frame and a dark spine shadow on the left. It opens on its left hinge as you scroll (rotateY, swinging away) and uncovers the first page. The inside of the cover is red-and-white stripes, echoing the entrance arch.
- **Menu row**: checkbox, Didone dish name, dot leader, price stamp. The description and an optional "klasika" tag go below. A dish with no published price says "cijena nije objavljena" in italic typewriter.
- **Moj tanjur**: a perforated order slip, fixed bottom-right. It appears when the first dish is ticked and expands to a list with a total, prefixed "od", counting published prices only.
- **Daily sheet**: a lighter sheet, paperclipped and rotated -0.8°, with the date stamp and open status at the top.
- **Weekly list**: weekday abbreviations in Didone caps. Today gets a hand-drawn red ring.

## Do's and Don'ts

- Do keep one authored motion: the cover hinge. State changes (tick, slip, chips) are short transitions, never entrance animations.
- Do show only published times and prices. A missing value is stated, never filled in.
- Don't add photographs, cards, gradients on foil, or bevelled plates.
- Don't put a label above a heading. The location belongs in the date line under the cover name.
