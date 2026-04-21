// BHOOMI v2 — scoring with confidence bands and custom scenarios.
import confidenceMap from '../data/confidence_map.json';

export const WEIGHTS = {
  infra_momentum: 0.25, employment_diversity: 0.15, comfort_index: 0.15,
  affordability_headroom: 0.15, new_economy_catalyst: 0.15,
  historical_base_rate: 0.10, credit_bubble_risk: -0.15,
};

export const DEFAULT_SCENARIO = {
  it_shock: 0, dc_boom: 0, spiritual_boom: 0, mfg_boom: 0, content_boom: 0, rate_cut: 0,
};
export const STRESS_PRESET = { ...DEFAULT_SCENARIO, it_shock: -30 };

function clamp(v) { return Math.max(0, Math.min(100, v)); }

export function computeBhoomiScore(row, scenario = DEFAULT_SCENARIO) {
  let ed = row.employment_diversity, cr = row.credit_bubble_risk,
      cat = row.new_economy_catalyst, af = row.affordability_headroom;
  const emp = row.dominant_employer || "", tag = row.catalyst_tag || "";
  const isITHeavy = emp.includes("IT heavy") || tag === "IT";
  const isITMixed = !isITHeavy && (emp.includes("IT") || tag.includes("IT"));

  if (scenario.it_shock !== 0) {
    const shock = Math.abs(scenario.it_shock) / 30;
    if (isITHeavy) {
      ed = clamp(ed + (scenario.it_shock >= 0 ? 10 : -20) * shock);
      cr = clamp(cr + (scenario.it_shock >= 0 ? -10 : 20) * shock);
      cat = clamp(cat + (scenario.it_shock >= 0 ? 5 : -10) * shock);
    } else if (isITMixed) {
      ed = clamp(ed + (scenario.it_shock >= 0 ? 5 : -10) * shock);
      cr = clamp(cr + (scenario.it_shock >= 0 ? -5 : 10) * shock);
    }
  }

  if (tag === "DC" && scenario.dc_boom > 0) cat = clamp(cat + scenario.dc_boom * 0.5);
  if (tag === "Spiritual" && scenario.spiritual_boom > 0) cat = clamp(cat + scenario.spiritual_boom * 0.5);
  if (tag === "Manufacturing" && scenario.mfg_boom > 0) cat = clamp(cat + scenario.mfg_boom * 0.5);
  if (tag === "Content" && scenario.content_boom > 0) cat = clamp(cat + scenario.content_boom * 0.5);

  if (scenario.it_shock < 0 && ["Spiritual","Offline","DC","Manufacturing"].includes(tag)) {
    cat = clamp(cat + Math.abs(scenario.it_shock) * 0.2);
    cr = clamp(cr - Math.abs(scenario.it_shock) * 0.15);
  }

  if (scenario.rate_cut !== 0) {
    af = clamp(af + scenario.rate_cut * 5);
    cr = clamp(cr - scenario.rate_cut * 3);
  }

  const s = row.infra_momentum*0.25 + ed*0.15 + row.comfort_index*0.15 + af*0.15
          + cat*0.15 + row.historical_base_rate*0.10 - cr*0.15;
  return Math.round(s * 10) / 10;
}

export function isStressPreset(s) {
  return s.it_shock === -30 && s.dc_boom === 0 && s.spiritual_boom === 0
         && s.mfg_boom === 0 && s.content_boom === 0 && s.rate_cut === 0;
}
export function isDefaultScenario(s) {
  return !s.it_shock && !s.dc_boom && !s.spiritual_boom && !s.mfg_boom && !s.content_boom && !s.rate_cut;
}

export function scoreBand(row, scenario = DEFAULT_SCENARIO) {
  const score = computeBhoomiScore(row, scenario);
  const band = row.confidence_band || 4;
  return [Math.max(0, Math.round((score - band) * 10) / 10), Math.min(100, Math.round((score + band) * 10) / 10)];
}

export function getFieldConfidence(marketId, field) {
  return confidenceMap[String(marketId)]?.[field] || { conf: "estimated", src: "bb_estimate", note: "" };
}

export function signalBand(score) {
  if (score >= 62) return { label: "ALPHA", color: "alpha" };
  if (score >= 52) return { label: "WATCH", color: "saffron" };
  if (score >= 42) return { label: "HOLD", color: "blue" };
  if (score >= 32) return { label: "CAUTION", color: "muted" };
  return { label: "BUBBLE", color: "red" };
}

export function alphaReason(row) {
  const r = [];
  if (row.infra_momentum >= 85) r.push("major infra unlocking");
  if (row.new_economy_catalyst >= 80) r.push(`${row.catalyst_tag.toLowerCase()} catalyst live`);
  if (row.affordability_headroom >= 70) r.push("still affordable");
  if (row.employment_diversity >= 70) r.push("diversified employer base");
  if (row.cagr_5y_pct >= 15) r.push(`${row.cagr_5y_pct}% CAGR track record`);
  if (row.unsold_months && row.unsold_months <= 10) r.push("tight supply");
  return r.slice(0, 2).join(" + ") || "balanced fundamentals";
}

export function bubbleReason(row) {
  const r = [];
  if (row.credit_bubble_risk >= 70) r.push("IT-loan stretch");
  if (row.employment_diversity <= 40) r.push("mono-employer dependency");
  if (row.comfort_index <= 45) r.push("comfort deficit");
  if (row.affordability_headroom <= 35) r.push("affordability cliff");
  if (row.unsold_months && row.unsold_months >= 20) r.push(`${row.unsold_months}mo inventory`);
  if (row.lapsed_pct && row.lapsed_pct >= 8) r.push(`${row.lapsed_pct}% RERA lapsed`);
  return r.slice(0, 2).join(" + ") || "valuation stretched";
}

export function findPeers(target, all, k = 5) {
  const f = ["infra_momentum","employment_diversity","comfort_index","affordability_headroom","new_economy_catalyst","historical_base_rate","credit_bubble_risk"];
  return all.filter(r => r.id !== target.id)
    .map(r => ({ row: r, d: Math.sqrt(f.reduce((s,x) => s + Math.pow(r[x]-target[x], 2), 0)) }))
    .sort((a,b) => a.d - b.d).slice(0, k)
    .map(x => ({ ...x.row, similarity: Math.max(0, 100 - x.d * 0.8).toFixed(0) }));
}

export function formatINR(n) {
  if (n >= 10000000) return `₹${(n/10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `₹${(n/100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n/1000).toFixed(1)}K`;
  return `₹${n}`;
}
export function formatPsf(n) { return `₹${n.toLocaleString('en-IN')}`; }
