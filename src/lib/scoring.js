// BHOOMI scoring engine. Pure functions — easy to unit test.

export const WEIGHTS = {
  infra_momentum: 0.25,
  employment_diversity: 0.15,
  comfort_index: 0.15,
  affordability_headroom: 0.15,
  new_economy_catalyst: 0.15,
  historical_base_rate: 0.10,
  credit_bubble_risk: -0.15, // subtracts
};

export function computeBhoomiScore(row, stress = false) {
  let ed = row.employment_diversity;
  let cr = row.credit_bubble_risk;
  let cat = row.new_economy_catalyst;

  if (stress) {
    const emp = row.dominant_employer || "";
    const tag = row.catalyst_tag || "";
    const isITHeavy = emp.includes("IT heavy") || tag === "IT";
    const isITMixed = !isITHeavy && (emp.includes("IT") || tag.includes("IT"));
    const isHedge = ["Spiritual", "Offline", "DC", "Manufacturing"].includes(tag);

    if (isITHeavy) {
      ed = Math.max(0, ed - 20);
      cr = Math.min(100, cr + 20);
      cat = Math.max(0, cat - 10);
    } else if (isITMixed) {
      ed = Math.max(0, ed - 10);
      cr = Math.min(100, cr + 10);
    }
    if (isHedge) {
      cat = Math.min(100, cat + 8);
      cr = Math.max(0, cr - 5);
    }
  }

  const s =
    row.infra_momentum * 0.25 +
    ed * 0.15 +
    row.comfort_index * 0.15 +
    row.affordability_headroom * 0.15 +
    cat * 0.15 +
    row.historical_base_rate * 0.10 -
    cr * 0.15;

  return Math.round(s * 10) / 10;
}

// Signal thresholds
export function signalBand(score) {
  if (score >= 62) return { label: "ALPHA", color: "alpha" };
  if (score >= 52) return { label: "WATCH", color: "saffron" };
  if (score >= 42) return { label: "HOLD", color: "blue" };
  if (score >= 32) return { label: "CAUTION", color: "muted" };
  return { label: "BUBBLE", color: "red" };
}

// One-line auto reason generator
export function alphaReason(row) {
  const reasons = [];
  if (row.infra_momentum >= 85) reasons.push("major infra unlocking");
  if (row.new_economy_catalyst >= 80) reasons.push(`${row.catalyst_tag.toLowerCase()} catalyst live`);
  if (row.affordability_headroom >= 70) reasons.push("still affordable");
  if (row.employment_diversity >= 70) reasons.push("diversified employer base");
  if (row.cagr_5y_pct >= 15) reasons.push(`${row.cagr_5y_pct}% CAGR track record`);
  return reasons.slice(0, 2).join(" + ") || "balanced fundamentals";
}

export function bubbleReason(row) {
  const reasons = [];
  if (row.credit_bubble_risk >= 70) reasons.push("IT-loan stretch");
  if (row.employment_diversity <= 40) reasons.push("mono-employer dependency");
  if (row.comfort_index <= 45) reasons.push("comfort deficit");
  if (row.affordability_headroom <= 35) reasons.push("affordability cliff");
  return reasons.slice(0, 2).join(" + ") || "valuation stretched";
}

export function formatINR(n) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
}

export function formatPsf(n) {
  return `₹${n.toLocaleString('en-IN')}`;
}
