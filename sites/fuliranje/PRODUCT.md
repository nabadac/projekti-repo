# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

static HTML/CSS/JS (repo convention: every site in `sites/` is a standalone static folder with relative paths; no build step; CDN libraries pinned to exact versions)

## Users

Zagreb locals and visitors during Advent who are deciding where to go tonight or this weekend, mostly on a phone, often already walking around the centre (Zrinjevac, Trg). Job on the site (confirmed): decide to come to Fuliranje and know what to eat there.

## Product Purpose

Unofficial concept site for **Fuliranje**, the Advent food-and-music gathering on Strossmayerov trg, Zagreb. 14th edition, 25 Nov 2026 – 7 Jan 2027, free entry. Success: a visitor knows within seconds what Fuliranje is, what is on next, what the weather will be, and which hut to head for.

## Positioning

The Advent location where chefs, not stall vendors, cook: about ten huts run by named chefs and food concepts reinterpreting Zagreb winter classics (sarma, buncek, pašticada, fritule) as street food, under the 2026 theme "Božić kakav je nekad bio" (Christmas as it used to be). The name is linked to Ernest Fulir from the film "Tko pjeva zlo ne misli", and "fulirati se" is old Zagreb slang for strolling and showing off.

## Operating Context

- Location: Strossmayerov trg, entered from the Zrinjevac side through a retro striped arch; paths of decorated trees, oversized vintage sweets hanging above the walkways, amber lights, fire pits, a retro carousel, "Djedova kupola" (workshop dome).
- Hours: weekdays 12:00–23:00, weekends 11:00–23:00; extended on Christmas and New Year's Eve.
- Sibling site in this repo: `sites/bas-nas-vremeplov/` (same structural principle requested by the user: content revealed chapter by chapter on scroll; what it is, what is next, 3-day forecast, a memory section).

## Capabilities and Constraints

- "What's next" is computed client-side from a hand-entered programme; programme is weekly recurring slots plus dated events. Start times for most slots were NOT published; the site must not invent them.
- Forecast is fetched live from Open-Meteo (no key) with a graceful fallback.
- Content language: Croatian.

## Brand Commitments

From the client's Instagram (@fuliranje, screenshots supplied 2 Dec 2026): logo is an "F" built from stacked stripe bands (red/pink, dark green/mint, blue/mint) with a striped dot; palette red #bf3129, pink #e592b1, mint #5fa684, dark green #2c5e3f, blue #2d4be4 on cream #f6eee3; condensed uppercase type in bold and light weights; candy-stripe borders. Programme posters colour-code Glazba (green), Kultura i radionice (blue), Za djecu (pink). Contact: info@kokosilijaje.hr. The site is still an unofficial concept and must say so.

## Evidence on Hand

From press coverage (after5.hr, croatiaweek.com, story.hr, menu.hr, tportal.hr, nacional.hr, index.hr, letsdiscovercroatia.com, zmaichek.com.hr; Nov 2026), via search summaries:
- Huts and dishes: Buncek (Skuta Boss in Boogie panuozzo, Bacon Jam); Chef's Burger by Ivan Pažanin ((Let it) Snow Carbonara, All I Want is Truffle Pancetta); Crobites by Mario Mihelj (grilled cheese with pašticada, sarma, pohani picek); Institut za kobasice by Mate Janković (Chili Cheese Dog); NOMAD 197 with menu by Eni Đorđević (peka burger, Sarma Bites "sarma bez kaputa", gyoza, tiramisu fritule); Street Foodie by Foodie (Zagrizeki, five fillings); Strikoman's from Vodice (Octo-Dog, beef cheeks, shrimp burger, porchetta); GingleBells (cinnamon rolls); Gdje je Jura? (XXL fritule with brownie); Rakijarnica (hot and cold drinks). The tenth hut is unknown.
- Prices reported by index.hr: burgers €9–13.50, sarma sandwich €9.50, pašticada sandwich €12, Sarma Bites €9, fritule €6.50–11, mulled wine ~€4.
- Programme: Mon "Božićni vremeplov" (seniors, acoustic), Tue Open Stage (OŠ Rudolfa Matza, GŠ Zlatka Balokovića), Wed "Raspjevani Božić" with Vocales + free culinary workshops in Djedova kupola, Thu "Svim na Zemlji", Fri "Zlatno doba Božića", Sun "Matineja za velike i male" (sacred-music choirs, dr. Denis Vasilj); Kazeta party 12 Dec; RNB Confusion 19 Dec; 5 Dec 11:00 Zagrepčanke i dečki choir; 5 Dec charity "Borovi sreće, osmjeha pune vreće". Weekends: Teatar 002 children's shows, workshops, free childminding (Little Stars by Nina), sv. Nikola and Djed Božićnjak, retro carousel.
- Instagram @fuliranje (user screenshots): weekly programme 30.11.–6.12. with exact times (supersedes the recurring weekday slots above); Kultura svima Sundays 29.11., 13.12., 20.12., 27.12.; first of four culinary workshops 2.12. 14 h, chef Ivan Pažanin, dalmatinska gregada, registration via link; "Na Fuliranju se ove godine smjestilo 10 ugostiteljskih..."; caption "Nije sve u hrani, ali sve je ljepše kad si sit!".
- Photos: six food photos and one of chef Pažanin, cropped from the user's Instagram screenshots. Must not fabricate testimonials or start times.

## Product Principles

1. Food first: the visitor leaves knowing what to eat and where.
2. Honest timing: show only times that were published; recurring slots are labelled as such.
3. Zagreb in the language: kajkavian warmth and local slang, never tourist-brochure English.
4. One scroll, one story: each scroll step answers one question.

## Accessibility & Inclusion

Mobile-first (used outdoors, cold hands, bright or dark streets). Respect prefers-reduced-motion. WCAG AA contrast.
