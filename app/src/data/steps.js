/**
 * steps.js
 * Jukka's four-step process, plus the "usual experience vs the Jukka way"
 * comparison rows. `answer` is the inline objection answer (optional).
 * Used in: components/sections/Process.jsx, components/sections/WhyJukka.jsx
 */
export const steps = [
  {
    title: 'Get in touch',
    text: "Answer a few questions, call, or email with the details of your project. We'll set up a meeting.",
  },
  {
    title: 'Send plans',
    text: 'If you have architectural plans, send us a copy so we can get to know the project.',
    answer: 'No plans yet? No problem, we take measurements when we meet.',
  },
  {
    title: 'Meet on site',
    text: 'Every renovation is different, so we meet you on site to talk through ideas and assess the scope.',
  },
  {
    title: 'Get your quote',
    text: 'Once we have plans or measurements, you get an obligation-free quote.',
    answer: 'Quotes take up to 14 working days, because we price with real suppliers rather than guess.',
  },
];

/** Column headings for the comparison table. */
export const compareHeads = ['The usual building experience', 'The Jukka way'];

/** Comparison rows, built only from Jukka's own guarantees. */
export const compare = [
  { topic: 'Quote', usual: 'A single number on a page', jukka: 'A detailed costing of every building and material item' },
  { topic: 'Budget', usual: 'Surprise extras halfway through', jukka: 'Precise budgets with controlled processes and payments' },
  { topic: 'Updates', usual: 'Chasing the builder for news', jukka: 'An open-door policy and regular progress updates' },
  { topic: 'Site', usual: 'Nobody clearly in charge', jukka: 'Owner-led team, sites monitored every day' },
  { topic: 'Finish', usual: 'Dates that keep slipping', jukka: 'Every step planned so the project lands on time' },
];
