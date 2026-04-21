import { TrendingUp, TrendingDown, Zap, AlertOctagon, MapPin, Building2 } from 'lucide-react';
import { signalBand, alphaReason, bubbleReason, formatPsf } from '../lib/scoring';

function ScoreRing({ score }) {
  const pct = Math.max(0, Math.min(100, score));
  const circ = 2 * Math.PI * 22;
  const dash = (pct / 100) * circ;
  const band = signalBand(score);
  const colors = { alpha: '#F5B947', saffron: '#E8934A', blue: '#6B8FB0', muted: '#8A7F6E', red: '#D63A2F' };
  return (
    <div className="relative w-14 h-14 shrink-0">
      <svg viewBox="0 0 50 50" className="w-full h-full -rotate-90">
        <circle cx="25" cy="25" r="22" stroke="#3A2F22" strokeWidth="2.5" fill="none" />
        <circle cx="25" cy="25" r="22" stroke={colors[band.color]} strokeWidth="2.5" fill="none"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-mono text-[13px] font-bold tabular" style={{ color: colors[band.color] }}>
        {score.toFixed(0)}
      </div>
    </div>
  );
}

function AlphaCard({ row, rank }) {
  return (
    <div className="group relative bg-card border border-border hover:border-saffron/50 transition-all p-5 alpha-edge">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 min-w-0">
          <ScoreRing score={row.score} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
              <span>#{String(rank).padStart(2, '0')}</span>
              <span>·</span>
              <span>T{row.tier}</span>
              <span>·</span>
              <span className="text-saffron">{row.catalyst_tag}</span>
            </div>
            <h3 className="font-serif text-lg font-semibold leading-tight truncate">
              {row.micro_market}
            </h3>
            <p className="font-mono text-[11px] text-muted">{row.city}, {row.state}</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-[10px] uppercase text-muted">5y CAGR</div>
          <div className="font-mono text-sm font-bold text-alpha tabular">{row.cagr_5y_pct}%</div>
        </div>
      </div>

      <div className="border-t border-border pt-3 space-y-2">
        <div className="flex items-start gap-2 text-xs text-ink/90 leading-relaxed">
          <Zap className="w-3 h-3 text-alpha mt-0.5 shrink-0" />
          <span className="font-medium">{alphaReason(row)}</span>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="font-mono text-[10px] text-muted">
            <div className="text-muted/70 uppercase tracking-wider mb-0.5">Price /sqft</div>
            <div className="text-ink text-sm tabular">{formatPsf(row.price_psf_inr)}</div>
          </div>
          <div className="font-mono text-[10px] text-muted">
            <div className="text-muted/70 uppercase tracking-wider mb-0.5">Infra</div>
            <div className="text-ink text-sm tabular">{row.infra_momentum}/100</div>
          </div>
        </div>
        <div className="pt-2 text-[11px] text-muted leading-snug">
          <span className="text-saffron">▸</span> {row.top_infra_1}
        </div>
      </div>
    </div>
  );
}

function BubbleCard({ row, rank }) {
  return (
    <div className="relative bg-card border border-red/30 hover:border-red transition-all p-4 red-edge">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-start gap-3 min-w-0">
          <ScoreRing score={row.score} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
              <span>#{String(rank).padStart(2, '0')}</span>
              <span>·</span>
              <span className="text-red">BUBBLE FLAG</span>
            </div>
            <h3 className="font-serif text-base font-semibold leading-tight truncate">
              {row.micro_market}
            </h3>
            <p className="font-mono text-[11px] text-muted">{row.city} · {row.dominant_employer.slice(0, 28)}{row.dominant_employer.length > 28 ? '…' : ''}</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-[10px] uppercase text-muted">Credit risk</div>
          <div className="font-mono text-sm font-bold text-red tabular">{row.credit_bubble_risk}</div>
        </div>
      </div>
      <div className="flex items-start gap-2 text-xs text-ink/80 border-t border-border pt-2">
        <AlertOctagon className="w-3 h-3 text-red mt-0.5 shrink-0" />
        <span>{bubbleReason(row)}</span>
      </div>
    </div>
  );
}

function MacroStat({ label, value, sub, color = 'ink' }) {
  const colorMap = { ink: 'text-ink', alpha: 'text-alpha', red: 'text-red', saffron: 'text-saffron', green: 'text-green' };
  return (
    <div className="border-l-2 border-border pl-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className={`font-serif text-3xl font-semibold tabular leading-tight mt-1 ${colorMap[color]}`}>{value}</div>
      {sub && <div className="font-mono text-[10px] text-muted mt-1">{sub}</div>}
    </div>
  );
}

