import { findPeers, signalBand, formatPsf } from '../lib/scoring';
import { Users, ArrowRight } from 'lucide-react';

const BAND_COLORS = { alpha:'#F5B947', saffron:'#E8934A', blue:'#6B8FB0', muted:'#8A7F6E', red:'#D63A2F' };

export default function PeerComparison({ row, rows, onSelect }) {
  const peers = findPeers(row, rows, 5);

  return (
    <div className="bg-card border border-border p-5">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-3.5 h-3.5 text-saffron" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Peer Markets</span>
      </div>
      <h4 className="font-serif text-base font-semibold mb-1">
        Looks like <span className="text-saffron italic">{row.micro_market}</span> today:
      </h4>
      <p className="font-mono text-[10px] text-muted mb-4">
        5 markets closest by sub-score vector. Study their trajectory to model yours.
      </p>
      <div className="space-y-2">
        {peers.map(p => {
          const b = signalBand(p.score || p.bhoomi_score);
          return (
            <button key={p.id} onClick={() => onSelect && onSelect(p)}
              className="w-full flex items-center justify-between gap-3 p-3 bg-bg border border-border hover:border-saffron/50 text-left transition-colors group">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-sm truncate">{p.micro_market}</div>
                <div className="font-mono text-[10px] text-muted mt-0.5">
                  {p.city} · T{p.tier} · {p.catalyst_tag} · {formatPsf(p.price_psf_inr)}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="font-mono text-[9px] uppercase text-muted tracking-wider">Similarity</div>
                  <div className="font-mono text-sm font-bold tabular text-saffron">{p.similarity}%</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[9px] uppercase text-muted tracking-wider">BHOOMI</div>
                  <div className="font-mono text-sm font-bold tabular" style={{ color: BAND_COLORS[b.color] }}>
                    {(p.score || p.bhoomi_score).toFixed(1)}
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:text-saffron transition-colors" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
