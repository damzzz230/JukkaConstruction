/**
 * reviews.js
 * Excerpts of Jukka's public Google reviews, trimmed with ellipses, never
 * reworded. The first four fill the top marquee row, the rest the bottom row.
 * Used in: components/sections/Reviews.jsx, components/sections/BeforeAfter.jsx
 */
export const reviews = [
  { name: 'Grant Steward', text: 'Outstanding construction company! The build was delivered on time with flawless finishes and true attention to detail from start to finish.' },
  { name: 'Gabby Metcalf', text: 'Exceptionally professional… Cleanest sites and professional registered building contractors.' },
  { name: 'Aadil Minty', text: "Ashley and his crew are just superb from start to finish. Whether it's home renovations or building a new home, I highly recommend Jukka…" },
  { name: 'Timothy Robson', text: "Jukka is the last builder you'll ever need." },
  { name: 'Ndivhuho Mulaudzi Sikhwivhilu', text: 'Good customer services and very professional services.' },
  { name: 'Aidan Norton', text: 'Ashley and his Jukka team completed all the scheduled work 3 weeks before the proposed end-date.' },
  { name: 'Joanne Kelham', text: 'The communication you have with your clients is excellent and the response to any queries or concerns was immediate.' },
  { name: 'Hannes Kerber', text: 'Delivery, expert advise, transparency, cost control and an absolute level of integrity.' },
];

/** Long review featured under the marquee, next to a project photo. */
export const featuredReview = {
  quote:
    'Ashley has been able to meet expectations and has delivered according to plan in a very professional, but personal manner with the right attention to detail.',
  name: 'Hannes Kerber',
  context: 'new family home, Waterfall Country Estate · Google review',
  img: 'p-waterfall-p',
  alt: 'Living area with a bar counter in a Waterfall Country Estate home',
};

/** Review that answers the "living through a renovation" worry next to the slider. */
export const renovationReview = {
  heading: 'Worried about living through a renovation?',
  quote:
    'Your team of plumbers, tilers, plasters etc. were a pleasure to work with and most importantly you stuck to my 6 week timeline.',
  name: 'Joanne Kelham',
  initials: 'JK',
};

/**
 * Turns a reviewer's name into the initials shown in their avatar circle.
 * @param {string} name - full name
 * @returns {string} up to two capital letters
 */
export const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
