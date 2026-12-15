/**
 * projects.js
 * Jukka's real project photos: before/after pairs for the drag slider, the
 * swipeable gallery, and the "projects like yours" picks on the quote result.
 * Used in: BeforeAfter.jsx, ProjectGallery.jsx, quote/QuoteResult.jsx
 */

/**
 * Before/after pairs. Files are `img/<file>-before.webp` and `img/<file>-after.webp`.
 */
export const beforeAfter = [
  { file: 'ba-fourways-kitchen', label: 'Kitchen, Fourways Gardens' },
  { file: 'ba-dainfern', label: 'Exterior repaint, Dainfern' },
  { file: 'ba-waterfall-bath', label: 'Bathroom, Waterfall Hills' },
  { file: 'ba-woodmead', label: 'Living area, Woodmead' },
  { file: 'ba-wilgeheuwel', label: 'Kitchen, Wilgeheuwel' },
  { file: 'ba-waterfall-p', label: 'Exterior, Waterfall Country Estate' },
];

/** Gallery row. Image is `img/<img>.webp`. */
export const gallery = [
  { img: 'p-waterfall-k', name: 'House K', place: 'Waterfall Country Estate' },
  { img: 'p-kincardine', name: 'House M', place: 'Kincardine Estate, build in progress' },
  { img: 'p-randburg', name: 'House R', place: 'Randburg, kitchen' },
  { img: 'p-sunninghill', name: 'House Z', place: 'Sunninghill' },
  { img: 'p-waterfall-p', name: 'House P', place: 'Waterfall Country Estate' },
  { img: 'p-randpark', name: 'House K', place: 'Randpark Ridge' },
  { img: 'p-olivedale', name: 'House S', place: 'Olivedale, kitchen' },
  { img: 'p-parktown', name: 'House C', place: 'Parktown North, bathroom' },
];

/** Labels for the three picks on the result screen, in order. */
export const pickLabels = ['Closest to your brief', 'Also worth a look', 'For ideas'];

/** Portfolio picks shown after a quote request, keyed by the main project type. */
export const picks = {
  build: [
    { img: 'p-waterfall-k', title: 'House K, Waterfall Country Estate', note: 'Complete home, landscaping and pool' },
    { img: 'p-kincardine', title: 'House M, Kincardine Estate', note: 'New build in progress' },
    { img: 'p-sunninghill', title: 'House Z, Sunninghill', note: 'Double-storey family home' },
  ],
  renovate: [
    { img: 'ba-woodmead-after', title: 'House J, Woodmead', note: 'Open-plan living area makeover' },
    { img: 'p-randpark', title: 'House K, Randpark Ridge', note: 'Covered patio and outdoor living' },
    { img: 'ba-waterfall-p-after', title: 'House P, Waterfall Country Estate', note: 'Exterior refresh' },
  ],
  kb: [
    { img: 'p-randburg', title: 'House R, Randburg', note: 'Kitchen with marble-look island' },
    { img: 'p-parktown', title: 'House C, Parktown North', note: 'Bathroom with backlit mirror' },
    { img: 'ba-fourways-kitchen-after', title: 'House M, Fourways Gardens', note: 'Kitchen remodel' },
  ],
  paint: [
    { img: 'ba-dainfern-after', title: 'House C, Dainfern', note: 'Full exterior repaint' },
    { img: 'ba-waterfall-p-after', title: 'House P, Waterfall Country Estate', note: 'Exterior repaint' },
    { img: 's-paint', title: 'Exterior painting', note: 'Product-trained painting team' },
  ],
};
