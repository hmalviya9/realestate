import { DEFAULT_SCENARIO, STRESS_PRESET, isDefaultScenario, isStressPreset } from '../lib/scoring';
import { Sliders, RotateCcw, AlertTriangle } from 'lucide-react';

const CONTROLS = [
  { key: 'it_shock',       label: 'IT employment shock',    min: -50, max: 20,  step: 5, unit: '%',
    desc: 'Negative = AI absorption / contraction. Positive = continued expansion.' },
  { key: 'dc_boom',        label: 'Data center boom',       min: 0,   max: 40,  step: 5, unit: '%',
    desc: 'Hyperscaler CapEx uplift. Benefits DC-tagged markets.' },
  { key: 'spiritual_boom', label: 'Spiritual economy',      min: 0,   max: 50,  step: 5, unit: '%',
    desc: 'Tourism footfall + state infra push. Benefits spiritual corridors.' },
  { key: 'mfg_boom',       label: 'Manufacturing / PLI',    min: 0,   max: 40,  step: 5, unit: '%',
    desc: 'China+1 + PLI schemes. Benefits mfg-tagged markets.' },
  { key: 'content_boom',   label: 'Content / creator',      min: 0,   max: 30,  step: 5, unit: '%',
    desc: 'Remote-first migration to lifestyle geographies.' },
  { key: 'rate_cut',       label: 'RBI rate move',          min: -2,  max: 2,   step: 0.25, unit: ' pp',
    desc: 'Rate cut eases affordability; rate hike tightens it.' },
];

const PRESETS = [
  { name: 'Base case',          scenario: DEFAULT_SCENARIO, color: 'muted' },
  { name: 'IT −30% stress',     scenario: STRESS_PRESET,    color: 'red' },
  { name: 'AI super-cycle',     scenario: { it_shock: -20, dc_boom: 35, spiritual_boom: 10, mfg_boom: 15, content_boom: 15, rate_cut: 0.5 }, color: 'alpha' },
  { name: 'Dharma boom',        scenario: { it_shock: -10, dc_boom: 10, spiritual_boom: 40, mfg_boom: 10, content_boom: 0, rate_cut: 0 }, color: 'saffron' },
  { name: 'China+1 acceleration', scenario: { it_shock: -15, dc_boom: 15, spiritual_boom: 10, mfg_boom: 35, content_boom: 5, rate_cut: 0.5 }, color: 'green' },
];

const COLORS = { alpha:'#F5B947', saffron:'#E8934A', red:'#D63A2F', green:'#6FA867', muted:'#8A7F6E' };

export default function ScenarioBuilder({ scenario, setScenario }) {
  const active = PRESETS.find(p => JSON.stringify(p.scenario) === JSON.stringify(scenario));

  return (
    <div className="bg-card border border-border p-5 md:p-6">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sliders className="w-3.5 h-3.5 text-saffron" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Scenario Builder</span>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-semibold">Set your own macro. Watch the map re-rank.</h3>
        </div>
        <button onClick={() => setScenario(DEFAULT_SCENARIO)}
          className="flex items-center gap-1.5 px-3 py-1.5 border border-border text-muted hover:text-red font-mono text-[10px] uppercase tracking-wider">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2 mb-6">
        {PRESETS.map(p => {
          const isActive = JSON.stringify(p.scenario) === JSON.stringify(scenario);
          return (
            <button key={p.name} onClick={() => setScenario(p.scenario)}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-colors ${isActive ? '' : 'hover:text-ink'}`}
              style={{
                color: isActive ? '#0D0B08' : COLORS[p.color],
                borderColor: COLORS[p.color],
                background: isActive ? COLORS[p.color] : 'transparent',
              }}>
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
        {CONTROLS.map(c => (
          <div key={c.key}>
            <div className="flex items-baseline justify-between mb-1.5">
              <label className="font-mono text-[11px] uppercase tracking-wider text-ink font-medium">{c.label}</label>
              <span className={`font-mono text-sm tabular font-bold ${scenario[c.key] > 0 ? 'text-alpha' : scenario[c.key] < 0 ? 'text-red' : 'text-muted'}`}>
                {scenario[c.key] > 0 ? '+' : ''}{scenario[c.key]}{c.unit}
              </span>
            </div>
            <input type="range" min={c.min} max={c.max} step={c.step} value={scenario[c.key]}
              onChange={e => setScenario({ ...scenario, [c.key]: Number(e.target.value) })}
              className="w-full accent-saffron" />
            <div className="flex justify-between font-mono text-[9px] text-muted mt-0.5">
              <span>{c.min}{c.unit}</span>
              <span className="text-[9px] text-muted/70">{c.desc}</span>
              <span>+{c.max}{c.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {!isDefaultScenario(scenario) && (
        <div className="mt-6 pt-4 border-t border-border flex items-start gap-2">
          <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${active ? `text-${active.color}` : 'text-saffron'}`} style={{ color: active ? COLORS[active.color] : COLORS.saffron }} />
          <div className="text-xs text-ink/80">
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: active ? COLORS[active.color] : COLORS.saffron }}>
              {active ? active.name : 'CUSTOM SCENARIO'}
            </span>
            <span className="ml-2">— All 82 markets re-ranked live. See impact on dashboard and screener.</span>
          </div>
        </div>
      )}
    </div>
  );
}
