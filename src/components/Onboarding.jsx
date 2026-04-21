import { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Mail, Zap, CheckCircle2, Sparkles } from 'lucide-react';
import quiz from '../data/quiz_questions.json';
import { scoreProfile } from '../lib/quiz';
import { submitProfile } from '../lib/capture';

const STEPS = ['intro', ...quiz.map(q => q.id), 'reveal', 'email', 'done'];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState('intro');
  const [answers, setAnswers] = useState({});
  const [profile, setProfile] = useState(null);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const currentIdx = STEPS.indexOf(step);
  const totalQuizSteps = quiz.length;
  const currentQuizIdx = quiz.findIndex(q => q.id === step);
  const progress = step === 'intro' ? 0
                  : step === 'reveal' || step === 'email' || step === 'done' ? 100
                  : ((currentQuizIdx + 1) / totalQuizSteps) * 100;

  const handleAnswer = (qid, val) => {
    const next = { ...answers, [qid]: val };
    setAnswers(next);
    const thisIdx = quiz.findIndex(q => q.id === qid);
    if (thisIdx === quiz.length - 1) {
      // Last question → compute profile → reveal
      setProfile(scoreProfile(next));
      setTimeout(() => setStep('reveal'), 250);
    } else {
      setTimeout(() => setStep(quiz[thisIdx + 1].id), 250);
    }
  };

  const goBack = () => {
    if (step === 'intro') return;
    if (step === 'reveal' || step === 'email') {
      setStep(quiz[quiz.length - 1].id);
      return;
    }
    const idx = quiz.findIndex(q => q.id === step);
    if (idx > 0) setStep(quiz[idx - 1].id);
    else setStep('intro');
  };

  const handleSubmit = async () => {
    setError('');
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) { setError('Please enter a valid email.'); return; }
    setSubmitting(true);
    await submitProfile({ email, profile, answers, consent });
    try {
      localStorage.setItem('bhoomi_onboarded', JSON.stringify({
        profile_id: profile.id, email, ts: Date.now()
      }));
    } catch {}
    setSubmitting(false);
    setStep('done');
    setTimeout(() => onComplete(profile), 1600);
  };

  const handleSkip = () => {
    try {
      localStorage.setItem('bhoomi_onboarded', JSON.stringify({
        profile_id: profile?.id || 'guest', skipped: true, ts: Date.now()
      }));
    } catch {}
    onComplete(profile);
  };

  // Listen for Esc to skip at any point (dev friendliness)
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape' && step !== 'intro') onComplete(null); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [step, onComplete]);

  return (
    <div className="min-h-screen bg-bg text-ink grain relative flex flex-col">
      {/* Top strip */}
      <div className="relative z-10 border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h1 className="font-serif text-xl md:text-2xl font-bold tracking-tight">
              BHARAT<span className="text-saffron">·</span>BHOOMI
            </h1>
            <span className="font-devanagari text-muted text-sm">भूमि</span>
          </div>
          <button onClick={handleSkip} className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted hover:text-saffron">
            Skip →
          </button>
        </div>
        {/* Progress bar */}
        <div className="h-[2px] bg-border relative">
          <div className="absolute top-0 left-0 h-full bg-saffron transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center px-6 py-10 relative z-10">
        <div className="w-full max-w-3xl">
          {step === 'intro' && <Intro onStart={() => setStep(quiz[0].id)} />}
          {quiz.map((q, i) => step === q.id && (
            <QuizStep key={q.id} question={q} index={i} total={quiz.length}
              selected={answers[q.id]} onAnswer={(v) => handleAnswer(q.id, v)} onBack={goBack} />
          ))}
          {step === 'reveal' && profile && <Reveal profile={profile} onContinue={() => setStep('email')} onBack={goBack} />}
          {step === 'email' && profile && (
            <EmailGate profile={profile} email={email} setEmail={setEmail} consent={consent} setConsent={setConsent}
              submitting={submitting} error={error} onSubmit={handleSubmit} onSkip={handleSkip} onBack={goBack} />
          )}
          {step === 'done' && profile && <Done profile={profile} />}
        </div>
      </main>
    </div>
  );
}

// ────────────────────────────────────────────────────────

function Intro({ onStart }) {
  return (
    <div className="fade-up text-center">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-full border border-saffron/40 flex items-center justify-center alpha-edge">
          <Sparkles className="w-7 h-7 text-saffron" />
        </div>
      </div>
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron mb-3">Before you enter</div>
      <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-4">
        Which kind of Indian real estate investor <span className="italic text-saffron">are you?</span>
      </h2>
      <p className="text-base text-ink/80 max-w-xl mx-auto leading-relaxed mb-8">
        2 minutes. Seven questions. You'll land on one of five investor archetypes —
        and the dashboard will pre-rank 82 micro-markets for <em>your</em> thesis, not the average one.
      </p>
      <button onClick={onStart}
        className="group inline-flex items-center gap-3 px-7 py-3.5 bg-saffron text-bg font-mono text-sm uppercase tracking-wider font-bold hover:bg-alpha transition-colors alpha-edge">
        Start the 2-min quiz
        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </button>
      <div className="mt-8 font-mono text-[10px] uppercase tracking-wider text-muted flex items-center justify-center gap-6">
        <span>No signup wall</span>
        <span>·</span>
        <span>Escape key skips</span>
        <span>·</span>
        <span>Fully local</span>
      </div>
    </div>
  );
}

