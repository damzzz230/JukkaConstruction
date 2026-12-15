/**
 * quote.js
 * Everything the 7-step quote flow asks: project types, suburbs, property
 * ownership, plans, budget scale and start dates, plus the step order and labels.
 * Used in: components/quote/*, components/sections/Finder.jsx
 */

/** Project types: label and the photo used on the option card and preview. */
export const projectTypes = {
  build: { label: 'New home', img: 's-build' },
  renovate: { label: 'Renovation or extension', img: 's-renovate' },
  kb: { label: 'Kitchen or bathroom', img: 'ba-fourways-kitchen-after' },
  paint: { label: 'Painting or waterproofing', img: 's-paint' },
};

export const areas = [
  'Fourways and Lonehill',
  'Waterfall and Midrand',
  'Sandton and Bryanston',
  'Randburg and Northcliff',
  'Other Joburg north',
  'Somewhere else in Gauteng',
];

/** "Is it your property?" answers: tells Jukka who to plan the site meeting with. */
export const ownership = ['Yes, I own it', "I'm buying it", "I'm acting for the owner", 'No, I rent it'];

export const plans = ['Yes, approved plans', 'Plans are being drawn', 'No plans yet', 'Not needed for my job'];

export const timings = ['Within a month', 'In 1 to 3 months', 'In 3 to 6 months', 'Just planning for now'];

/** Step order. `label` feeds the "Next: …" hint in the sheet header. */
export const questionSteps = [
  { id: 'type', label: 'Project' },
  { id: 'area', label: 'Location' },
  { id: 'own', label: 'Property' },
  { id: 'plans', label: 'Plans' },
  { id: 'budget', label: 'Budget' },
  { id: 'when', label: 'Timing' },
  { id: 'you', label: 'Your details' },
];

/**
 * Budget dial values in rand. The step size grows with the amount, so small
 * jobs get fine control and new builds move quickly:
 * R50k–R500k in R25k steps, R500k–R2m in R100k steps, R2m–R10m in R250k steps.
 */
export const budgetValues = (() => {
  const v = [];
  for (let n = 50e3; n < 500e3; n += 25e3) v.push(n);
  for (let n = 500e3; n < 2e6; n += 100e3) v.push(n);
  for (let n = 2e6; n <= 10e6; n += 250e3) v.push(n);
  return v;
})();

/** Where the dial needle rests before the visitor touches it (R500 000). */
export const budgetStart = budgetValues.indexOf(500e3);
/** First index of the "big renovation" band (R2m). */
export const budgetBig = budgetValues.indexOf(2e6);

/**
 * Formats a rand amount with South African spacing, e.g. "R 1 250 000".
 * @param {number} v - amount in rand
 * @returns {string}
 */
export const formatRand = (v) => 'R ' + Math.round(v).toLocaleString('en-ZA').replace(/,/g, ' ').replace(/ /g, ' ');

/**
 * Human label for a budget answer.
 * @param {number|'unsure'|null} i - dial index, 'unsure', or null when unanswered
 * @returns {string|null}
 */
export const budgetLabel = (i) =>
  i === null ? null : i === 'unsure' ? 'Budget not sure' : formatRand(budgetValues[i]) + (i === budgetValues.length - 1 ? '+' : '');

/**
 * Hint under the dial value, matched to the size of the budget.
 * @param {number} i - dial index
 * @returns {string}
 */
export const budgetHint = (i) =>
  i < budgetStart
    ? 'Good for painting, waterproofing or a bathroom'
    : i < budgetBig
      ? 'Typical for kitchens, extensions and bigger renovations'
      : 'In new-home and major renovation territory';

/** Plan answers that mean the client will send plans rather than be measured. */
export const hasPlans = ['Yes, approved plans', 'Plans are being drawn'];
