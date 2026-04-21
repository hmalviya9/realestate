import sources from '../data/sources.json';
import { FileText, Layers, Database, AlertTriangle, Check, HelpCircle, AlertCircle } from 'lucide-react';

const WEIGHT_ROWS = [
  { key: 'Infra Momentum',        w: 25,  sign: '+',  note: 'Metro/RRTS/expressway/airport projects within 10km, weighted by years-to-completion' },
  { key: 'Employment Diversity',  w: 15,  sign: '+',  note: 'Share of GCC/Mfg/DC/Healthcare/Education vs pure IT. IT>55% triggers penalty' },
  { key: 'Comfort Index',         w: 15,  sign: '+',  note: 'AQI (CPCB), commute (TomTom), water (CEEW), healthcare (NITI), green cover (FSI), climate' },
  { key: 'Affordability Headroom',w: 15,  sign: '+',  note: '(city median income × 5.5) ÷ median ₹/sqft × typical unit. Higher = more runway' },
  { key: 'New Economy Catalyst',  w: 15,  sign: '+',  note: 'DC cluster, spiritual economy, creator hub, offline retail revival, religious corridor' },
  { key: 'Historical Base Rate',  w: 10,  sign: '+',  note: '5yr and 10yr CAGR vs city and national medians' },
  { key: 'Credit Bubble Risk',    w: 15,  sign: '−',  note: 'IT concentration × loan-to-income × builder default history + RERA lapsed %' },
];

const CONFIDENCE_TIERS = [
  { icon: Check,       color: '#6FA867', label: 'MEASURED',     desc: 'Value from a named public source (Knight Frank, NHB, CPCB, PIB, RERA, etc.)' },
  { icon: HelpCircle,  color: '#E8934A', label: 'INTERPOLATED', desc: 'City-level value known, adjusted for micro-market' },
  { icon: AlertCircle, color: '#8A7F6E', label: 'ESTIMATED',    desc: 'Analyst judgment from multiple signals — flagged, pending recalibration' },
];

export default function Methodology() {
  return (
    <div className="fade-up max-w-5xl">
      <div className="mb-8">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">VI. Methodology</span>
          <span className="font-mono text-[10px] text-muted">v2.0 · Last calibrated April 2026</span>
        </div>
        <h2 className="font-serif text-4xl font-semibold leading-tight">
          Every number has a source. <span className="italic text-saffron">Every cell has a confidence tier.</span>
        </h2>
        <p className="font-mono text-xs text-muted mt-3 max-w-2xl">
          v2 upgrade: cell-level sourcing, three confidence tiers, RERA supply layer, dated catalyst timeline.
          Hover any metric in the app to see its source, date, and confidence flag.
        </p>
      </div>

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
            Confidence band widens the score by ±2 (measured), ±5 (interpolated), or ±10 (estimated) per contributing field.
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
          <FileText className="w-3 h-3" /> Confidence Framework (NEW in v2)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {CONFIDENCE_TIERS.map(t => {
            const Icon = t.icon;
            return (
              <div key={t.label} className="bg-card border p-5" style={{ borderColor: t.color + '55' }}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4" style={{ color: t.color }} />
                  <span className="font-mono text-[11px] uppercase tracking-wider font-bold" style={{ color: t.color }}>{t.label}</span>
                </div>
                <p className="text-xs text-ink/85 leading-relaxed">{t.desc}</p>
              </div>
            );
          })}
        </div>
        <p className="font-mono text-[11px] text-muted mt-4 leading-relaxed">
          Each market carries an overall confidence tier (high / medium / low) based on the share of its sub-scores in the measured tier.
          Currently 1 market is high-confidence, 19 medium, 62 estimated-dominant — the v3 roadmap upgrades priority markets toward measured.
        </p>
      </section>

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

      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-red mb-3">
          <AlertTriangle className="w-3 h-3" /> Custom Scenarios (NEW in v2)
        </div>
        <div className="bg-red/5 border border-red/30 p-6">
          <h3 className="font-serif text-xl font-semibold mb-3">Six macro dials. Five presets. All live.</h3>
          <p className="text-sm text-ink/85 leading-relaxed mb-5">
            Prior versions had a single on/off stress toggle. v2 exposes the full macro dial so you can model arbitrary scenarios:
            IT shock (−50% to +20%), DC boom, spiritual-economy acceleration, manufacturing/PLI ramp, content-economy growth, and RBI rate moves.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
            <div className="border border-muted/50 bg-muted/10 p-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-muted">Base</div>
              <div className="text-xs text-ink/80 mt-1">All dials at 0</div>
            </div>
            <div className="border border-red/50 bg-red/10 p-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-red">IT −30%</div>
              <div className="text-xs text-ink/80 mt-1">WEF/NASSCOM base case</div>
            </div>
            <div className="border border-alpha/50 bg-alpha/10 p-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-alpha">AI Cycle</div>
              <div className="text-xs text-ink/80 mt-1">IT −20%, DC +35</div>
            </div>
            <div className="border border-saffron/50 bg-saffron/10 p-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-saffron">Dharma</div>
              <div className="text-xs text-ink/80 mt-1">Spiritual +40</div>
            </div>
            <div className="border border-green/50 bg-green/10 p-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-green">China+1</div>
              <div className="text-xs text-ink/80 mt-1">Mfg +35, IT −15</div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
          <Database className="w-3 h-3" /> Named Sources ({Object.keys(sources).length})
        </div>
        <div className="bg-card border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {Object.entries(sources).map(([id, s], i) => (
              <div key={id} className={`p-4 ${i % 2 === 0 ? 'md:border-r' : ''} border-b border-border`}>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-saffron">{id}</span>
                  {s.date && <span className="font-mono text-[9px] text-muted">· {s.date}</span>}
                </div>
                <div className="text-sm font-medium">{s.name}</div>
                {s.url && (
                  <a href={s.url} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-[10px] text-muted hover:text-saffron break-all">
                    {s.url}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="bg-card border border-border p-6">
          <h3 className="font-serif text-xl font-semibold mb-3">Known limits</h3>
          <ul className="space-y-2 text-sm text-ink/85 leading-relaxed">
            <li>— BHOOMI is a <em>directional</em> alpha indicator, not an appraisal. It ranks relative attractiveness; absolute returns depend on entry timing, builder selection, and unit specifics.</li>
            <li>— Confidence tiers are honest. "Estimated" means analyst judgment, not a measured value. Don't treat estimated scores as false precision.</li>
            <li>— RERA supply data is most reliable for Maharashtra (MahaRERA public insolvency list) and Karnataka (ANAROCK-derived). Other states are interpolated from public reports.</li>
            <li>— Quarterly recalibration is planned. Major catalyst events (new airport, metro line, RRTS phase) will trigger interim updates.</li>
            <li>— Credit-bubble risk is directional, not predictive of timing. A high-risk market can still grind higher for 2-3 quarters before correction.</li>
            <li>— This is educational/analytical tooling, not financial advice. Real estate is illiquid. Do your own due diligence.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
