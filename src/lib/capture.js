// Email + profile capture. POSTs to a Google Apps Script webhook you deploy.
// The webhook URL is read from a global or env: window.__BHOOMI_WEBHOOK__ or VITE_SHEETS_WEBHOOK.
// See docs/GOOGLE_SHEETS_SETUP.md for deployment steps.

const WEBHOOK = (typeof window !== 'undefined' && window.__BHOOMI_WEBHOOK__)
  || (import.meta.env && import.meta.env.VITE_SHEETS_WEBHOOK)
  || "";

export async function submitProfile({ email, profile, answers, consent }) {
  const payload = {
    ts: new Date().toISOString(),
    email,
    profile_id: profile?.id || "",
    profile_name: profile?.name || "",
    answers: JSON.stringify(answers || {}),
    consent: consent ? "yes" : "no",
    ua: typeof navigator !== 'undefined' ? navigator.userAgent : "",
    referrer: typeof document !== 'undefined' ? document.referrer : "",
  };

  // If no webhook configured, store locally and return success (dev mode).
  if (!WEBHOOK) {
    console.warn('[bhoomi] VITE_SHEETS_WEBHOOK not configured. Persisting locally only.');
    try {
      const existing = JSON.parse(localStorage.getItem('bhoomi_submissions') || '[]');
      existing.push(payload);
      localStorage.setItem('bhoomi_submissions', JSON.stringify(existing));
    } catch {}
    return { ok: true, local: true };
  }

  try {
    await fetch(WEBHOOK, {
      method: 'POST',
      mode: 'no-cors',   // Apps Script CORS quirk — fire-and-forget
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return { ok: true, remote: true };
  } catch (err) {
    console.error('[bhoomi] submit error', err);
    try {
      const existing = JSON.parse(localStorage.getItem('bhoomi_submissions') || '[]');
      existing.push({ ...payload, error: String(err) });
      localStorage.setItem('bhoomi_submissions', JSON.stringify(existing));
    } catch {}
    return { ok: false, error: String(err) };
  }
}

export function getLocalSubmissions() {
  try { return JSON.parse(localStorage.getItem('bhoomi_submissions') || '[]'); }
  catch { return []; }
}
