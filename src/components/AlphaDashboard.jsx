import { useMemo } from 'react';
import { Zap, AlertOctagon, TrendingUp, Building2, Sparkles } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, ScatterChart, Scatter, ZAxis, Treemap, PieChart, Pie, Legend } from 'recharts';
import { signalBand, alphaReason, bubbleReason, formatPsf, isDefaultScenario, isStressPreset } from '../lib/scoring';
import ScenarioBuilder from './ScenarioBuilder';
import CatalystTimeline from './CatalystTimeline';
import SourceTooltip, { ConfidenceBadge } from './SourceTooltip';

const BAND_COLORS = { alpha:'#F5B947', saffron:'#E8934A', blue:'#6B8FB0', muted:'#8A7F6E', red:'#D63A2F' };

function ScoreRing({ score, size = 56 }) {
  const pct = Math.max(0, Math.min(100, score));
  const circ = 2 * Math.PI * 22;
  const dash = (pct / 100) * circ;
  const band = signalBand(score);
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 50 50" className="w-full h-full -rotate-90">
        <circle cx="25" cy="25" r="22" stroke="#3A2F22" strokeWidth="2.5" fill="none" />
        <circle cx="25" cy="25" r="22" stroke={BAND_COLORS[band.color]} strokeWidth="2.5" fill="none"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center font-mono text-[13px] font-bold tabular" style={{ color: BAND_COLORS[band.color] }}>
        {score.toFixed(0)}
      </div>
    </div>
  );
}

function AlphaCard({ row, rank, isPersonalized }) {
  return (
    <div className={`group relative bg-card border transition-all p-5 ${isPersonalized ? 'border-saffron/60 alpha-edge' : 'border-border hover:border-saffron/50'}`}>
      {isPersonalized && (
        <div className="absolute -top-2 -right-2 bg-saffron text-bg font-mono text-[8px] uppercase tracking-wider px-2 py-0.5 font-bold flex items-center gap-1">
          <Sparkles className="w-2.5 h-2.5" /> For you
        </div>
      )}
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
            <h3 className="font-serif text-lg font-semibold leading-tight truncate">{row.micro_market}</h3>
            <p className="font-mono text-[11px] text-muted">{row.city}, {row.state}</p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-[10px] uppercase text-muted">5y CAGR</div>
          <SourceTooltip marketId={row.id} field="cagr_5y_pct">
            <div className="font-mono text-sm font-bold text-alpha tabular">{row.cagr_5y_pct}%</div>
          </SourceTooltip>
        </div>
      </div>
      <div className="border-t border-border pt-3 space-y-2">
        <div className="flex items-start gap-2 text-xs text-ink/90 leading-relaxed">
          <Zap className="w-3 h-3 text-alpha mt-0.5 shrink-0" />
          <span className="font-medium">{alphaReason(row)}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="font-mono text-[10px] text-muted">
            <div className="text-muted/70 uppercase tracking-wider mb-0.5">₹/sqft</div>
            <div className="text-ink text-sm tabular">{formatPsf(row.price_psf_inr)}</div>
          </div>
          <div className="font-mono text-[10px] text-muted">
            <div className="text-muted/70 uppercase tracking-wider mb-0.5">Infra</div>
            <SourceTooltip marketId={row.id} field="infra_momentum">
              <div className="text-ink text-sm tabular">{row.infra_momentum}</div>
            </SourceTooltip>
          </div>
          <div className="font-mono text-[10px] text-muted">
            <div className="text-muted/70 uppercase tracking-wider mb-0.5">Supply</div>
            <div className="text-ink text-sm tabular">{row.unsold_months}mo</div>
          </div>
        </div>
        <div className="pt-2 flex items-center gap-2 text-[11px] text-muted leading-snug">
          <span className="text-saffron">▸</span>
          <span className="truncate flex-1">{row.top_infra_1}</span>
          <ConfidenceBadge confidence={row.overall_confidence === 'high' ? 'measured' : row.overall_confidence === 'medium' ? 'interpolated' : 'estimated'} size="sm" />
        </div>
      </div>
    </div>
  );
}

