#!/usr/bin/env node
/* Visits from AI assistants to nycdentalsmiles.com, one row per day and landing page.

   GA4 never receives the question a person asked ChatGPT. What it does receive:
   the day, the page the visit started on (with any ?utm_source=chatgpt.com tag),
   the city, the device, and what the visitor did on the site. The landing page is
   the best clue to the question: a doctor's page points to a question about that
   doctor, the homepage to a question about the practice.

   Read-only. Same service-account key and .env.local as scripts/ga4-pull.mjs.
   Run from the repo folder:  node scripts/chatgpt-visits.mjs
   Prints a table and saves pulls/ga4/ai-visits.json. */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
for (const line of (fs.existsSync(path.join(ROOT, ".env.local")) ? fs.readFileSync(path.join(ROOT, ".env.local"), "utf8") : "").split(/\r?\n/)) {
  const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
}
const fail = (msg) => { console.error(`\n✗ ${msg}\n`); process.exit(2); };
const KEY_FILE = process.env.GOOGLE_REPORTING_KEY_FILE || path.join(os.homedir(), ".config", "figment", "google-reporting.json");
const PROPERTY = (process.env.GA4_NYCDS_PROPERTY || "504728659").replace(/\D/g, "");
const FROM = "2025-10-01";
const AI = "chatgpt|openai|perplexity|copilot|gemini|claude\\.ai";

if (!fs.existsSync(KEY_FILE)) fail("No key file at ~/.config/figment/google-reporting.json (the one the GA4 pull uses).");
const key = JSON.parse(fs.readFileSync(KEY_FILE, "utf8"));

async function token() {
  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const aud = key.token_uri || "https://oauth2.googleapis.com/token";
  const unsigned = `${enc({ alg: "RS256", typ: "JWT" })}.${enc({ iss: key.client_email, scope: "https://www.googleapis.com/auth/analytics.readonly", aud, iat: now, exp: now + 3600 })}`;
  const sig = crypto.sign("RSA-SHA256", Buffer.from(unsigned), key.private_key).toString("base64url");
  const res = await fetch(aud, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${sig}` }) });
  const j = await res.json().catch(() => ({}));
  if (!j.access_token) fail(`Google refused the key (HTTP ${res.status}).`);
  return j.access_token;
}

async function report(tok, dims, mets) {
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${PROPERTY}:runReport`, {
    method: "POST",
    headers: { Authorization: `Bearer ${tok}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      dateRanges: [{ startDate: FROM, endDate: "today" }],
      dimensions: dims.map((name) => ({ name })),
      metrics: mets.map((name) => ({ name })),
      dimensionFilter: { filter: { fieldName: "sessionSource", stringFilter: { matchType: "PARTIAL_REGEXP", value: AI, caseSensitive: false } } },
      orderBys: [{ dimension: { dimensionName: "date" } }],
      limit: 10000,
    }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) fail(`GA4 said HTTP ${res.status}: ${JSON.stringify(j.error?.message ?? j).slice(0, 300)}`);
  return (j.rows ?? []).map((r) => Object.fromEntries([
    ...dims.map((d, i) => [d, r.dimensionValues[i].value]),
    ...mets.map((m, i) => [m, Number(r.metricValues[i].value)]),
  ]));
}

const tok = await token();
const visits = await report(tok,
  ["date", "sessionSource", "sessionMedium", "hostName", "landingPagePlusQueryString", "country", "city", "deviceCategory"],
  ["sessions", "engagedSessions", "userEngagementDuration", "screenPageViews"]);
const pages = await report(tok, ["date", "sessionSource", "pagePath"], ["screenPageViews"]);

const day = (d) => `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6)}`;
console.log(`\nVisits from AI assistants, ${FROM} to today (GA4 property ${PROPERTY}, all countries)\n`);
for (const v of visits) {
  const viewed = pages.filter((p) => p.date === v.date && p.sessionSource === v.sessionSource).map((p) => `${p.pagePath} (${p.screenPageViews})`).join(", ");
  console.log(`${day(v.date)}  ${v.sessionSource} / ${v.sessionMedium}  ${v.sessions} visit${v.sessions === 1 ? "" : "s"}, ${v.engagedSessions} engaged, ${v.userEngagementDuration}s`);
  console.log(`  landed on: ${v.hostName}${v.landingPagePlusQueryString}`);
  console.log(`  from: ${v.city}, ${v.country} (${v.deviceCategory})`);
  if (viewed) console.log(`  pages viewed that day: ${viewed}`);
}
const total = visits.reduce((n, v) => n + v.sessions, 0);
console.log(`\n${total} visits in ${visits.length} rows.`);
fs.mkdirSync(path.join(ROOT, "pulls", "ga4"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "pulls", "ga4", "ai-visits.json"), JSON.stringify({ property: PROPERTY, from: FROM, pulled: new Date().toISOString(), visits, pages }, null, 1));
console.log("Saved pulls/ga4/ai-visits.json");