function QuizStep({ question, index, total, selected, onAnswer, onBack }) {
  return (
    <div className="fade-up">
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-saffron">
          Question {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {index > 0 && (
          <button onClick={onBack} className="font-mono text-[10px] uppercase text-muted hover:text-ink flex items-center gap-1">
            <ChevronLeft className="w-3 h-3" /> Back
          </button>
        )}
      </div>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-tight mb-8">
        {question.question}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.options.map((opt, i) => (
          <button key={opt.val} onClick={() => onAnswer(opt.val)}
            className={`group relative p-5 border text-left transition-all
              ${selected === opt.val
                ? 'border-saffron bg-saffron/10 alpha-edge'
                : 'border-border bg-card hover:border-saffron/50 hover:bg-saffron/5'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 font-mono text-[11px]
                ${selected === opt.val ? 'border-saffron bg-saffron text-bg' : 'border-border text-muted group-hover:border-saffron group-hover:text-saffron'}`}>
                {String.fromCharCode(65 + i)}
              </div>
              <span className={`text-base ${selected === opt.val ? 'text-saffron font-medium' : 'text-ink'}`}>
                {opt.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Reveal({ profile, onContinue, onBack }) {
  return (
    <div className="fade-up">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron mb-3">Your archetype</div>
      <div className="bg-card border border-saffron/40 alpha-edge p-8 md:p-12">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-saffron/20 border border-saffron flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6 text-saffron" />
          </div>
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">{profile.name}</h2>
            <p className="font-serif italic text-xl text-saffron mt-1">{profile.tagline}</p>
          </div>
        </div>
        <p className="text-base text-ink/90 leading-relaxed mb-6">{profile.description}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-5 border-t border-border">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted mb-1">Prefers</div>
            <div className="text-sm font-medium text-saffron">{humanize(profile.prefers)}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted mb-1">Avoids</div>
            <div className="text-sm font-medium text-red">{humanize(profile.avoids)}</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-muted mb-1">Catalysts</div>
            <div className="text-sm font-medium">{profile.match_tags.join(' · ')}</div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mt-6">
        <button onClick={onBack} className="font-mono text-[10px] uppercase text-muted hover:text-ink flex items-center gap-1">
          <ChevronLeft className="w-3 h-3" /> Retake
        </button>
        <button onClick={onContinue}
          className="inline-flex items-center gap-3 px-6 py-3 bg-saffron text-bg font-mono text-sm uppercase tracking-wider font-bold hover:bg-alpha transition-colors">
          Unlock dashboard
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function EmailGate({ profile, email, setEmail, consent, setConsent, submitting, error, onSubmit, onSkip, onBack }) {
  return (
    <div className="fade-up">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-saffron mb-3">Optional · unlocks alerts</div>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-tight mb-3">
        Get alerts when a <span className="text-saffron italic">{profile.name.replace('The ','')}</span> market re-ranks.
      </h2>
      <p className="text-sm text-ink/80 max-w-xl mb-6 leading-relaxed">
        Monthly note. New infra events that move your top-ranked markets. Early preview of v3 features.
        No spam — unsubscribe anytime.
      </p>
      <div className="bg-card border border-border p-6 space-y-4">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Email</span>
          <div className="relative mt-2">
            <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@domain.com"
              className="w-full bg-bg border border-border text-ink placeholder-muted pl-10 pr-3 py-3 font-mono text-sm focus:border-saffron outline-none" />
          </div>
        </label>
        <label className="flex items-start gap-3 text-xs text-ink/80 cursor-pointer">
          <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 accent-saffron" />
          <span>I agree to receive occasional market alerts. My email won't be shared.</span>
        </label>
        {error && <div className="text-red text-xs font-mono">{error}</div>}
        <div className="flex items-center gap-3 pt-2">
          <button onClick={onSubmit} disabled={submitting}
            className="flex-1 py-3 bg-saffron text-bg font-mono text-sm uppercase tracking-wider font-bold hover:bg-alpha disabled:opacity-50 transition-colors">
            {submitting ? 'Submitting…' : 'Save & enter dashboard'}
          </button>
          <button onClick={onSkip} className="py-3 px-5 border border-border text-muted hover:text-saffron font-mono text-xs uppercase tracking-wider">
            Skip
          </button>
        </div>
      </div>
      <button onClick={onBack} className="mt-4 font-mono text-[10px] uppercase text-muted hover:text-ink flex items-center gap-1">
        <ChevronLeft className="w-3 h-3" /> Back
      </button>
    </div>
  );
}

function Done({ profile }) {
  return (
    <div className="fade-up text-center py-10">
      <div className="flex justify-center mb-6">
        <CheckCircle2 className="w-16 h-16 text-green" />
      </div>
      <h2 className="font-serif text-3xl md:text-4xl font-semibold leading-tight mb-2">
        Welcome, <span className="text-saffron italic">{profile.name.replace('The ','')}</span>.
      </h2>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Loading your personalized signals…</p>
    </div>
  );
}

function humanize(f) {
  return (f || '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}
