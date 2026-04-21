import { useState, useMemo } from 'react';
import { Search, X, Sparkles, Download } from 'lucide-react';
import { signalBand, formatPsf } from '../lib/scoring';
import { ConfidenceBadge } from './SourceTooltip';

const COLUMNS = [
  { key: 'score',                  label: 'BHOOMI',   align: 'right' },
  { key: 'tier',                   label: 'T',        align: 'center' },
  { key: 'micro_market',           label: 'Market',   align: 'left' },
  { key: 'city',                   label: 'City',     align: 'left' },
  { key: 'catalyst_tag',           label: 'Catalyst', align: 'left' },
  { key: 'price_psf_inr',          label: '₹/sqft',   align: 'right' },
  { key: 'cagr_5y_pct',            label: '5y',       align: 'right' },
  { key: 'infra_momentum',         label: 'Infra',    align: 'right' },
  { key: 'employment_diversity',   label: 'Emp',      align: 'right' },
  { key: 'comfort_index',          label: 'Cmft',     align: 'right' },
  { key: 'affordability_headroom', label: 'Afd',      align: 'right' },
  { key: 'new_economy_catalyst',   label: 'Cat',      align: 'right' },
  { key: 'credit_bubble_risk',     label: 'Risk',     align: 'right' },
  { key: 'unsold_months',          label: 'Inv (mo)', align: 'right' },
  { key: 'lapsed_pct',             label: 'Laps %',   align: 'right' },
  { key: 'overall_confidence',     label: 'Conf',     align: 'center' },
];

const TAGS = ['DC', 'Spiritual', 'Content', 'Offline', 'IT', 'GCC', 'Manufacturing', 'Mixed'];

function MiniBar({ value, color = '#E8934A' }) {
  return (
    <div className="inline-flex items-center gap-1.5 w-full">
      <div className="flex-1 h-1 bg-border rounded-sm overflow-hidden">
        <div className="h-full" style={{ width: `${value}%`, background: color }}></div>
      </div>
      <span className="font-mono text-[11px] tabular w-7 text-right shrink-0">{value}</span>
    </div>
  );
}

function ScoreCell({ value }) {
  const band = signalBand(value);
  const colors = { alpha: '#F5B947', saffron: '#E8934A', blue: '#6B8FB0', muted: '#8A7F6E', red: '#D63A2F' };
  return (
    <div className="flex items-center justify-end gap-2">
      <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: colors[band.color] }}>
        {band.label}
      </span>
      <span className="font-mono text-sm font-bold tabular" style={{ color: colors[band.color] }}>
        {value.toFixed(1)}
      </span>
    </div>
  );
}

