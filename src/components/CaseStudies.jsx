import { useState } from 'react';
import { CASE_STUDIES } from '../lib/content';
import { BookOpen, TrendingUp, AlertTriangle } from 'lucide-react';

export default function CaseStudies() {
  const [idx, setIdx] = useState(0);
  const c = CASE_STUDIES[idx];

  return (
    <div className="fade-up">
      <div className="mb-6">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">V. Historical Case Studies</span>
          <span className="font-mono text-[10px] text-muted">{CASE_STUDIES.length} patterns · 16+ years of data</span>
        </div>
        <h2 className="font-serif text-3xl font-semibold leading-tight">
          Every alpha window that has ever opened in Indian real estate <span className="italic text-saffron">followed a pattern.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: case list */}
        <div className="lg:col-span-1 space-y-2">
          {CASE_STUDIES.map((cs, i) => (
            <button key={i} onClick={() => setIdx(i)}
              className={`w-full text-left p-4 border transition-all
                ${i === idx ? 'border-saffron bg-saffron/5' : 'border-border bg-card hover:border-border/80'}`}>
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted mb-1">Case {String(i + 1).padStart(2, '0')}</div>
              <div className="font-serif text-base font-semibold leading-tight mb-1">{cs.title}</div>
              <div className="font-mono text-[10px] text-muted italic">{cs.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Right: case detail */}
        <div className="lg:col-span-3 space-y-5">
          <div className="bg-card border border-border p-8">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron">Case {String(idx + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="font-serif text-4xl font-semibold leading-tight mb-2">{c.title}</h3>
            <p className="font-serif text-xl text-saffron italic mb-6">{c.subtitle}</p>

            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2">
                  <BookOpen className="w-3 h-3" /> The Arc
                </div>
                <p className="text-base text-ink/90 leading-relaxed">{c.arc}</p>
              </div>

              <div className="bg-bg/50 border border-border p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-saffron mb-2">
                  <TrendingUp className="w-3 h-3" /> The Lesson
                </div>
                <p className="text-base text-ink leading-relaxed font-medium">{c.lesson}</p>
              </div>

              <div className="border-t border-border pt-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2">
                  <AlertTriangle className="w-3 h-3" /> The Pattern
                </div>
                <div className="font-mono text-sm text-alpha leading-relaxed">{c.pattern}</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider">
            <button onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0}
              className="px-4 py-2 border border-border text-muted hover:text-saffron disabled:opacity-30 disabled:cursor-not-allowed">
              ← Previous case
            </button>
            <span className="text-muted">{idx + 1} of {CASE_STUDIES.length}</span>
            <button onClick={() => setIdx(Math.min(CASE_STUDIES.length - 1, idx + 1))} disabled={idx === CASE_STUDIES.length - 1}
              className="px-4 py-2 border border-border text-muted hover:text-saffron disabled:opacity-30 disabled:cursor-not-allowed">
              Next case →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
