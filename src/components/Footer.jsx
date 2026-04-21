import { RotateCcw } from 'lucide-react';

export default function Footer({ profile, onResetProfile }) {
  return (
    <footer className="relative z-10 border-t border-border mt-10 py-8 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-serif text-lg font-semibold">
            BHARAT<span className="text-saffron">·</span>BHOOMI
            <span className="font-devanagari text-muted text-sm ml-2">भूमि</span>
          </div>
          <p className="font-mono text-[10px] text-muted uppercase tracking-wider mt-1">
            Alpha Scanner · v2.0 · 82 Markets · 33 Sources · Educational Tool · Not Financial Advice
          </p>
        </div>
        <div className="flex items-center gap-4">
          {profile && (
            <button onClick={onResetProfile} className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-saffron">
              <RotateCcw className="w-3 h-3" /> Retake quiz
            </button>
          )}
          <div className="font-mono text-[10px] text-muted uppercase tracking-wider">
            Calibrated Apr 2026
          </div>
        </div>
      </div>
    </footer>
  );
}
