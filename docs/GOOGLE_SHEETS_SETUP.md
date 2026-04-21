# Google Sheets Email Capture — Setup Guide

BHARAT·BHOOMI collects the post-quiz email + investor profile and forwards it to a Google Sheet you own. Zero third-party service, zero recurring cost, five-minute setup.

---

## What you'll end up with

- A Google Sheet with one row per quiz submission
- Columns: `timestamp`, `email`, `profile_id`, `profile_name`, `answers`, `consent`, `ua`, `referrer`
- A private web URL (Apps Script) that the React app POSTs to
- No email/password ever stored by BHARAT·BHOOMI — everything lands in your sheet

---

## Step 1 — Create the Google Sheet

1. Go to [sheets.new](https://sheets.new) — creates a blank Sheet.
2. Rename to `BHARAT BHOOMI Submissions`.
3. In row 1, paste this header row into columns A-H:

```
timestamp    email    profile_id    profile_name    answers    consent    ua    referrer
```

4. Keep this tab open. Copy the Sheet URL from the browser — you'll need the ID from it (the long string between `/d/` and `/edit`).

---

## Step 2 — Create the Apps Script

1. In the same Sheet, click **Extensions → Apps Script**. A new tab opens.
2. Delete the placeholder `function myFunction()` code.
3. Paste this entire block:

```javascript
// BHARAT-BHOOMI submission webhook.
// Writes every POST into the spreadsheet's first sheet.

const SHEET_ID = 'PASTE_YOUR_SHEET_ID_HERE';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    sheet.appendRow([
      data.ts || new Date().toISOString(),
      data.email || '',
      data.profile_id || '',
      data.profile_name || '',
      data.answers || '',
      data.consent || '',
      data.ua || '',
      data.referrer || ''
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// For browser preflight — not strictly needed with no-cors mode but harmless.
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'bhoomi' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Replace `PASTE_YOUR_SHEET_ID_HERE` with the ID you copied in Step 1 (the string between `/d/` and `/edit` in the Sheet URL).
5. Click the 💾 **Save** icon. Name the project `BHARAT BHOOMI Webhook`.

---

## Step 3 — Deploy as a Web App

1. Click **Deploy → New deployment** (top right).
2. Click the ⚙️ gear icon next to "Select type" and pick **Web app**.
3. Fill in:
   - **Description:** `BHARAT BHOOMI v1`
   - **Execute as:** `Me (your-email@gmail.com)`
   - **Who has access:** `Anyone` *(required — the BHOOMI frontend is anonymous)*
4. Click **Deploy**.
5. Google will ask for permission — click **Authorize access**, pick your Google account, click **Advanced → Go to BHARAT BHOOMI Webhook (unsafe) → Allow**. This is normal for personal Apps Scripts.
6. **Copy the Web app URL** shown — it looks like `https://script.google.com/macros/s/AKfycby…/exec`.

---

## Step 4 — Plug the URL into BHARAT·BHOOMI

You have three ways to provide the URL to the app. Pick whichever fits your deploy flow.

### Option A — Vite environment variable (recommended for Vercel)

Create a file called `.env.production` in the `app/` folder:

```
VITE_SHEETS_WEBHOOK=https://script.google.com/macros/s/AKfycby…/exec
```

On Vercel, add it under **Project Settings → Environment Variables** with key `VITE_SHEETS_WEBHOOK`, value = your URL. Redeploy.

### Option B — Inject at runtime via window global

In `index.html`, just before the main script tag, add:

```html
<script>
  window.__BHOOMI_WEBHOOK__ = 'https://script.google.com/macros/s/AKfycby…/exec';
</script>
```

### Option C — Skip it (dev mode)

If neither is set, submissions stay in the user's `localStorage` under the key `bhoomi_submissions`. Useful for local testing before you deploy the Apps Script.

---

## Step 5 — Test

1. Rebuild and open the app.
2. Go through the quiz → enter an email → submit.
3. Open your Google Sheet. The new row should appear within 1-2 seconds.

If the row doesn't appear:

- **Check the Apps Script execution log** (`Executions` tab in Apps Script) — it'll show any errors.
- **Check the browser console** — look for `[bhoomi] submit error` messages.
- **Verify the URL** — opening it in a browser should return `{"ok":true,"service":"bhoomi"}`.
- **Re-deploy** — if you edited the script, you need **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** to push changes live.

---

## How it's wired (for the curious)

The frontend lives in `src/lib/capture.js`:

```javascript
await fetch(WEBHOOK, {
  method: 'POST',
  mode: 'no-cors',   // Apps Script CORS quirk — fire-and-forget
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify(payload),
});
```

The `no-cors` mode means we can't read the response, but the write still succeeds. This avoids the CORS headache with Apps Script. For local dev where the env var isn't set, submissions fall back to `localStorage`.

---

## Optional upgrades

- **Email alerts on new submissions:** In Apps Script, add a `MailApp.sendEmail(...)` call inside `doPost` to notify yourself per signup.
- **De-duplication:** Add a lookup by email before `appendRow` to skip duplicates.
- **Export to ConvertKit / Mailchimp / Buttondown:** Add a second fetch inside `doPost` to POST to their API. Keeps the Sheet as source of truth.
- **Analytics event:** Fire a `gtag` / `plausible` event alongside the fetch in `capture.js`.

---

## Privacy & compliance notes

- The app passes user-agent and referrer for basic deliverability diagnostics. Remove those fields from the payload in `src/lib/capture.js` if you prefer.
- Consent flag defaults to `true` but is controlled by a checkbox in the UI. Honor it: don't email people who checked "no".
- Give users a way to unsubscribe. Simplest: reply-to yourself with a human in the loop. For scale: use ConvertKit/Mailchimp as the downstream of the Sheet.
- This setup is **not** GDPR-compliant by default — if you're expecting EU traffic, add a privacy page and a cookie/consent notice.
