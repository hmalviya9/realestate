import { WEIGHTS } from '../lib/scoring';
import { FileText, Layers, Database, AlertTriangle } from 'lucide-react';

const WEIGHT_ROWS = [
  { key: 'Infra Momentum',        w: 25,  sign: '+',  note: 'Metro/RRTS/expressway/airport projects within 10km, weighted by years-to-completion' },
  { key: 'Employment Diversity',  w: 15,  sign: '+',  note: 'Share of GCC/Mfg/DC/Healthcare/Education vs pure IT. IT>55% triggers penalty' },
  { key: 'Comfort Index',         w: 15,  sign: '+',  note: 'AQI, commute time, water security, power, healthcare beds/1000, green cover, climate' },
  { key: 'Affordability Headroom',w: 15,  sign: '+',  note: '(city median income × 5.5) ÷ median ₹/sqft × typical unit. Higher = more runway' },
  { key: 'New Economy Catalyst',  w: 15,  sign: '+',  note: 'DC cluster, spiritual economy, creator hub, offline retail revival, religious corridor' },
  { key: 'Historical Base Rate',  w: 10,  sign: '+',  note: '5yr and 10yr CAGR vs city and national medians' },
  { key: 'Credit Bubble Risk',    w: 15,  sign: '−',  note: 'IT-concentration × loan-to-income × builder default history. Subtracts from score' },
];

const SOURCES = [
  { cat: 'Prices & transactions', items: 'Knight Frank India Real Estate H2 2025 · NHB Residex Q3 2025 · Anarock quarterly · PropTiger DataLabs · MagicBricks PropIndex' },
  { cat: 'Infrastructure',        items: 'NHAI project dashboard · NHSRCL · DMRC / BMRCL / HMRL / MMRDA · PIB releases · MoRTH Bharatmala · Smart Cities Mission portal' },
  { cat: 'Jobs & income',         items: 'NASSCOM reports · Naukri JobSpeak · IBEF state reports · Census 2011 + projections · CMIE (where accessible)' },
  { cat: 'Data centers',          items: 'CBRE India DC Report 2025 · JLL India · Anarock-Binswanger · state IT policy docs (MH/TN/TS/UP)' },
  { cat: 'Spiritual economy',     items: 'Tourism Ministry arrivals data · Ayodhya Dev Authority · Kashi Vishwanath Trust · Ujjain Smart City releases' },
  { cat: 'Comfort & livability',  items: 'CPCB AQI · NITI Aayog Health Index · TomTom Traffic Index · CEEW water stress · Forest Survey of India' },
];

