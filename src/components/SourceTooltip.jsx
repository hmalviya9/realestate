import { useState } from 'react';
import { Info, Check, HelpCircle, AlertCircle } from 'lucide-react';
import sources from '../data/sources.json';
import { getFieldConfidence } from '../lib/scoring';

const CONFIDENCE_META = {
  measured:     { icon: Check,       color: 'green',   label: 'MEASURED',     desc: 'Value from a named public source' },
  interpolated: { icon: HelpCircle,  color: 'saffron', label: 'INTERPOLATED', desc: 'City-level value adjusted for micro-market' },
  estimated:    { icon: AlertCircle, color: 'muted',   label: 'ESTIMATED',    desc: 'Analyst judgment; pending recalibration' },
};

const COLORS = { green: '#6FA867', saffron: '#E8934A', muted: '#8A7F6E' };

export default function SourceTooltip({ marketId, field, children, side = 'top' }) {
  const [show, setShow] = useState(false);
  const meta = getFieldConfidence(marketId, field);
  const src = sources[meta.src] || { name: 'Unknown', url: null, date: '' };
  const conf = CONFIDENCE_META[meta.conf] || CONFIDENCE_META.estimated;
  const Icon = conf.icon;

  return (
    <span className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}>
      <span className="inline-flex items-center gap-1 cursor-help border-b border-dotted border-muted/40">
        {children}
      </span>
      {show && (
        <span className={`absolute z-50 ${side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} left-1/2 -translate-x-1/2 w-72 p-3 bg-bg border border-border text-left shadow-xl alpha-edge`}>
          <span className="flex items-start gap-2 mb-2">
            <Icon className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: COLORS[conf.color] }} />
            <span className="flex-1">
              <span className="block font-mono text-[9px] uppercase tracking-wider font-bold" style={{ color: COLORS[conf.color] }}>
                {conf.label}
              </span>
              <span className="block font-mono text-[9px] text-muted mt-0.5">{conf.desc}</span>
            </span>
          </span>
          <span className="block border-t border-border pt-2 mt-2">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted mb-0.5">Source</span>
            <span className="block text-[11px] text-ink font-medium leading-snug">{src.name}</span>
            {src.date && <span className="block font-mono text-[9px] text-muted mt-0.5">Accessed {src.date}</span>}
            {src.url && (
              <a href={src.url} target="_blank" rel="noopener noreferrer"
                className="block mt-1 font-mono text-[10px] text-saffron hover:underline truncate">
                {src.url}
              </a>
            )}
          </span>
          {meta.note && (
            <span className="block border-t border-border pt-2 mt-2">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-muted mb-0.5">Note</span>
              <span className="block text-[11px] text-ink/80 leading-snug italic">{meta.note}</span>
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export function ConfidenceBadge({ confidence, size = 'sm' }) {
  const meta = CONFIDENCE_META[confidence] || CONFIDENCE_META.estimated;
  const Icon = meta.icon;
  const sz = size === 'sm' ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-1';
  return (
    <span className={`inline-flex items-center gap-1 font-mono uppercase tracking-wider border ${sz}`}
      style={{ color: COLORS[meta.color], borderColor: COLORS[meta.color] + '55' }}>
      <Icon className="w-2.5 h-2.5" />
      {meta.label}
    </span>
  );
}
