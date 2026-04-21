// Quiz answer → investor profile mapping.
import profiles from '../data/investor_profiles.json';

export { profiles };

export function scoreProfile(answers) {
  // answers: { q1: 'medium', q2: 'mid', q3: 'thematic', q4: 'stress', q5: 'Spiritual', q6: 'aggressive', q7: 't12' }
  const s = { infra_hawk:0, catalyst_surfer:0, income_seeker:0, stress_skeptic:0, end_user:0 };

  const h = answers.q1;
  if (h === "short") { s.end_user += 1; s.income_seeker -= 1; }
  if (h === "medium") { s.catalyst_surfer += 2; s.stress_skeptic += 1; }
  if (h === "long") { s.infra_hawk += 2; s.income_seeker += 2; }
  if (h === "generational") { s.income_seeker += 2; s.end_user += 2; }

  const t = answers.q2;
  if (t === "entry") { s.end_user += 1; }
  if (t === "mid") { s.catalyst_surfer += 1; s.infra_hawk += 1; }
  if (t === "premium") { s.income_seeker += 2; s.stress_skeptic += 1; }
  if (t === "ultra") { s.income_seeker += 3; s.catalyst_surfer += 1; }

  const p = answers.q3;
  if (p === "end_user") { s.end_user += 4; }
  if (p === "growth") { s.catalyst_surfer += 2; s.infra_hawk += 2; }
  if (p === "yield") { s.income_seeker += 4; }
  if (p === "thematic") { s.catalyst_surfer += 4; s.stress_skeptic += 2; }

  const iv = answers.q4;
  if (iv === "bull") { s.income_seeker += 1; }
  if (iv === "neutral") { s.end_user += 1; }
  if (iv === "bear") { s.stress_skeptic += 3; }
  if (iv === "stress") { s.stress_skeptic += 4; s.catalyst_surfer += 1; }

  // theme preference
  const th = answers.q5;
  if (th === "DC") { s.catalyst_surfer += 2; s.infra_hawk += 1; }
  if (th === "Spiritual") { s.catalyst_surfer += 2; s.stress_skeptic += 2; }
  if (th === "Manufacturing") { s.infra_hawk += 2; s.stress_skeptic += 1; }
  if (th === "Content") { s.catalyst_surfer += 2; s.end_user += 1; }

  const rk = answers.q6;
  if (rk === "conservative") { s.end_user += 2; s.income_seeker += 1; }
  if (rk === "balanced") { s.income_seeker += 2; s.infra_hawk += 1; }
  if (rk === "aggressive") { s.catalyst_surfer += 2; s.infra_hawk += 1; }
  if (rk === "asymmetric") { s.catalyst_surfer += 3; s.stress_skeptic += 2; }

  const g = answers.q7;
  if (g === "local") { s.end_user += 2; }
  if (g === "t1") { s.income_seeker += 1; }
  if (g === "t12") { s.catalyst_surfer += 1; s.stress_skeptic += 1; }
  if (g === "open") { s.catalyst_surfer += 2; s.stress_skeptic += 2; }

  // Pick winner
  const winner = Object.entries(s).sort((a,b) => b[1] - a[1])[0][0];
  return profiles.find(p => p.id === winner) || profiles[0];
}
