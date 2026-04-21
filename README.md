# BHARAT·BHOOMI

**Alpha scanner for Indian real estate across 82 micro-markets.**

Signal from noise. Composite BHOOMI score built from infra momentum + employment diversity + comfort + affordability headroom + new-economy catalysts, minus credit-bubble risk. One-tap **IT −30% stress toggle** in the header re-ranks the universe on the fly.

---

## What's inside

```
/
├── src/
│   ├── data/markets.json         ← 82 micro-markets (T1 × 42, T2 × 25, T3 × 15)
│   ├── lib/scoring.js            ← pure scoring engine (unit-testable)
│   ├── lib/content.js            ← case studies + catalyst theses
│   └── components/               ← 9 components, 6 tabs
├── dist/                         ← prebuilt static site — open dist/index.html directly
├── vercel.json                   ← SPA rewrite rule
└── package.json
```

## Run locally

```bash
npm install
npm run dev        # localhost:5173
npm run build      # outputs to dist/
npm run preview    # serve the build
```

## Deploy to Vercel (2 min)

```bash
npx vercel --prod
```

Or drag-drop the `dist/` folder at [vercel.com/new](https://vercel.com/new). No env vars, no API keys. The `vercel.json` already rewrites all routes to `/`.

## The BHOOMI score

```
BHOOMI = 0.25·infra + 0.15·emp_div + 0.15·comfort + 0.15·afford
       + 0.15·catalyst + 0.10·base_rate − 0.15·credit_risk
```

- **Range:** −15 to +95 (practical: 25-70)
- **Bands:** ≥62 ALPHA · 52-62 WATCH · 42-52 HOLD · 32-42 CAUTION · <32 BUBBLE

## Stress test (IT −30% by 2030)

Applied on the fly when the toggle is flipped:

| Bucket | emp_div | credit_risk | catalyst |
|---|---|---|---|
| IT-heavy | −20 | +20 | −10 |
| Mixed-IT | −10 | +10 | — |
| Hedges (Spiritual/Offline/DC/Mfg) | — | −5 | +8 |

## The six tabs

1. **Alpha Dashboard** — top 10 buy signals + bottom 5 bubble flags, macro strip
2. **Screener** — full sortable table, 82 rows × 14 columns, tag filters, min-score slider
3. **City Deep Dive** — 29 cities, radar chart, infra card, cross-market bar chart
4. **Catalyst Radar** — 5 themes (DC/Spiritual/Content/Offline/Mfg) with scatter map
5. **Historical Case Studies** — Hinjewadi, Gachibowli, Dwarka Expressway, Ayodhya, Navi Mumbai DC belt
6. **Methodology** — weights, sources, stress logic, limits

## Update the dataset

The dataset is a single JSON file (`src/data/markets.json`). To recalibrate:

1. Edit the row's sub-scores (all 0-100 integers).
2. `bhoomi_score` and `bhoomi_score_it_stress` in the JSON are **cached** values — the app recomputes live via `lib/scoring.js`, so the stored values are only used by the Excel mirror. You can leave them stale, or regenerate with the Python builder.
3. For a wholesale refresh, rerun `build_data.py` (in the repo root zip) and copy the new `markets.json` over.

## Sources

Knight Frank India Real Estate H2 2025 · NHB Residex Q3 2025 · Anarock quarterly · CBRE India DC Report · JLL India · NHAI · DMRC/BMRCL/HMRL/MMRDA · NASSCOM · IBEF · CPCB AQI · NITI Aayog Health Index · Tourism Ministry · Ayodhya Dev Authority · Kashi Vishwanath Trust · Ujjain Smart City · state IT policy docs.

## License

Educational / analytical tool. Not financial advice. Built Apr 2026.
