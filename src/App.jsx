import { useState, useMemo } from 'react';
import markets from './data/markets.json';
import { computeBhoomiScore } from './lib/scoring';
import Header from './components/Header';
import Ticker from './components/Ticker';
import AlphaDashboard from './components/AlphaDashboard';
import Screener from './components/Screener';
import CityDeepDive from './components/CityDeepDive';
import CaseStudies from './components/CaseStudies';
import CatalystRadar from './components/CatalystRadar';
import Methodology from './components/Methodology';
import Footer from './components/Footer';

export default function App() {
  const [tab, setTab] = useState('alpha');
  const [stress, setStress] = useState(false);

  // Enrich rows with live-computed score
  const rows = useMemo(() => {
    return markets.map(r => ({
      ...r,
      score: computeBhoomiScore(r, stress),
    }));
  }, [stress]);

  return (
    <div className="grain min-h-screen bg-bg text-ink relative">
      <Header tab={tab} setTab={setTab} stress={stress} setStress={setStress} />
      <Ticker rows={rows} stress={stress} />

      <main className="relative z-10 max-w-[1440px] mx-auto px-6 py-8 pb-24">
        {tab === 'alpha' && <AlphaDashboard rows={rows} stress={stress} />}
        {tab === 'screener' && <Screener rows={rows} stress={stress} />}
        {tab === 'city' && <CityDeepDive rows={rows} />}
        {tab === 'cases' && <CaseStudies />}
        {tab === 'catalyst' && <CatalystRadar rows={rows} />}
        {tab === 'methodology' && <Methodology />}
      </main>

      <Footer />
    </div>
  );
}