export default function Screener({ rows, profile }) {
  const [query, setQuery] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [tier, setTier] = useState('all');
  const [tagFilter, setTagFilter] = useState(profile ? profile.match_tags : []);
  const [sortKey, setSortKey] = useState('score');
  const [sortDir, setSortDir] = useState('desc');
  const [profileMatchOnly, setProfileMatchOnly] = useState(false);

  const filtered = useMemo(() => {
    let r = rows.filter(x => x.score >= minScore);
    if (tier !== 'all') r = r.filter(x => x.tier === Number(tier));
    if (tagFilter.length) r = r.filter(x => tagFilter.includes(x.catalyst_tag));
    if (profileMatchOnly && profile) {
      r = r.filter(x => profile.match_tags.includes(x.catalyst_tag) || profile.signature_markets.includes(x.id));
    }
    if (query) {
      const q = query.toLowerCase();
      r = r.filter(x =>
        x.city.toLowerCase().includes(q) ||
        x.micro_market.toLowerCase().includes(q) ||
        x.state.toLowerCase().includes(q) ||
        (x.dominant_employer || '').toLowerCase().includes(q)
      );
    }
    r.sort((a, b) => {
      const va = a[sortKey]; const vb = b[sortKey];
      if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return sortDir === 'asc' ? va - vb : vb - va;
    });
    return r;
  }, [rows, query, minScore, tier, tagFilter, sortKey, sortDir, profileMatchOnly, profile]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };
  const toggleTag = (t) => setTagFilter(f => f.includes(t) ? f.filter(x => x !== t) : [...f, t]);
  const reset = () => { setQuery(''); setMinScore(0); setTier('all'); setTagFilter([]); setProfileMatchOnly(false); };

  const exportCSV = () => {
    const headers = ['Rank','BHOOMI','Tier','Market','City','State','Catalyst','₹/sqft','5y CAGR','Infra','EmpDiv','Comfort','Afford','CatScore','Risk','UnsoldMonths','LapsedPct','Confidence','TopInfra1','Employer'];
    const rowsCsv = filtered.map((r, i) => [
      i + 1, r.score, r.tier, r.micro_market, r.city, r.state, r.catalyst_tag,
      r.price_psf_inr, r.cagr_5y_pct, r.infra_momentum, r.employment_diversity,
      r.comfort_index, r.affordability_headroom, r.new_economy_catalyst,
      r.credit_bubble_risk, r.unsold_months, r.lapsed_pct, r.overall_confidence,
      `"${r.top_infra_1}"`, `"${r.dominant_employer}"`
    ].join(','));
    const csv = [headers.join(','), ...rowsCsv].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `bhoomi_shortlist_${Date.now()}.csv`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="fade-up">
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">II. Screener</span>
          <span className="font-mono text-[10px] text-muted">{filtered.length} of {rows.length} markets</span>
          {profile && (
            <span className="ml-auto font-mono text-[10px] text-saffron flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Pre-filtered for {profile.name}
            </span>
          )}
        </div>
        <h2 className="font-serif text-3xl font-semibold leading-tight">
          Filter the full universe. Every cell is sourced. Export your shortlist.
        </h2>
      </div>

      <div className="bg-card border border-border p-4 mb-4 space-y-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-[220px] relative">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search city, micro-market, employer…"
              className="w-full bg-bg border border-border text-ink placeholder-muted pl-10 pr-3 py-2.5 font-mono text-xs focus:border-saffron outline-none" />
          </div>
          <div className="flex items-center gap-1 border border-border bg-bg">
            {['all', 1, 2, 3].map(t => (
              <button key={t} onClick={() => setTier(t)}
                className={`px-3 py-2 font-mono text-[11px] uppercase tracking-wider ${tier === t ? 'bg-saffron text-bg font-semibold' : 'text-muted hover:text-ink'}`}>
                {t === 'all' ? 'All Tiers' : `T${t}`}
              </button>
            ))}
          </div>
          {profile && (
            <button onClick={() => setProfileMatchOnly(!profileMatchOnly)}
              className={`flex items-center gap-1.5 px-3 py-2 border font-mono text-[11px] uppercase tracking-wider
                ${profileMatchOnly ? 'border-saffron bg-saffron/10 text-saffron' : 'border-border text-muted hover:text-ink'}`}>
              <Sparkles className="w-3 h-3" />
              {profileMatchOnly ? 'Match only' : 'My matches'}
            </button>
          )}
          <button onClick={exportCSV}
            className="flex items-center gap-1.5 px-3 py-2 border border-border text-muted hover:text-saffron font-mono text-[11px] uppercase tracking-wider">
            <Download className="w-3 h-3" /> CSV
          </button>
          <button onClick={reset} className="flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-red border border-border">
            <X className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-3 min-w-[200px]">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted whitespace-nowrap">Min Score</span>
            <input type="range" min="0" max="80" value={minScore} onChange={e => setMinScore(Number(e.target.value))}
              className="flex-1 accent-saffron" />
            <span className="font-mono text-xs tabular text-saffron w-8 text-right">{minScore}</span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {TAGS.map(t => (
              <button key={t} onClick={() => toggleTag(t)}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border transition-colors
                  ${tagFilter.includes(t) ? 'border-saffron bg-saffron/10 text-saffron' : 'border-border text-muted hover:text-ink'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border bg-bg/50">
              {COLUMNS.map(c => (
                <th key={c.key} onClick={() => toggleSort(c.key)}
                  className={`px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted cursor-pointer hover:text-saffron select-none
                    text-${c.align} ${sortKey === c.key ? 'text-saffron' : ''}`}>
                  <span className="inline-flex items-center gap-1">
                    {c.label}
                    {sortKey === c.key && (sortDir === 'desc' ? '▼' : '▲')}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => {
              const isMatch = profile && (profile.match_tags.includes(r.catalyst_tag) || profile.signature_markets.includes(r.id));
              return (
                <tr key={r.id} className={`border-b border-border/50 hover:bg-bg/40 transition-colors ${isMatch ? 'bg-saffron/[0.03]' : ''}`}>
                  <td className="px-3 py-2.5 text-right"><ScoreCell value={r.score} /></td>
                  <td className="px-3 py-2.5 text-center font-mono text-muted">T{r.tier}</td>
                  <td className="px-3 py-2.5 font-medium">
                    {isMatch && <span className="text-saffron mr-1">◆</span>}
                    {r.micro_market}
                  </td>
                  <td className="px-3 py-2.5 text-muted">{r.city}</td>
                  <td className="px-3 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-bg border border-border">
                      {r.catalyst_tag}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono tabular">{formatPsf(r.price_psf_inr)}</td>
                  <td className="px-3 py-2.5 text-right font-mono tabular text-alpha">{r.cagr_5y_pct}%</td>
                  <td className="px-3 py-2.5 min-w-[110px]"><MiniBar value={r.infra_momentum} color="#E8934A" /></td>
                  <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.employment_diversity} color="#6FA867" /></td>
                  <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.comfort_index} color="#6B8FB0" /></td>
                  <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.affordability_headroom} color="#6FA867" /></td>
                  <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.new_economy_catalyst} color="#F5B947" /></td>
                  <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.credit_bubble_risk} color="#D63A2F" /></td>
                  <td className={`px-3 py-2.5 text-right font-mono tabular ${r.unsold_months >= 20 ? 'text-red' : r.unsold_months <= 10 ? 'text-green' : 'text-ink'}`}>
                    {r.unsold_months}
                  </td>
                  <td className={`px-3 py-2.5 text-right font-mono tabular ${r.lapsed_pct >= 8 ? 'text-red' : 'text-ink'}`}>
                    {r.lapsed_pct}%
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <ConfidenceBadge confidence={r.overall_confidence === 'high' ? 'measured' : r.overall_confidence === 'medium' ? 'interpolated' : 'estimated'} />
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={COLUMNS.length} className="py-10 text-center text-muted font-mono text-xs">No markets match your filter. Try widening it.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 font-mono text-[10px] text-muted flex flex-wrap gap-4">
        <span>◆ = match for your profile</span>
        <span>Inv (mo) = months of unsold inventory (RERA-sourced)</span>
        <span>Laps % = share of lapsed/insolvent projects in catchment</span>
        <span className="text-saffron">Conf badge: hover the Methodology tab for confidence tier logic</span>
      </div>
    </div>
  );
}
