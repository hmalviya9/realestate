import { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';
import { signalBand, formatPsf } from '../lib/scoring';

const COLUMNS = [
  { key: 'score',                  label: 'BHOOMI',   align: 'right', format: v => v.toFixed(1) },
  { key: 'tier',                   label: 'T',        align: 'center' },
  { key: 'micro_market',           label: 'Market',   align: 'left' },
  { key: 'city',                   label: 'City',     align: 'left' },
  { key: 'catalyst_tag',           label: 'Catalyst', align: 'left' },
  { key: 'price_psf_inr',          label: '₹/sqft',   align: 'right', format: formatPsf },
  { key: 'cagr_5y_pct',            label: '5y',       align: 'right', format: v => `${v}%` },
  { key: 'infra_momentum',         label: 'Infra',    align: 'right' },
  { key: 'employment_diversity',   label: 'Emp',      align: 'right' },
  { key: 'comfort_index',          label: 'Cmft',     align: 'right' },
  { key: 'affordability_headroom', label: 'Afd',      align: 'right' },
  { key: 'new_economy_catalyst',   label: 'Cat',      align: 'right' },
  { key: 'historical_base_rate',   label: 'Base',     align: 'right' },
  { key: 'credit_bubble_risk',     label: 'Risk',     align: 'right' },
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

export default function Screener({ rows, stress }) {
  const [query, setQuery] = useState('');
  const [minScore, setMinScore] = useState(0);
  const [tier, setTier] = useState('all');
  const [tagFilter, setTagFilter] = useState([]);
  const [sortKey, setSortKey] = useState('score');
  const [sortDir, setSortDir] = useState('desc');

  const filtered = useMemo(() => {
    let r = rows.filter(x => x.score >= minScore);
    if (tier !== 'all') r = r.filter(x => x.tier === Number(tier));
    if (tagFilter.length) r = r.filter(x => tagFilter.includes(x.catalyst_tag));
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
  }, [rows, query, minScore, tier, tagFilter, sortKey, sortDir]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };
  const toggleTag = (t) => setTagFilter(f => f.includes(t) ? f.filter(x => x !== t) : [...f, t]);
  const reset = () => { setQuery(''); setMinScore(0); setTier('all'); setTagFilter([]); };

  return (
    <div className="fade-up">
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">II. Screener</span>
          <span className="font-mono text-[10px] text-muted">{filtered.length} of {rows.length} markets</span>
        </div>
        <h2 className="font-serif text-3xl font-semibold leading-tight">
          Filter the full universe. Sort any sub-score. Export your shortlist.
        </h2>
      </div>

      {/* Filter rail */}
      <div className="bg-card border border-border p-4 mb-4 space-y-4">
        {/* Search + tier + reset */}
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-[220px] relative">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search city, micro-market, employer…"
              className="w-full bg-bg border border-border text-ink placeholder-muted pl-10 pr-3 py-2.5 font-mono text-xs focus:border-saffron outline-none"
            />
          </div>
          <div className="flex items-center gap-1 border border-border bg-bg">
            {['all', 1, 2, 3].map(t => (
              <button key={t} onClick={() => setTier(t)}
                className={`px-3 py-2 font-mono text-[11px] uppercase tracking-wider ${tier === t ? 'bg-saffron text-bg font-semibold' : 'text-muted hover:text-ink'}`}>
                {t === 'all' ? 'All Tiers' : `T${t}`}
              </button>
            ))}
          </div>
          <button onClick={reset} className="flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-muted hover:text-red border border-border">
            <X className="w-3 h-3" /> Reset
          </button>
        </div>

        {/* Min score slider + tag chips */}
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

      {/* Table */}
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
            {filtered.map((r, i) => (
              <tr key={r.id} className="border-b border-border/50 hover:bg-bg/40 transition-colors">
                <td className="px-3 py-2.5 text-right"><ScoreCell value={r.score} /></td>
                <td className="px-3 py-2.5 text-center font-mono text-muted">T{r.tier}</td>
                <td className="px-3 py-2.5 font-medium">{r.micro_market}</td>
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
                <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.historical_base_rate} color="#8A7F6E" /></td>
                <td className="px-3 py-2.5 min-w-[90px]"><MiniBar value={r.credit_bubble_risk} color="#D63A2F" /></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={COLUMNS.length} className="py-10 text-center text-muted font-mono text-xs">No markets match your filter. Try widening it.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 font-mono text-[10px] text-muted flex flex-wrap gap-4">
        <span>Click any column header to sort.</span>
        <span>Sub-scores are 0-100 normalized.</span>
        <span className="text-saffron">Bar colors: amber=infra/catalyst, green=emp-div/afford, blue=comfort, red=risk.</span>
      </div>
    </div>
  );
}
