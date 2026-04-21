import { useState, useMemo } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Cell, Tooltip } from 'recharts';
import { MapPin, Zap, Building2, FileText } from 'lucide-react';
import { signalBand, formatPsf } from '../lib/scoring';
import SourceTooltip, { ConfidenceBadge } from './SourceTooltip';
import PeerComparison from './PeerComparison';

const BAND_COLORS = { alpha: '#F5B947', saffron: '#E8934A', blue: '#6B8FB0', muted: '#8A7F6E', red: '#D63A2F' };

export default function CityDeepDive({ rows }) {
  const cities = useMemo(() => {
    const map = {};
    rows.forEach(r => {
      if (!map[r.city]) map[r.city] = [];
      map[r.city].push(r);
    });
    return Object.keys(map).sort();
  }, [rows]);

  const [city, setCity] = useState('Hyderabad');
  const [selectedMM, setSelectedMM] = useState(null);

  const cityRows = rows.filter(r => r.city === city).sort((a, b) => b.score - a.score);
  const focus = selectedMM ? cityRows.find(r => r.id === selectedMM) : cityRows[0];

  const radarData = focus ? [
    { sub: 'Infra', value: focus.infra_momentum },
    { sub: 'Emp Div', value: focus.employment_diversity },
    { sub: 'Comfort', value: focus.comfort_index },
    { sub: 'Afford', value: focus.affordability_headroom },
    { sub: 'Catalyst', value: focus.new_economy_catalyst },
    { sub: 'Base Rate', value: focus.historical_base_rate },
  ] : [];

  const band = focus ? signalBand(focus.score) : null;

  const selectPeer = (peer) => {
    const c = cities.find(x => x === peer.city);
    if (c) {
      setCity(c);
      setSelectedMM(peer.id);
    }
  };

  return (
    <div className="fade-up">
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">III. City Deep Dive</span>
          <span className="font-mono text-[10px] text-muted">{cities.length} cities · {rows.length} markets</span>
        </div>
        <h2 className="font-serif text-3xl font-semibold leading-tight">
          Zoom into any market. Hover any number to see its source.
        </h2>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-6 pb-4 border-b border-border">
        {cities.map(c => (
          <button key={c} onClick={() => { setCity(c); setSelectedMM(null); }}
            className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors
              ${city === c ? 'bg-saffron text-bg border-saffron font-semibold' : 'border-border text-muted hover:text-ink'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-saffron" />
            <h3 className="font-serif text-lg font-semibold">{city}</h3>
            <span className="font-mono text-[10px] text-muted">· {cityRows.length} markets</span>
          </div>
          <div className="space-y-1.5">
            {cityRows.map(r => {
              const isFocus = focus && r.id === focus.id;
              const rb = signalBand(r.score);
              return (
                <button key={r.id} onClick={() => setSelectedMM(r.id)}
                  className={`w-full text-left p-3 border transition-all
                    ${isFocus ? 'border-saffron bg-saffron/5' : 'border-border bg-card hover:border-border/80'}`}>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-medium text-sm truncate">{r.micro_market}</span>
                    <span className="font-mono text-sm font-bold tabular" style={{ color: BAND_COLORS[rb.color] }}>
                      {r.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[10px] text-muted">
                    <span>{formatPsf(r.price_psf_inr)}</span>
                    <span>·</span>
                    <span className="text-alpha">{r.cagr_5y_pct}% 5y</span>
                    <span>·</span>
                    <span>{r.catalyst_tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-5">
          {focus && (
            <>
              <div className="bg-card border border-border p-6">
                <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1 flex items-center gap-2">
                      <span>Tier {focus.tier} · {focus.state} · {focus.catalyst_tag}</span>
                      <ConfidenceBadge confidence={focus.overall_confidence === 'high' ? 'measured' : focus.overall_confidence === 'medium' ? 'interpolated' : 'estimated'} />
                    </div>
                    <h3 className="font-serif text-3xl font-semibold leading-tight">{focus.micro_market}</h3>
                    <p className="font-mono text-xs text-muted mt-1">{focus.city}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono text-[10px] uppercase text-muted">BHOOMI</div>
                    <div className="font-mono text-4xl font-bold tabular" style={{ color: BAND_COLORS[band.color] }}>
                      {focus.score.toFixed(1)}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: BAND_COLORS[band.color] }}>
                      {band.label}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-border">
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-muted">Price /sqft</div>
                    <SourceTooltip marketId={focus.id} field="price_psf_inr">
                      <div className="font-serif text-xl font-semibold tabular mt-0.5">{formatPsf(focus.price_psf_inr)}</div>
                    </SourceTooltip>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-muted">5y CAGR</div>
                    <SourceTooltip marketId={focus.id} field="cagr_5y_pct">
                      <div className="font-serif text-xl font-semibold tabular text-alpha mt-0.5">{focus.cagr_5y_pct}%</div>
                    </SourceTooltip>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-muted">Unsold (mo)</div>
                    <div className={`font-serif text-xl font-semibold tabular mt-0.5 ${focus.unsold_months >= 20 ? 'text-red' : focus.unsold_months <= 10 ? 'text-green' : 'text-ink'}`}>
                      {focus.unsold_months}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-muted">RERA lapsed</div>
                    <div className={`font-serif text-xl font-semibold tabular mt-0.5 ${focus.lapsed_pct >= 8 ? 'text-red' : 'text-ink'}`}>
                      {focus.lapsed_pct}%
                    </div>
                  </div>
                </div>
                <div className="pt-4 text-sm text-ink/90 leading-relaxed">
                  <Zap className="w-3.5 h-3.5 text-alpha inline mr-1" />
                  {focus.notes}
                </div>
                {focus.rera_note && (
                  <div className="mt-3 pt-3 border-t border-border flex items-start gap-2 text-xs text-muted">
                    <FileText className="w-3 h-3 shrink-0 mt-0.5 text-saffron" />
                    <span><span className="text-saffron font-mono uppercase tracking-wider">RERA:</span> {focus.rera_note}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-card border border-border p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">Sub-Score Radar</div>
                  <ResponsiveContainer width="100%" height={260}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#3A2F22" />
                      <PolarAngleAxis dataKey="sub" tick={{ fill: '#E8DFCE', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#8A7F6E', fontSize: 9 }} stroke="#3A2F22" />
                      <Radar name="score" dataKey="value" stroke="#E8934A" fill="#E8934A" fillOpacity={0.35} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-card border border-border p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">Active Infrastructure</div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Building2 className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[9px] uppercase text-muted tracking-wider">Lead Catalyst</div>
                        <div className="text-sm font-medium">{focus.top_infra_1}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Building2 className="w-3.5 h-3.5 text-saffron shrink-0 mt-0.5" />
                      <div>
                        <div className="font-mono text-[9px] uppercase text-muted tracking-wider">Supporting</div>
                        <div className="text-sm font-medium">{focus.top_infra_2}</div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="font-mono text-[9px] uppercase text-muted tracking-wider mb-2">Infra Momentum</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-border overflow-hidden">
                          <div className="h-full bg-saffron" style={{ width: `${focus.infra_momentum}%` }}></div>
                        </div>
                        <SourceTooltip marketId={focus.id} field="infra_momentum">
                          <span className="font-mono text-sm tabular font-bold">{focus.infra_momentum}</span>
                        </SourceTooltip>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-border">
                      <div className="font-mono text-[9px] uppercase text-muted tracking-wider mb-2">Dominant Employer</div>
                      <div className="text-sm">{focus.dominant_employer}</div>
                    </div>
                  </div>
                </div>
              </div>

              <PeerComparison row={focus} rows={rows} onSelect={selectPeer} />

              <div className="bg-card border border-border p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
                  BHOOMI Across {city} Micro-Markets
                </div>
                <ResponsiveContainer width="100%" height={Math.max(180, cityRows.length * 32)}>
                  <BarChart data={cityRows} layout="vertical" margin={{ left: 0, right: 40 }}>
                    <XAxis type="number" domain={[0, 80]} tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} stroke="#3A2F22" />
                    <YAxis type="category" dataKey="micro_market" width={160} tick={{ fill: '#E8DFCE', fontSize: 10 }} stroke="#3A2F22" />
                    <Tooltip cursor={{ fill: 'rgba(232,147,74,0.08)' }}
                      contentStyle={{ background: '#1A1511', border: '1px solid #3A2F22', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                    <Bar dataKey="score" radius={[0, 2, 2, 0]}>
                      {cityRows.map((r, i) => (
                        <Cell key={i} fill={BAND_COLORS[signalBand(r.score).color]} fillOpacity={r.id === focus.id ? 1 : 0.55} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
