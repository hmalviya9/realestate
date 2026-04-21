import { AlertTriangle, User, Sparkles, RotateCcw } from 'lucide-react';
import { DEFAULT_SCENARIO, STRESS_PRESET, isDefaultScenario, isStressPreset } from '../lib/scoring';

const TABS = [
  { id: 'alpha',       label: 'ALPHA',       sub: 'Dashboard' },
  { id: 'screener',    label: 'SCREENER',    sub: '82 markets' },
  { id: 'city',        label: 'CITY',        sub: 'Deep dive' },
  { id: 'catalyst',    label: 'CATALYST',    sub: 'Radar' },
  { id: 'cases',       label: 'CASES',       sub: 'History' },
  { id: 'methodology', label: 'METHOD',      sub: 'Transparency' },
];

export default function Header({ tab, setTab, scenario, setScenario, profile, onResetProfile }) {
  const isDefault = isDefaultScenario(scenario);
  const isStress = isStressPreset(scenario);

  const scenarioColor = isDefault ? 'muted' : isStress ? 'red' : 'saffron';
  const scenarioLabel = isDefault ? 'BASE CASE' : isStress ? 'STRESS: IT −30%' : 'CUSTOM';
  const colorMap = { muted: 'border-border text-muted', red: 'border-red text-red red-edge', saffron: 'border-saffron text-saffron alpha-edge' };

  const toggleStress = () => setScenario(isStress ? DEFAULT_SCENARIO : STRESS_PRESET);

  return (
    <header className="relative z-20 border-b border-border bg-bg/95 backdrop-blur-sm sticky top-0">
      <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-end justify-between gap-6 flex-wrap">
        <div className="flex items-baseline gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight leading-none">
                BHARAT<span className="text-saffron">·</span>BHOOMI
              </h1>
              <span className="font-devanagari text-muted text-lg hidden md:inline">भूमि</span>
            </div>
            <p className="font-mono text-[10px] text-muted uppercase tracking-[0.2em] mt-1">
              Alpha Scanner · 82 Micro-Markets · 33 Sources · v2.0
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Profile badge */}
          {profile && (
            <div className="hidden md:flex items-center gap-2 px-3 py-2 border border-saffron/40 bg-saffron/5">
              <Sparkles className="w-3 h-3 text-saffron" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-saffron font-semibold">
                {profile.name.replace('The ', '')}
              </span>
              <button onClick={onResetProfile} title="Retake quiz"
                className="ml-1 text-muted hover:text-saffron">
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Scenario badge */}
          <button onClick={toggleStress}
            className={`flex items-center gap-2 px-4 py-2.5 border font-mono text-xs uppercase tracking-wider transition-all ${colorMap[scenarioColor]}`}>
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="font-semibold">{scenarioLabel}</span>
            <span className={`w-8 h-4 rounded-full border relative transition-all ${isStress ? 'border-red bg-red/20' : isDefault ? 'border-border bg-bg' : 'border-saffron bg-saffron/20'}`}>
              <span className={`absolute top-0.5 w-3 h-3 rounded-full transition-all
                ${isStress ? 'bg-red right-0.5' : isDefault ? 'bg-muted left-0.5' : 'bg-saffron right-0.5'}`}></span>
            </span>
          </button>
        </div>
      </div>

      <nav className="max-w-[1440px] mx-auto px-6 flex gap-0 overflow-x-auto border-t border-border">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`group relative px-5 py-3 text-left whitespace-nowrap transition-colors border-r border-border
              ${tab === t.id ? 'bg-card text-saffron' : 'text-muted hover:text-ink hover:bg-card/50'}`}>
            {tab === t.id && <span className="absolute top-0 left-0 right-0 h-[2px] bg-saffron"></span>}
            <div className="font-mono text-[11px] uppercase tracking-wider font-semibold">{t.label}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted">{t.sub}</div>
          </button>
        ))}
      </nav>
    </header>
  );
}
