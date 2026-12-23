# Okra BD — ঢেঁড়স

Offline, bilingual (English / বাংলা) field guide to okra — *dherosh* (ঢেঁড়স), lady's finger, *Abelmoschus esculentus* — in Bangladesh. Built as MUSE Project Factory run **#726** (2026-12-23, 17:00 slot).

**Live site:** https://fahad3235.github.io/okra-bd/
**Repository:** https://github.com/fahad3235/okra-bd

## Problem

Bangladeshi okra information is scattered across BBS yearbooks, the BARI handbook, BAMIS/DAE pages and journal trials — and the sources sometimes disagree (three different sowing calendars, two seed rates, contested virus resistance). This app puts the verified figures in one offline page, shows disagreements side by side instead of merging them, and labels every card with its source.

## Features

1. **Guide** — 8 source-labelled fact cards: BBS 2024-25 production (105,783.11 t from 31,248.47 acres), Pabna/Rajshahi/Natore district lead, national 8.4 t/ha vs BARI 14–21 t/ha gap, the three sowing calendars, picking rhythm, yellow vein mosaic virus, USDA nutrition, and the Raikhali seed-crop trial.
2. **Varieties** — 6 searchable/filterable entries: BARI Dherosh-1 (1996) and BARI Dherosh-2 (2015 per Gazipur database) with handbook traits; Alok and Green Eliji named by BAMIS (name only — no invented traits); Arka Anamika and Hybrid Moti as clearly-labelled trial entries.
3. **Grow** — 6 cards: sowing windows, spacing/beds, seed-rate disagreement, picking, pest watch (no pesticide names or doses), and kitchen practice.
4. **Planner** — field yield/value calculator (decimal → hectares, three published yield bands, your own price), kitchen planner (bhaji/curry/siddho grams and pod counts at 13–16 g/pod), and a sowing-date → first-flower/first-pick estimator.
5. **Harvest log** — validated localStorage log with totals, JSON export/import (strict validation) and typed-DELETE erase.
6. **Quiz** — 8 bilingual questions with explanations and a persisted best score.

EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, works at 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/okra-bd.git
cd okra-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables, no API keys, no secrets. All data is embedded; the harvest log and language choice live in `localStorage` on the user's device only.

## Testing

```bash
node tests/run-tests.js   # 117 unit checks: data integrity, calculators, validation
node tests/smoke.mjs      # 36 headless-Chromium checks at 1280px + 390px
```

Real results for this build are in [TEST_RESULTS.md](TEST_RESULTS.md).

## Deployment

Static site — GitHub Pages from `main` branch, root folder. Any static host works; the page also runs from `file://`.

## Data sources (verified 2026-12-23)

- BBS *Yearbook of Agricultural Statistics 2025* (Table 3.9(A), crop calendar p.27), via Agro News Today / Nexora BD summaries
- BARI *Krishi Projukti Hatboi*, 10th edition (December 2024), via Agro News Today summary
- BAMIS (Department of Agricultural Extension) okra page
- Biswas et al., *Bangladesh Journal of Agricultural Research* 41(3), 2016 (Gazipur genotype trial)
- *Bangladesh Journal of Agricultural Research* 32(3):393–402, 2007 (Raikhali seed crop)
- USDA FoodData Central, "Okra, raw" (FDC 169260)

## Limitations

- Yield bands are published figures, not a promise for any specific field; soil, season and management move real yields a lot.
- Sources disagree on sowing time, seed rate and BARI Dherosh-2 virus resistance — the app shows the disagreement rather than picking a winner. Follow local DAE advice.
- No live prices (enter your own), no pesticide recommendations or doses, no medical claims. Nutrition values are USDA nutrient contents only.
- Alok and Green Eliji are listed by name only because detailed release data was not verified.

## Status

PUBLISHED_AND_VERIFIED — see TEST_RESULTS.md. Factory run #726.
