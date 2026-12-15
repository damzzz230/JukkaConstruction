/**
 * services.js
 * The three Jukka divisions shown as cards in the Services section.
 * `key` is also the quote-flow project type the card's link pre-selects.
 * Used in: components/sections/Services.jsx
 */
export const services = [
  {
    key: 'build',
    division: 'Jukka Construction',
    title: 'New homes',
    img: 's-build',
    alt: 'Foundations being cast on a new home site',
    text: 'We manage your build from the first quote to the final touches, working closely with you to bring the home you want to life.',
    points: ['Full project management', 'Precise budgets and controlled payments', 'Sites monitored daily'],
  },
  {
    key: 'renovate',
    division: 'Jukka Renovate',
    title: 'Renovations and extensions',
    img: 's-renovate',
    alt: 'Extension with stone cladding on a renovated home',
    text: 'Love your home too much to move? Not sure where to start? We give realistic solutions and honest budget guidance.',
    points: ['Kitchens, bathrooms, whole homes', 'Budget guidance before you commit', 'Time and materials used carefully'],
  },
  {
    key: 'paint',
    division: 'Jukka Paint and Waterproofing',
    title: 'Painting and waterproofing',
    img: 's-paint',
    alt: 'Painter working on a house exterior',
    text: "Product-trained teams who repaint and fix waterproofing to the supplier's specification, so the work is guaranteed.",
    points: ['Interior and exterior painting', 'Roof and wall waterproofing', 'Done to supplier specifications'],
  },
];
