export default function Ticker({ rows, stress }) {
  const scored = [...rows].sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 10);
  const bottom = scored.slice(-6).reverse();
  const items = [
    ...top.map(r => ({ ...r, kind: 'up' })),
    ...bottom.map(r => ({ ...r, kind: 'down' })),
  ];
  // double the items for seamless loop
  const ticker = [...items, ...items];

  return (
    <div className="relative z-10 border-b border-border bg-card/40 overflow-hidden">
      <div className="flex">
        <div className="shrink-0 px-4 py-2 border-r border-border bg-card flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-saffron pulse-dot"></span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-saffron">Live Score</span>
        </div>
        <div className="flex-1 overflow-hidden relative">
          <div className="ticker-track flex whitespace-nowrap py-2">
            {ticker.map((r, i) => (
              <div key={i} className="flex items-center gap-2 px-5 font-mono text-xs border-r border-border/50">
                <span className={`font-semibold ${r.kind === 'up' ? 'text-alpha' : 'text-red'}`}>
                  {r.kind === 'up' ? '▲' : '▼'}
                </span>
                <span className="text-muted">{r.city}</span>
                <span className="text-ink">{r.micro_market}</span>
                <span className={`tabular font-bold ${r.kind === 'up' ? 'text-alpha' : 'text-red'}`}>
                  {r.score.toFixed(1)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