function BubbleCard({ row, rank }) {
  return (
    <div className="bg-card border border-red/30 hover:border-red transition-all p-4 red-edge">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-start gap-3 min-w-0">
          <ScoreRing score={row.score} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-muted mb-1">
              <span>#{String(rank).padStart(2, '0')}</span>
              <span>·</span>
              <span className="text-red">BUBBLE FLAG</span>
            </div>
            <h3 className="font-serif text-base font-semibold leading-tight truncate">{row.micro_market}</h3>
            <p className="font-mono text-[11px] text-muted">
              {row.city} · {row.unsold_months}mo inv · {row.lapsed_pct}% lapsed
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-[10px] uppercase text-muted">Risk</div>
          <SourceTooltip marketId={row.id} field="credit_bubble_risk">
            <div className="font-mono text-sm font-bold text-red tabular">{row.credit_bubble_risk}</div>
          </SourceTooltip>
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
  const colorMap = { ink:'text-ink', alpha:'text-alpha', red:'text-red', saffron:'text-saffron', green:'text-green' };
  return (
    <div className="border-l-2 border-border pl-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</div>
      <div className={`font-serif text-3xl font-semibold tabular leading-tight mt-1 ${colorMap[color]}`}>{value}</div>
      {sub && <div className="font-mono text-[10px] text-muted mt-1">{sub}</div>}
    </div>
  );
}

export default function AlphaDashboard({ rows, scenario, setScenario, profile, onSelectMarket }) {
  const sorted = [...rows].sort((a, b) => b.score - a.score);
  const top10 = sorted.slice(0, 10);
  const bubble5 = sorted.slice(-5).reverse();

  const personalizedIds = useMemo(() => {
    if (!profile) return new Set();
    // Score each market for "fit" to profile: boost markets matching profile.match_tags
    const fitScored = rows.map(r => {
      let fit = r.score;
      if (profile.match_tags.includes(r.catalyst_tag)) fit += 5;
      if (profile.signature_markets.includes(r.id)) fit += 8;
      return { id: r.id, fit };
    }).sort((a, b) => b.fit - a.fit).slice(0, 10);
    return new Set(fitScored.map(x => x.id));
  }, [rows, profile]);

  const alphaCount = rows.filter(r => r.score >= 62).length;
  const bubbleCount = rows.filter(r => r.score < 32).length;
  const avgCagr = (rows.reduce((s, r) => s + r.cagr_5y_pct, 0) / rows.length).toFixed(1);
  const hedgeCount = rows.filter(r => ['Spiritual','DC','Manufacturing','Offline'].includes(r.catalyst_tag)).length;

  // Viz 1: Catalyst distribution donut
  const catalystDist = useMemo(() => {
    const counts = {};
    rows.forEach(r => { counts[r.catalyst_tag] = (counts[r.catalyst_tag] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [rows]);
  const CAT_COLORS = { DC:'#6B8FB0', Spiritual:'#E8934A', Manufacturing:'#6FA867', Content:'#F5B947', Offline:'#B07C5A', IT:'#D63A2F', GCC:'#8A7F6E', Mixed:'#3A2F22' };

  // Viz 2: Risk-return quadrant
  const quadrantData = useMemo(() => {
    return rows.map(r => ({
      x: r.credit_bubble_risk,
      y: r.score,
      z: r.price_psf_inr / 200,
      name: r.micro_market, city: r.city, cagr: r.cagr_5y_pct, tag: r.catalyst_tag,
      color: BAND_COLORS[signalBand(r.score).color],
    }));
  }, [rows]);

  // Viz 3: Tier score comparison
  const tierAvg = useMemo(() => {
    const by = { 1:[], 2:[], 3:[] };
    rows.forEach(r => by[r.tier].push(r.score));
    return [1,2,3].map(t => ({
      tier: `Tier ${t}`,
      avg: by[t].length ? (by[t].reduce((a,b)=>a+b,0)/by[t].length).toFixed(1) : 0,
      max: Math.max(...by[t]).toFixed(1),
      min: Math.min(...by[t]).toFixed(1),
      count: by[t].length
    }));
  }, [rows]);

  // Viz 4: Catalyst average scores
  const catalystAvg = useMemo(() => {
    const by = {};
    rows.forEach(r => {
      if (!by[r.catalyst_tag]) by[r.catalyst_tag] = [];
      by[r.catalyst_tag].push(r.score);
    });
    return Object.entries(by)
      .map(([tag, scores]) => ({
        tag,
        avg: +(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(1),
        count: scores.length
      }))
      .sort((a,b) => b.avg - a.avg);
  }, [rows]);

  const scenarioLabel = isDefaultScenario(scenario) ? 'Base case'
    : isStressPreset(scenario) ? 'IT −30% stress'
    : 'Custom scenario';

  return (
    <div className="fade-up">
      {/* Hero */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-2 flex-wrap">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">I. Alpha Dashboard</span>
          <span className="font-mono text-[10px] text-muted">Scenario: {scenarioLabel}</span>
          {profile && (
            <span className="ml-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-saffron">
              <Sparkles className="w-3 h-3" /> Personalized for {profile.name}
            </span>
          )}
        </div>
        <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
          Where India's next real estate alpha lives — <span className="text-saffron italic">and where the credit bubble is already cracking.</span>
        </h2>
        <p className="font-mono text-xs text-muted mt-3 max-w-2xl">
          82 micro-markets · 33 named sources · 25 dated catalyst events · live confidence flags on every metric.
        </p>
      </div>

      {/* Macro strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 py-6 border-y border-border">
        <MacroStat label="Markets Scanned" value={rows.length} sub="3 tiers · 29 cities" />
        <MacroStat label="Alpha Signals" value={alphaCount} sub="score ≥ 62" color="alpha" />
        <MacroStat label="Bubble Flags" value={bubbleCount} sub="score < 32" color="red" />
        <MacroStat label="Median 5y CAGR" value={`${avgCagr}%`} sub={`${hedgeCount} non-IT hedges`} color="saffron" />
      </div>

      {/* Scenario builder */}
      <div className="mb-10">
        <ScenarioBuilder scenario={scenario} setScenario={setScenario} />
      </div>

      {/* Top 10 */}
      <section className="mb-12">
        <div className="flex items-baseline justify-between mb-4 border-b border-border pb-2 flex-wrap gap-2">
          <h3 className="font-serif text-2xl font-semibold">
            <span className="text-saffron">◆</span> Top 10 Buy Signals
          </h3>
          <span className="font-mono text-[10px] uppercase text-muted tracking-wider">
            Gold-bordered = match for {profile ? profile.name : 'your profile'}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {top10.map((r, i) => (
            <AlphaCard key={r.id} row={r} rank={i+1} isPersonalized={personalizedIds.has(r.id)} />
          ))}
        </div>
      </section>

      {/* Analytical viz row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12">
        {/* Risk-return quadrant */}
        <div className="lg:col-span-2 bg-card border border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1">Risk vs Score Quadrant</div>
          <h4 className="font-serif text-lg font-semibold mb-3">Where's the asymmetric alpha?</h4>
          <ResponsiveContainer width="100%" height={340}>
            <ScatterChart margin={{ top: 10, right: 20, bottom: 40, left: 10 }}>
              <CartesianGrid stroke="#3A2F22" strokeDasharray="2 2" />
              <XAxis type="number" dataKey="x" domain={[0, 100]}
                tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#3A2F22"
                label={{ value: 'Credit bubble risk →', position: 'insideBottom', offset: -10, fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <YAxis type="number" dataKey="y" domain={[10, 75]}
                tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#3A2F22"
                label={{ value: 'BHOOMI score ↑', angle: -90, position: 'insideLeft', fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <ZAxis type="number" dataKey="z" range={[20, 200]} />
              <Tooltip
                content={({ payload }) => {
                  if (!payload || !payload[0]) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="bg-card border border-border px-3 py-2 font-mono text-[11px]">
                      <div className="font-semibold text-ink">{d.name}</div>
                      <div className="text-muted">{d.city} · {d.tag}</div>
                      <div className="text-saffron mt-1">Score {d.y} · Risk {d.x} · {d.cagr}% CAGR</div>
                    </div>
                  );
                }} />
              <Scatter data={quadrantData}>
                {quadrantData.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.85} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="font-mono text-[10px] text-muted mt-1 flex justify-between">
            <span>Sweet spot: upper-left (high score, low risk)</span>
            <span>Bubble quadrant: lower-right</span>
          </div>
        </div>

        {/* Catalyst donut */}
        <div className="bg-card border border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1">Catalyst Mix</div>
          <h4 className="font-serif text-lg font-semibold mb-3">82 markets by theme</h4>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={catalystDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={95} paddingAngle={2}>
                {catalystDist.map((e, i) => <Cell key={i} fill={CAT_COLORS[e.name] || '#E8934A'} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1A1511', border: '1px solid #3A2F22', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[10px]">
            {catalystDist.sort((a,b)=>b.value-a.value).map(c => (
              <div key={c.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2" style={{ background: CAT_COLORS[c.name] || '#E8934A' }}></span>
                <span className="text-ink">{c.name}</span>
                <span className="text-muted ml-auto tabular">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Catalyst avg scores + tier comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-12">
        <div className="bg-card border border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1">Catalyst Leaderboard</div>
          <h4 className="font-serif text-lg font-semibold mb-3">Avg BHOOMI by theme</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={catalystAvg} layout="vertical" margin={{ left: 0, right: 40 }}>
              <XAxis type="number" domain={[0, 70]} tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#3A2F22" />
              <YAxis type="category" dataKey="tag" width={100} tick={{ fill: '#E8DFCE', fontSize: 10 }} stroke="#3A2F22" />
              <Tooltip cursor={{ fill: 'rgba(232,147,74,0.08)' }}
                contentStyle={{ background: '#1A1511', border: '1px solid #3A2F22', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
              <Bar dataKey="avg" radius={[0, 2, 2, 0]}>
                {catalystAvg.map((e, i) => <Cell key={i} fill={CAT_COLORS[e.tag] || '#E8934A'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1">Tier Distribution</div>
          <h4 className="font-serif text-lg font-semibold mb-3">Score spread by tier</h4>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={tierAvg}>
              <CartesianGrid stroke="#3A2F22" strokeDasharray="2 2" />
              <XAxis dataKey="tier" tick={{ fill: '#E8DFCE', fontSize: 11 }} stroke="#3A2F22" />
              <YAxis domain={[0, 75]} tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#3A2F22" />
              <Tooltip contentStyle={{ background: '#1A1511', border: '1px solid #3A2F22', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#8A7F6E' }} />
              <Bar dataKey="max" fill="#F5B947" name="Max" />
              <Bar dataKey="avg" fill="#E8934A" name="Avg" />
              <Bar dataKey="min" fill="#8A7F6E" name="Min" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-12">
        <CatalystTimeline rows={rows} />
      </div>

      {/* Bubble flags */}
      <section>
        <div className="flex items-baseline justify-between mb-4 border-b border-border pb-2">
          <h3 className="font-serif text-2xl font-semibold">
            <span className="text-red">✕</span> Bubble Flags
          </h3>
          <span className="font-mono text-[10px] uppercase text-muted tracking-wider">
            Credit stretch + mono-employer + inventory overhang
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bubble5.map((r, i) => <BubbleCard key={r.id} row={r} rank={i + 1} />)}
        </div>
      </section>
    </div>
  );
}
