# BHARAT·BHOOMI v2

**Alpha scanner for Indian real estate across 82 micro-markets — now with cell-level sourcing, confidence tiers, RERA supply overlay, catalyst timeline, custom scenarios, and personalized onboarding.**

---

## What changed in v2

| Area | v1 | v2 |
|---|---|---|
| Sourcing | Dataset-level attribution | **Per-cell source + confidence flag** |
| Stress test | Single on/off toggle | **6 live macro dials + 5 presets** |
| Supply-side | Not tracked | **RERA unsold inventory + lapsed % per market** |
| Catalyst visibility | Names only | **Dated Gantt-style timeline, 25 events** |
| Onboarding | None | **2-min quiz → 1 of 5 investor archetypes** |
| Email capture | None | **Google Sheets via Apps Script webhook** |
| Personalization | None | **Profile-matched top picks, filtered screener** |
| Charts | 3 per tab | **8+ per tab (quadrant, donut, timeline, peer, tier)** |
| Dataset transparency | Methodology page | **33 named public sources with URLs** |

---

## Run locally

```bash
npm install
npm run dev        # localhost:5173
npm run build      # outputs to dist/
npm run preview
```

## Deploy to Vercel

```bash
npx vercel --prod
```

Add one environment variable under **Project Settings → Environment Variables**:

```
VITE_SHEETS_WEBHOOK=https://script.google.com/macros/s/…/exec
```

See `docs/GOOGLE_SHEETS_SETUP.md` for the full webhook setup (five minutes). Without it, quiz submissions stay in the user's browser localStorage — useful for dev.

## The BHOOMI score

```
BHOOMI = 0.25·infra + 0.15·emp_div + 0.15·comfort + 0.15·afford
       + 0.15·catalyst + 0.10·base_rate − 0.15·credit_risk
```

Score range −15 to +95. Practical: 25-70. Signal bands: ≥62 ALPHA · 52-62 WATCH · 42-52 HOLD · 32-42 CAUTION · <32 BUBBLE.

## Confidence tiers (new in v2)

Every sub-score cell carries one of three flags:

- **MEASURED** — value from a named public source (Knight Frank, NHB, CPCB, PIB, RERA)
- **INTERPOLATED** — city-level value known, adjusted for micro-market
- **ESTIMATED** — analyst judgment; flagged for next recalibration

Current distribution: 1 high-confidence market (>50% cells measured), 19 medium, 62 estimated-dominant. Hover any metric in the app to see source, date accessed, URL, and the note that built the score.

## Scenarios (new in v2)

Six live dials in the Alpha Dashboard:

| Dial | Range | Effect |
|---|---|---|
| IT employment shock | −50% to +20% | Penalizes IT-heavy markets; hedges benefit under stress |
| Data center boom | 0-40% | Boosts DC-tagged markets |
| Spiritual economy | 0-50% | Boosts spiritual corridors |
| Manufacturing / PLI | 0-40% | Boosts manufacturing markets |
| Content / creator | 0-30% | Boosts lifestyle geographies |
| RBI rate move | −2 to +2 pp | Affects affordability headroom |

Five presets: **Base case**, **IT −30% stress**, **AI super-cycle**, **Dharma boom**, **China+1 acceleration**.

## Onboarding quiz

Seven questions → 1 of 5 archetypes:

- **Infra Hawk** — buys expressway before the concrete sets
- **Catalyst Surfer** — rides thematic waves
- **Yield Architect** — rental cashflow over capital appreciation
- **Stress Test Skeptic** — fears IT loan bubble, hedges into uncorrelated themes
- **Live-In Optimist** — primary residence buyer

Profile state persists in localStorage. Dashboard markets matching the profile get a gold edge. Screener has a "My matches only" filter.

## The six tabs

1. **Alpha Dashboard** — personalized top-10, bubble flags, risk-return quadrant, catalyst mix donut, catalyst leaderboard, tier distribution, scenario builder, catalyst timeline
2. **Screener** — 82 rows × 16 columns, tag filters, min-score slider, confidence badges, profile-match indicator, CSV export
3. **City Deep Dive** — 29 cities, sub-score radar, infra card, RERA note, peer comparison, cross-market bar
4. **Catalyst Radar** — 5 themes, infra×catalyst scatter, embedded timeline
5. **Case Studies** — Hinjewadi, Gachibowli, Dwarka Expressway, Ayodhya, Navi Mumbai DC belt
6. **Methodology** — confidence framework, formula, scenarios, 33 sources with URLs, known limits

## Files

```
app/
├── src/
│   ├── data/
│   │   ├── markets.json           82 markets with RERA + confidence
│   │   ├── sources.json           33 named sources
│   │   ├── confidence_map.json    cell-level source attribution
│   │   ├── catalyst_timeline.json 25 dated events
│   │   ├── investor_profiles.json 5 archetypes
│   │   └── quiz_questions.json    7 quiz questions
│   ├── lib/
│   │   ├── scoring.js             scenario model + confidence bands + peer finder
│   │   ├── capture.js             Google Sheets webhook + localStorage fallback
│   │   ├── quiz.js                answer-to-profile scoring
│   │   └── content.js             case studies + catalyst theses
│   └── components/                14 components across 6 tabs
├── dist/                          prebuilt — open dist/index.html directly
├── docs/GOOGLE_SHEETS_SETUP.md    webhook setup (5 min)
├── vercel.json
└── package.json
```

## Sources (partial)

Knight Frank India Real Estate H2 2025 · NHB Residex Q3 2025-26 · RBI House Price Index · Anarock Q3 2025 · CBRE India Data Center Report 2025 · JLL India DC 2025 · CPCB National AQI · aqi.in · MahaRERA insolvency list · K-RERA · TN-RERA · UP-RERA · Haryana RERA · NHAI Project Monitoring · DMRC · BMRCL · HMRL · MMRDA · NITI Aayog Health Index · CEEW Water Risk Atlas · Ayodhya Municipal Corp · Jefferies Ayodhya report · PMO Jewar inauguration statement · NASSCOM · IBEF · PIB · WEF Future of Jobs 2025 · Forest Survey of India · TomTom Traffic Index 2024.

## License

Educational / analytical tool. Not financial advice. v2.0 · April 2026.
