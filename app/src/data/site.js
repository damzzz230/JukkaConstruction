/**
 * site.js
 * Site-wide copy and contact details: nav links, phone, footer columns,
 * hero text, credentials strip and the demo toast messages.
 * Used in: Nav, Hero, TrustStrip, Owner, Footer, StickyBar, CookieBanner, FinalCta, QuoteFlow
 */

/** Contact details shown in the nav, footer and sticky bar. */
export const contact = {
  phone: '071 460 2389',
  email: 'admin@jukka.co.za',
  area: 'Fourways, Johannesburg',
  hours: 'Mon to Fri, 8am to 5pm',
};

/** Top navigation anchors (desktop only). */
export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our work' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#process', label: 'How it works' },
];

/** Hero copy. The headline is split into rising words by Hero.jsx. */
export const hero = {
  headline: 'Your home, built or renovated on time and on budget',
  sub: 'Owner-led residential builders in Fourways, Johannesburg. New homes, renovations, painting and waterproofing, managed from the first quote to the final touches.',
  proof: ['5-star Google reviews', 'NHBRC registered builder'],
};

/**
 * Hero slideshow photos. Each has a desktop file (`img/<file>.webp`) and a
 * phone crop (`img/<file>-m.webp`).
 */
export const slides = [
  { file: 'hero-1', caption: 'A completed double-storey home with pool, Johannesburg north' },
  { file: 'hero-2', caption: 'House K, Waterfall Country Estate' },
  { file: 'hero-3', caption: 'Kitchen, House R, Randburg' },
  { file: 'hero-4', caption: 'New build under way at sunset' },
];

/** Credentials marquee under the hero. */
export const trust = [
  'NHBRC registered builder',
  'PMI-certified project management',
  '20+ years in residential construction',
  'New builds, renovations, paint and waterproofing',
  'Member of TAB and BNI',
  'Based in Fourways, Johannesburg',
];

/** Years in residential construction ("20+ years", counts up from 0). */
export const ownerYears = 20;

/** Ashley's four quick credentials in the owner section. */
export const ownerFacts = [
  { label: 'Project management', value: 'PMI certified' },
  { label: 'Registration', value: 'NHBRC registered' },
  { label: 'Based in', value: 'Fourways, Johannesburg' },
  { label: 'Member of', value: 'TAB and BNI' },
];

/** Footer link columns. `open: true` opens the quote flow instead of scrolling. */
export const footerCols = [
  {
    title: 'Services',
    links: [
      { href: '#services', label: 'New homes' },
      { href: '#services', label: 'Renovations' },
      { href: '#services', label: 'Painting' },
      { href: '#services', label: 'Waterproofing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#work', label: 'Our projects' },
      { href: '#reviews', label: 'Testimonials' },
      { href: '#owner', label: 'About Ashley' },
      { href: '#start', label: 'Get a quote', open: true },
    ],
  },
];

/** Messages shown when a demo-only link is used. */
export const demoToasts = {
  call: `Demo: on the live site this calls Jukka on ${contact.phone}.`,
  whatsapp: 'Demo: on the live site this opens WhatsApp with the enquiry pre-filled.',
  legal: 'Placeholder: POPIA privacy policy, terms and cookie policy get written for the live site.',
  privacy: 'Placeholder: POPIA privacy policy gets written for the live site.',
};
