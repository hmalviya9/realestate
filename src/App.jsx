import { useState, useMemo, useEffect } from 'react';
import markets from './data/markets.json';
import profiles from './data/investor_profiles.json';
import { computeBhoomiScore, DEFAULT_SCENARIO } from './lib/scoring';
import Header from './components/Header';
import Ticker from './components/Ticker';
import Onboarding from './components/Onboarding';
import AlphaDashboard from './components/AlphaDashboard';
import Screener from './components/Screener';
import CityDeepDive from './components/CityDeepDive';
import CaseStudies from './components/CaseStudies';
import CatalystRadar from './components/CatalystRadar';
import Methodology from './components/Methodology';
import Footer from './components/Footer';

export default function App() {
  const [tab, setTab] = useState('alpha');
  const [scenario, setScenario] = useState(DEFAULT_SCENARIO);
  const [profile, setProfile] = useState(null);
  const [onboarded, setOnboarded] = useState(null);  // null = checking, true = done, false = show onboarding

  // Check localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('bhoomi_onboarded');
      if (saved) {
        const { profile_id } = JSON.parse(saved);
        const p = profiles.find(x => x.id === profile_id);
        if (p) setProfile(p);
        setOnboarded(true);
      } else {
        setOnboarded(false);
      }
    } catch {
      setOnboarded(false);
    }
  }, []);

  // Compute scored rows
  const rows = useMemo(() => {
    return markets.map(r => ({ ...r, score: computeBhoomiScore(r, scenario) }));
  }, [scenario]);

  const handleOnboardComplete = (p) => {
    if (p) setProfile(p);
    setOnboarded(true);
  };

  const resetOnboarding = () => {
    try { localStorage.removeItem('bhoomi_onboarded'); } catch {}
    setProfile(null);
    setOnboarded(false);
  };

  // Initial loading state (prevents flash)
  if (onboarded === null) {
    return <div className="min-h-screen bg-bg" />;
  }

  if (!onboarded) {
    return <Onboarding onComplete={handleOnboardComplete} />;
  }

  return (
    <div className="grain min-h-screen bg-bg text-ink relative">
      <Header tab={tab} setTab={setTab} scenario={scenario} setScenario={setScenario}
        profile={profile} onResetProfile={resetOnboarding} />
      <Ticker rows={rows} />

      <main className="relative z-10 max-w-[1440px] mx-auto px-6 py-8 pb-24">
        {tab === 'alpha' && <AlphaDashboard rows={rows} scenario={scenario} setScenario={setScenario} profile={profile} />}
        {tab === 'screener' && <Screener rows={rows} profile={profile} />}
        {tab === 'city' && <CityDeepDive rows={rows} />}
        {tab === 'catalyst' && <CatalystRadar rows={rows} />}
        {tab === 'cases' && <CaseStudies />}
        {tab === 'methodology' && <Methodology />}
      </main>

      <Footer profile={profile} onResetProfile={resetOnboarding} />
    </div>
  );
}
