import { useMemo, useState } from 'react';
import timeline from '../data/catalyst_timeline.json';
import sources from '../data/sources.json';
import { Calendar, CheckCircle2, Zap, Clock } from 'lucide-react';

export default function CatalystTimeline({ rows }) {
  const [filter, setFilter] = useState('all'); // all | past | future
  const [hover, setHover] = useState(null);
  const now = new Date();

  const events = useMemo(() => {
    return timeline.map(e => {
      const [y, m] = e.date.split('-').map(Number);
      const d = new Date(y, m - 1, 1);
      return { ...e, dateObj: d, isPast: d <= now };
    }).sort((a, b) => a.dateObj - b.dateObj);
  }, [now]);

  const filtered = events.filter(e => {
    if (filter === 'past') return e.isPast;
    if (filter === 'future') return !e.isPast;
    return true;
  });

  // Derive range for the horizontal axis
  const years = Array.from(new Set(events.map(e => e.dateObj.getFullYear()))).sort();
  const minY = years[0], maxY = years[years.length - 1];
  const span = maxY - minY + 1;

  const posPct = (d) => ((d.getFullYear() + (d.getMonth() / 12)) - minY) / span * 100;
  const pastCount = events.filter(e => e.isPast).length;
  const futureCount = events.length - pastCount;

  const impactColor = (i) => i === '+++' ? '#F5B947' : i === '++' ? '#E8934A' : '#8A7F6E';
  const impactWidth = (i) => i === '+++' ? 4 : i === '++' ? 3 : 2;

  return (
    <div className="bg-card border border-border p-5 md:p-6">
      <div className="flex items-start justify-between flex-wrap gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-3.5 h-3.5 text-saffron" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Catalyst Timeline</span>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-semibold">When each infra catalyst lands</h3>
        </div>
        <div className="flex items-center gap-1 border border-border">
          {[['all','All'],['past',`Delivered · ${pastCount}`],['future',`Upcoming · ${futureCount}`]].map(([k,l]) => (
            <button key={k} onClick={() => setFilter(k)}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider ${filter === k ? 'bg-saffron text-bg font-semibold' : 'text-muted hover:text-ink'}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Year axis */}
      <div className="relative mb-4">
        <div className="flex justify-between font-mono text-[10px] text-muted border-b border-border pb-2">
          {years.map(y => (
            <div key={y} className="flex flex-col items-center">
              <span>{y}</span>
            </div>
          ))}
        </div>
        {/* Now marker */}
        <div className="absolute top-0 bottom-0 w-[1px] bg-saffron/60" style={{ left: `${posPct(now)}%` }}>
          <div className="absolute -top-2 -left-8 font-mono text-[9px] uppercase tracking-wider text-saffron whitespace-nowrap">NOW ▼</div>
        </div>
      </div>

      {/* Events as horizontal stacked rows */}
      <div className="relative space-y-2">
        {filtered.map((e, i) => {
          const left = posPct(e.dateObj);
          const dotSize = 8 + impactWidth(e.impact) * 2;
          return (
            <div key={i} className="relative h-8 group"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}>
              <div className="absolute inset-0 flex items-center">
                <div className="absolute h-[1px] bg-border/60" style={{ left: 0, right: 0 }}></div>
                <div className="absolute rounded-full border-2 z-10 transition-all group-hover:scale-125"
                  style={{
                    left: `calc(${left}% - ${dotSize/2}px)`,
                    width: dotSize, height: dotSize,
                    background: e.isPast ? impactColor(e.impact) : '#0D0B08',
                    borderColor: impactColor(e.impact),
                  }}></div>
                <div className={`absolute text-[10px] font-mono whitespace-nowrap max-w-[50%] truncate ${left > 50 ? 'text-right' : 'text-left'}`}
                  style={{
                    left: left > 50 ? 'auto' : `calc(${left}% + 10px)`,
                    right: left > 50 ? `calc(${100-left}% + 10px)` : 'auto',
                  }}>
                  <span className={e.isPast ? 'text-muted' : 'text-saffron'}>
                    {e.date} · {e.event}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center gap-5 font-mono text-[10px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-alpha"></span>
          Mega-catalyst (+++)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-saffron"></span>
          Major (++)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-muted"></span>
          Positive (+)
        </span>
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3 h-3 text-green" /> Filled = delivered
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="w-3 h-3 text-saffron" /> Outline = upcoming
        </span>
      </div>

      {/* Hover detail */}
      {hover !== null && filtered[hover] && (
        <div className="mt-4 p-4 bg-bg border border-saffron/40 alpha-edge">
          <div className="flex items-start gap-3">
            {filtered[hover].isPast
              ? <CheckCircle2 className="w-4 h-4 text-green shrink-0 mt-0.5" />
              : <Zap className="w-4 h-4 text-saffron shrink-0 mt-0.5" />}
            <div className="flex-1">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">
                {filtered[hover].date} · {filtered[hover].isPast ? 'DELIVERED' : 'UPCOMING'} · IMPACT {filtered[hover].impact}
              </div>
              <div className="font-serif text-base font-semibold">{filtered[hover].event}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {filtered[hover].market_ids.map(mid => {
                  const m = rows.find(r => r.id === mid);
                  return m ? (
                    <span key={mid} className="font-mono text-[10px] px-2 py-0.5 bg-card border border-border">
                      {m.micro_market}
                    </span>
                  ) : null;
                })}
              </div>
              {sources[filtered[hover].src] && (
                <div className="mt-2 font-mono text-[9px] uppercase tracking-wider text-muted">
                  Source: {sources[filtered[hover].src].name}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
