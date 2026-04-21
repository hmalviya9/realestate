import { Zap, AlertTriangle } from 'lucide-react';

const TABS = [
  { id: 'alpha',       label: 'ALPHA',       sub: 'Dashboard' },
  { id: 'screener',    label: 'SCREENER',    sub: '82 markets' },
  { id: 'city',        label: 'CITY',        sub: 'Deep dive' },
  { id: 'catalyst',    label: 'CATALYST',    sub: 'Radar' },
  { id: 'cases',       label: 'CASES',       sub: 'History' },
  { id: 'methodology', label: 'METHOD',      sub: 'Transparency' },
];

export default function Header({ tab, setTab, stress, setStress }) {
  return (
    <header className="relative z-20 border-b border-border bg-bg/95 backdrop-blur-sm sticky top-0">
      {/* Top bar: wordmark + stress toggle */}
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
              Alpha Scanner · Indian Real Estate · 82 Micro-Markets
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-green pulse-dot"></span>
            <span>CALIB. APR 2026</span>
          </div>

          <button
            onClick={() => setStress(!stress)}
            className={`group relative flex items-center gap-2 px-4 py-2.5 border rounded-sm font-mono text-xs uppercase tracking-wider transition-all
              ${stress
                ? 'bg-red/15 border-red text-red red-edge'
                : 'bg-card border-border text-muted hover:border-saffron hover:text-saffron'
              }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="font-semibold">
              {stress ? 'STRESS: IT −30% ACTIVE' : 'STRESS TEST: OFF'}
            </span>
            <span className={`w-8 h-4 rounded-full border ${stress ? 'border-red bg-red/20' : 'border-border bg-bg'} relative transition-all`}>
              <span className={`absolute top-0.5 w-3 h-3 rounded-full transition-all ${stress ? 'bg-red right-0.5' : 'bg-muted left-0.5'}`}></span>
            </span>
          </button>
        </div>
      </div>

      {/* Tabs row */}
      <nav className="max-w-[1440px] mx-auto px-6 flex gap-0 overflow-x-auto border-t border-border">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`group relative px-5 py-3 text-left whitespace-nowrap transition-colors border-r border-border
              ${tab === t.id
                ? 'bg-card text-saffron'
                : 'text-muted hover:text-ink hover:bg-card/50'
              }`}
          >
            {tab === t.id && (
              <span className="absolute top-0 left-0 right-0 h-[2px] bg-saffron"></span>
            )}
            <div className="font-mono text-[11px] uppercase tracking-wider font-semibold">{t.label}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted">{t.sub}</div>
          </button>
        ))}
      </nav>
    </header>
  );
}
