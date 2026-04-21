export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border mt-10 py-8 px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="font-serif text-lg font-semibold">
            BHARAT<span className="text-saffron">·</span>BHOOMI
            <span className="font-devanagari text-muted text-sm ml-2">भूमि</span>
          </div>
          <p className="font-mono text-[10px] text-muted uppercase tracking-wider mt-1">
            Alpha Scanner · 82 Micro-Markets · Educational Tool · Not Financial Advice
          </p>
        </div>
        <div className="font-mono text-[10px] text-muted uppercase tracking-wider">
          Built by Hitesh · Calibrated Apr 2026
        </div>
      </div>
    </footer>
  );
}