export default function Methodology() {
  return (
    <div className="fade-up max-w-5xl">
      <div className="mb-8">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">VI. Methodology</span>
          <span className="font-mono text-[10px] text-muted">Last calibrated · April 2026</span>
        </div>
        <h2 className="font-serif text-4xl font-semibold leading-tight">
          Every number has a source. <span className="italic text-saffron">The math is open.</span>
        </h2>
        <p className="font-mono text-xs text-muted mt-3 max-w-2xl">
          Composite score, seven weighted sub-scores, one stress scenario. No black boxes. Where a precise public number wasn't available, the score is an informed estimate flagged in the row's notes.
        </p>
      </div>

      {/* Formula card */}
      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
          <Layers className="w-3 h-3" /> The Formula
        </div>
        <div className="bg-card border border-border p-6">
          <div className="font-mono text-sm text-ink leading-loose">
            <span className="text-saffron">BHOOMI</span> =
            <span className="text-alpha"> 0.25·</span>infra +
            <span className="text-alpha"> 0.15·</span>emp_div +
            <span className="text-alpha"> 0.15·</span>comfort +
            <span className="text-alpha"> 0.15·</span>afford +
            <span className="text-alpha"> 0.15·</span>catalyst +
            <span className="text-alpha"> 0.10·</span>base_rate
            <span className="text-red"> − 0.15·</span>credit_risk
          </div>
          <div className="mt-4 pt-4 border-t border-border font-mono text-[11px] text-muted">
            Output range: −15 to +95. Practical range observed: 25-70. All sub-scores 0-100 normalized.
          </div>
        </div>
      </section>

      {/* Weight table */}
      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
          <FileText className="w-3 h-3" /> Weight Table
        </div>
        <div className="bg-card border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg/40">
                <th className="text-left px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">Factor</th>
                <th className="text-right px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted w-20">Weight</th>
                <th className="text-left px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">What it measures</th>
              </tr>
            </thead>
            <tbody>
              {WEIGHT_ROWS.map((r, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="px-4 py-3 font-serif text-sm font-medium">{r.key}</td>
                  <td className={`px-4 py-3 text-right font-mono text-sm font-bold tabular ${r.sign === '+' ? 'text-alpha' : 'text-red'}`}>
                    {r.sign}{r.w}%
                  </td>
                  <td className="px-4 py-3 text-sm text-ink/85 leading-relaxed">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Stress test */}
      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-red mb-3">
          <AlertTriangle className="w-3 h-3" /> Stress Test
        </div>
        <div className="bg-red/5 border border-red/30 p-6">
          <h3 className="font-serif text-xl font-semibold mb-3">Scenario: 30% of IT roles absorbed by AI by 2030</h3>
          <p className="text-sm text-ink/85 leading-relaxed mb-5">
            Based on WEF Future of Jobs 2025 and NASSCOM productivity projections. Applied on the fly when the stress toggle is on.
          </p>
          <div className="space-y-3">
            <div className="flex gap-4 items-start">
              <span className="font-mono text-[10px] uppercase tracking-wider text-red shrink-0 pt-0.5 w-24">IT-heavy</span>
              <span className="text-sm">employment_diversity <span className="text-red">−20</span> · credit_risk <span className="text-red">+20</span> · catalyst <span className="text-red">−10</span></span>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-mono text-[10px] uppercase tracking-wider text-saffron shrink-0 pt-0.5 w-24">Mixed-IT</span>
              <span className="text-sm">employment_diversity <span className="text-red">−10</span> · credit_risk <span className="text-red">+10</span></span>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-mono text-[10px] uppercase tracking-wider text-green shrink-0 pt-0.5 w-24">Hedges</span>
              <span className="text-sm">Spiritual / Offline / DC / Mfg: catalyst <span className="text-green">+8</span> · credit_risk <span className="text-green">−5</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
          <Database className="w-3 h-3" /> Sources
        </div>
        <div className="space-y-3">
          {SOURCES.map((s, i) => (
            <div key={i} className="bg-card border border-border p-4 flex flex-col md:flex-row gap-3">
              <div className="font-mono text-[11px] uppercase tracking-wider text-saffron shrink-0 md:w-48">{s.cat}</div>
              <div className="text-sm text-ink/90 leading-relaxed">{s.items}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Limits */}
      <section>
        <div className="bg-card border border-border p-6">
          <h3 className="font-serif text-xl font-semibold mb-3">Known limits</h3>
          <ul className="space-y-2 text-sm text-ink/85 leading-relaxed">
            <li>— BHOOMI is a <em>directional</em> alpha indicator, not an appraisal. It ranks relative attractiveness; absolute returns depend on entry timing, builder selection, and unit specifics.</li>
            <li>— Where precise public numbers weren't available, sub-scores are informed estimates (flagged in the notes column).</li>
            <li>— Quarterly recalibration is planned. Significant catalyst events (new airport, metro line, RRTS phase) will trigger interim updates.</li>
            <li>— Credit-bubble risk is directional, not predictive of timing. A high-risk market can still grind higher for 2-3 quarters before correction.</li>
            <li>— This is educational/analytical tooling, not financial advice. Real estate is illiquid. Do your own due diligence.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