export default function AlphaDashboard({ rows, stress }) {
  const sorted = [...rows].sort((a, b) => b.score - a.score);
  const top10 = sorted.slice(0, 10);
  const bubble5 = sorted.slice(-5).reverse();

  const avgCagr = (rows.reduce((s, r) => s + r.cagr_5y_pct, 0) / rows.length).toFixed(1);
  const alphaCount = rows.filter(r => r.score >= 62).length;
  const bubbleCount = rows.filter(r => r.score < 32).length;
  const hedgeCount = rows.filter(r => ['Spiritual', 'DC', 'Manufacturing', 'Offline'].includes(r.catalyst_tag)).length;

  return (
    <div className="fade-up">
      {/* Hero headline */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">I. Alpha Dashboard</span>
          <span className="font-mono text-[10px] text-muted">
            {stress ? 'Scenario: IT −30% by 2030' : 'Base case'}
          </span>
        </div>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
          Where India's next real estate alpha lives — <span className="text-saffron italic">and where the credit bubble is already cracking.</span>
        </h2>
        <p className="font-mono text-xs text-muted mt-3 max-w-2xl">
          Composite BHOOMI Score across 82 micro-markets. Infra momentum + comfort + affordability headroom + new-economy catalysts, minus credit-bubble risk.
        </p>
      </div>

      {/* Macro strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 py-6 border-y border-border">
        <MacroStat label="Markets Scanned" value={rows.length} sub="across 3 tiers · 29 cities" />
        <MacroStat label="Alpha Signals" value={alphaCount} sub="score ≥ 62" color="alpha" />
        <MacroStat label="Bubble Flags" value={bubbleCount} sub="score < 32" color="red" />
        <MacroStat label="Median 5y CAGR" value={`${avgCagr}%`} sub={`${hedgeCount} non-IT hedges tracked`} color="saffron" />
      </div>

      {/* Top 10 alpha */}
      <section className="mb-12">
        <div className="flex items-baseline justify-between mb-4 border-b border-border pb-2">
          <h3 className="font-serif text-2xl font-semibold">
            <span className="text-saffron">◆</span> Top 10 Buy Signals
          </h3>
          <span className="font-mono text-[10px] uppercase text-muted tracking-wider">
            Ranked by BHOOMI · {stress ? 'stress-adjusted' : 'base'}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {top10.map((r, i) => <AlphaCard key={r.id} row={r} rank={i + 1} />)}
        </div>
      </section>

      {/* Bubble flags */}
      <section>
        <div className="flex items-baseline justify-between mb-4 border-b border-border pb-2">
          <h3 className="font-serif text-2xl font-semibold">
            <span className="text-red">✕</span> Bubble Flags — IT Monoculture at Risk
          </h3>
          <span className="font-mono text-[10px] uppercase text-muted tracking-wider">
            Credit stretch + mono-employer
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bubble5.map((r, i) => <BubbleCard key={r.id} row={r} rank={i + 1} />)}
        </div>
      </section>

      {/* Stress test nudge */}
      {!stress && (
        <div className="mt-10 border border-red/30 bg-red/5 p-5 flex items-start gap-3">
          <AlertOctagon className="w-5 h-5 text-red shrink-0 mt-0.5" />
          <div>
            <h4 className="font-serif text-lg font-semibold mb-1">Run the IT −30% scenario.</h4>
            <p className="text-sm text-ink/80 leading-relaxed">
              WEF + NASSCOM productivity projections imply 25-35% of current IT role-equivalents absorbed by AI by 2030.
              Flip the stress toggle in the header and watch the leaderboard re-rank.
              Spiritual + manufacturing + data-center markets rise. Bangalore ORR, Hinjewadi, OMR, Gachibowli fall hard.
            </p>
          </div>
        </div>
      )}
      {stress && (
        <div className="mt-10 border border-saffron/30 bg-saffron/5 p-5 flex items-start gap-3">
          <Zap className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
          <div>
            <h4 className="font-serif text-lg font-semibold mb-1">Stress scenario active.</h4>
            <p className="text-sm text-ink/80 leading-relaxed">
              Employment-diversity penalized 20 pts for IT-heavy markets, credit-risk +20, catalyst −10.
              Spiritual/Offline/DC/Manufacturing markets get +8 catalyst / −5 credit-risk as hedges.
              Notice how the top-10 list reshuffles toward uncorrelated-cashflow geographies.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
