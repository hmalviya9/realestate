import { useState } from 'react';
import { CATALYSTS } from '../lib/content';
import { signalBand } from '../lib/scoring';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const ICONS = { DC: '▣', Spiritual: '☸', Content: '◈', Offline: '⬢', Manufacturing: '⚙' };

export default function CatalystRadar({ rows }) {
  const [active, setActive] = useState('Spiritual');
  const cat = CATALYSTS[active];
  const tagToCatalyst = { DC: 'DC', Spiritual: 'Spiritual', Content: 'Content', Offline: 'Offline', Manufacturing: 'Manufacturing' };
  const marketsInCatalyst = rows.filter(r => r.catalyst_tag === tagToCatalyst[active]);
  const bandColors = { alpha: '#F5B947', saffron: '#E8934A', blue: '#6B8FB0', muted: '#8A7F6E', red: '#D63A2F' };

  // Scatter: infra vs catalyst, bubble size = CAGR
  const scatterData = rows.map(r => ({
    x: r.infra_momentum,
    y: r.new_economy_catalyst,
    z: r.cagr_5y_pct * 2,
    name: r.micro_market,
    city: r.city,
    score: r.score,
    tag: r.catalyst_tag,
    color: r.catalyst_tag === tagToCatalyst[active] ? bandColors[signalBand(r.score).color] : '#3A2F22',
  }));

  return (
    <div className="fade-up">
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">IV. Catalyst Radar</span>
          <span className="font-mono text-[10px] text-muted">5 themes driving India's next decade</span>
        </div>
        <h2 className="font-serif text-3xl font-semibold leading-tight">
          These aren't price predictions. <span className="italic text-saffron">They're force vectors.</span>
        </h2>
      </div>

      {/* Catalyst switcher */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
        {Object.entries(CATALYSTS).map(([key, c]) => (
          <button key={key} onClick={() => setActive(key)}
            className={`p-4 border text-left transition-all
              ${active === key ? 'border-saffron bg-saffron/10' : 'border-border bg-card hover:border-border/80'}`}>
            <div className={`text-2xl mb-1 ${active === key ? 'text-saffron' : 'text-muted'}`}>{ICONS[key]}</div>
            <div className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${active === key ? 'text-saffron' : 'text-ink'}`}>
              {c.name}
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: thesis */}
        <div className="lg:col-span-2 bg-card border border-border p-6">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-saffron text-3xl leading-none">{ICONS[active]}</span>
            <h3 className="font-serif text-2xl font-semibold">{cat.name}</h3>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2">Thesis</div>
          <p className="text-sm text-ink/90 leading-relaxed">{cat.thesis}</p>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-3">
              Markets riding this ({marketsInCatalyst.length})
            </div>
            <div className="space-y-2">
              {marketsInCatalyst.sort((a, b) => b.score - a.score).map(r => {
                const b = signalBand(r.score);
                return (
                  <div key={r.id} className="flex items-center justify-between gap-3 py-2 border-b border-border/50">
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{r.micro_market}</div>
                      <div className="font-mono text-[10px] text-muted">{r.city} · {r.cagr_5y_pct}% CAGR</div>
                    </div>
                    <div className="font-mono text-sm font-bold tabular shrink-0" style={{ color: bandColors[b.color] }}>
                      {r.score.toFixed(1)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: scatter map */}
        <div className="lg:col-span-3 bg-card border border-border p-5">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2">
            Infrastructure × Catalyst Map
          </div>
          <div className="text-xs text-muted mb-4">
            X-axis: infra momentum · Y-axis: new-economy catalyst · Size: 5y CAGR · Highlighted: {cat.name}
          </div>
          <ResponsiveContainer width="100%" height={480}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 40, left: 20 }}>
              <CartesianGrid stroke="#3A2F22" strokeDasharray="2 2" />
              <XAxis type="number" dataKey="x" name="Infra" domain={[0, 100]}
                tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                stroke="#3A2F22"
                label={{ value: 'Infra Momentum →', position: 'insideBottom', offset: -10, fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <YAxis type="number" dataKey="y" name="Catalyst" domain={[0, 100]}
                tick={{ fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                stroke="#3A2F22"
                label={{ value: 'Catalyst ↑', angle: -90, position: 'insideLeft', fill: '#8A7F6E', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
              <ZAxis type="number" dataKey="z" range={[20, 280]} />
              <Tooltip
                cursor={{ strokeDasharray: '3 3', stroke: '#E8934A' }}
                contentStyle={{ background: '#1A1511', border: '1px solid #3A2F22', fontFamily: 'JetBrains Mono', fontSize: 11 }}
                formatter={(v, n, p) => n === 'Infra' ? [`${v} infra`, ''] : n === 'Catalyst' ? [`${v} catalyst`, ''] : [v, n]}
                labelFormatter={() => ''}
                content={({ payload }) => {
                  if (!payload || !payload[0]) return null;
                  const d = payload[0].payload;
                  return (
                    <div className="bg-card border border-border px-3 py-2 font-mono text-[11px]">
                      <div className="font-semibold text-ink">{d.name}</div>
                      <div className="text-muted">{d.city} · {d.tag}</div>
                      <div className="text-saffron mt-1">Score {d.score.toFixed(1)} · Infra {d.x} · Cat {d.y}</div>
                    </div>
                  );
                }}
              />
              <Scatter data={scatterData} fill="#E8934A">
                {scatterData.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={e.color === '#3A2F22' ? 0.3 : 0.9} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-between mt-3 font-mono text-[10px] text-muted">
            <span>Upper-right = ideal alpha quadrant (high infra + high catalyst)</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-saffron"></span>
              Highlighted catalyst
              <span className="w-2 h-2 rounded-full bg-border ml-2"></span>
              Other markets
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
