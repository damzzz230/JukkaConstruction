/**
 * leadScore.js
 * Demo lead scoring for the "behind the scenes" panel on the quote result.
 * Scores a finished quote out of 10 (Ben Delport's qualified-lead method,
 * adapted for a builder), decides how Jukka would follow it up, and builds a
 * preview of the conversion event the ads platforms would get.
 * Nothing here is sent anywhere: it only feeds the on-screen panel.
 * Used in: components/quote/QuoteFlow.jsx, components/quote/BehindScenes.jsx
 */
import { budgetValues } from '../data/quote';

/**
 * Smallest realistic budget per main job, in rand.
 * TODO(client): weights and minimums are a first draft; tune them with
 * Ashley after the first 30 real leads.
 */
const JOB_MINIMUM = { build: 1.5e6, renovate: 250e3, kb: 120e3, paint: 40e3 };

const TIMING_POINTS = { 'Within a month': 3, 'In 1 to 3 months': 3, 'In 3 to 6 months': 1, 'Just planning for now': 0 };
const OWNER_POINTS = { 'Yes, I own it': 2, "I'm buying it": 1, "I'm acting for the owner": 1, 'No, I rent it': 0 };
const PLAN_POINTS = { 'Yes, approved plans': 2, 'Plans are being drawn': 1, 'Not needed for my job': 2 };

/** What happens next for each tier: [badge, explanation]. */
export const routes = {
  hot: [
    'Hot lead',
    'Ashley gets a WhatsApp alert now and calls within 5 minutes. Sent to Meta and Google as a QualifiedLead so the ads find more people like this.',
  ],
  warm: [
    'Warm lead',
    'Auto WhatsApp to the homeowner within a minute, office follows up the same day. Logged, not sent back to the ads as qualified.',
  ],
  cold: [
    'Not ready yet',
    "Polite auto-reply with a project-planning guide and a check-in in 30 days. No call, so Ashley's time goes to hot leads.",
  ],
};

/**
 * Scores a set of quote answers.
 * 7+ = hot (sent to Meta and Google as a QualifiedLead), 4–6 = warm, 0–3 = cold.
 * @param {{ type: string[], area: string, own: string, plans: string, budget: number|'unsure', when: string }} a
 * @returns {{ total: number, rows: Array<[string, number]>, tier: 'hot'|'warm'|'cold' }}
 */
export function scoreLead(a) {
  const main = a.type[0] || 'build';
  const rows = [];
  let total = 0;
  const add = (label, points) => {
    rows.push([label, points]);
    total += points;
  };

  // 1. Budget against the job's realistic minimum ("could you afford the real price?")
  if (a.budget === 'unsure') add('Budget not set yet', 1);
  else {
    const b = budgetValues[a.budget];
    const min = JOB_MINIMUM[main];
    if (b >= min) add('Budget fits the job', 3);
    else if (b >= min * 0.6) add('Budget a bit tight for the job', 1);
    else add('Budget well below the job', 0);
  }

  // 2. Timing ("when could you start?")
  add(`Start: ${a.when}`, TIMING_POINTS[a.when]);

  // 3. Owner or decision maker
  add(`Property: ${a.own}`, OWNER_POINTS[a.own]);

  // 4. Readiness. No plans only hurts jobs that need them (new builds and renovations)
  const planPoints =
    a.plans === 'No plans yet' ? (main === 'build' || main === 'renovate' ? 0 : 1) : PLAN_POINTS[a.plans];
  add(`Plans: ${a.plans}`, planPoints);

  // 5. Outside the core service area costs points
  if (a.area === 'Somewhere else in Gauteng') add('Outside core area', -2);
  else add('Inside service area', 0);

  total = Math.max(0, Math.min(10, total));
  return { total, rows, tier: total >= 7 ? 'hot' : total >= 4 ? 'warm' : 'cold' };
}

/**
 * SHA-256 hex digest, the way Meta and Google expect personal details.
 * Falls back to a note where the browser can't hash (non-HTTPS pages).
 * @param {string} value
 * @returns {Promise<string>}
 */
export async function sha256(value) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
    return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch {
    return '(hashed on the server)';
  }
}

/** Shortens a long hash for display: first 6 and last 4 characters. */
const short = (h) => (h.length > 20 ? `${h.slice(0, 6)}…${h.slice(-4)}` : h);

/**
 * Builds the conversion-event preview shown in the panel.
 * @param {{ total: number, tier: string }} score
 * @param {{ name: string, email: string, phone: string }} lead - phone in 0XX form
 * @param {string} mainJob - main project type key
 * @param {Record<string, string>} clickIds - gclid / fbclid etc. captured on arrival
 * @returns {Promise<string>}
 */
export async function eventPreview(score, lead, mainJob, clickIds) {
  if (score.tier !== 'hot') {
    return `// Not sent as qualified (score ${score.total} is under 7).
// The ads still count a plain "Lead", but only 7+ leads
// teach Meta and Google who to look for.`;
  }
  const em = await sha256(lead.email.toLowerCase());
  const ph = await sha256(`27${lead.phone.replace(/^0/, '')}`);
  const fn = await sha256(lead.name.split(' ')[0].toLowerCase());
  const fbc = clickIds.fbclid ? `, fbc: "fb.1.…${clickIds.fbclid.slice(-4)}"` : '';
  const gclid = clickIds.gclid ? `gclid: "…${clickIds.gclid.slice(-6)}"\n` : '';
  return `// Meta Conversions API (server side, instant)
event_name: "QualifiedLead"
action_source: "website"
user_data: { em: "${short(em)}", ph: "${short(ph)}", fn: "${short(fn)}"${fbc} }
custom_data: { lead_rating: ${score.total}, job: "${mainJob}" }

// Google Ads, enhanced conversions for leads
conversion_action: "Qualified lead (7+)"
${gclid}hashed_email: "${short(em)}"
conversion_value: ${score.total * 100} ZAR`;
}
