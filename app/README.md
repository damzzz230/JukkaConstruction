# Jukka Construction redesign (React build)

The Jukka redesign concept rebuilt on Athea Digital's standard stack. It matches `../index.html`, which stays as the visual and behavioural reference. This is a concept: the quote form stores a demo lead in `localStorage` and sends nothing.

## Stack

| Package | Version | Why |
|---|---|---|
| react, react-dom | ^18.3.1 | House standard |
| vite | ^6 | Vite 7+ clashes with the plugin-react peer range |
| @vitejs/plugin-react | ^4.3 | Matches Vite 6 |
| tailwindcss | ^3.4 | Uses `tailwind.config.js`, which maps the brand tokens |
| postcss, autoprefixer | latest | Tailwind v3 pipeline |
| gsap | ^3.12 | ScrollTrigger reveals, count-up, before/after nudge |
| framer-motion | ^11 | Toast enter/exit (React 18 compatible). Loaded with `LazyMotion` to keep the bundle small |
| lenis | ^1.1 | Smooth scroll (the `lenis` package, not `@studio-freight/lenis`) |

There's no 3D on this site, so Three.js and R3F aren't installed. If 3D is ever added, pin `@react-three/fiber@^8.17` and `@react-three/drei@^9`, because v9/v10 need React 19.

`.npmrc` sets `legacy-peer-deps=true`, so local and Netlify installs resolve the same way.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve dist/ locally
```

These also work from the project root (one level up). A small `package.json` there forwards `dev`, `build` and `preview` to this folder, and `npm run setup` runs `npm install` here. Extra flags pass through, e.g. `npm run dev -- --port 3000`. Netlify still uses this folder as its Base directory.

## Where to edit

- **Copy and images:** `src/data/`
  - `site.js`: nav, hero, slides, credentials strip, footer, contact details, demo messages
  - `services.js`: the three divisions
  - `projects.js`: before/after pairs, gallery, "projects like yours" picks
  - `steps.js`: process steps and the comparison table
  - `reviews.js`: Google review excerpts (never reword them)
  - `quote.js`: quote-flow questions, options and budget scale
- **Brand:** colours, radius and easings in `src/styles/tokens.css`, mapped into Tailwind in `tailwind.config.js`. Fonts (Poppins, Open Sans) load in `index.html`.
- **Images:** `public/img/` (same file names as the original `img/` folder).
- **Sections:** one component each in `src/components/sections/`; nav, footer, sticky bar, cookie banner and toasts in `src/components/layout/`; the quote flow in `src/components/quote/`.

### How the styling is split

- Layout, spacing, type and colour use Tailwind utilities in the JSX.
- Stateful widgets (slideshow, marquees, before/after slider, process line, quote sheet, budget dial, cookie banner) are plain CSS in `src/index.css`. They're ported from the original in the same order, with tokens in place of hex values. That CSS sits between Tailwind's components and utilities output so it isn't purged.
- Breakpoints copy the original's max-width queries: `to960:`, `to900:`, `to860:`, `to760:`, `to700:`, `to640:`, `to560:`, `to420:` and `from861:`.

### Motion

- **Lenis** smooth scroll is synced to the GSAP ticker (`src/hooks/useLenis.js`). In-page links scroll through Lenis, which applies the 80px `scroll-padding-top`.
- **GSAP ScrollTrigger** adds `.in` to `.rv` blocks and the process list (`useScrollReveal.js`) and runs the "20+ years" count-up and the before/after nudge.
- **Framer Motion** animates the toasts.
- The hero zoom, word rise, crossfade and marquees stay CSS, as in the original.
- `prefers-reduced-motion`: Lenis, autoplay, the nudge and the marquees are off, and everything shows straight away.

## Before go-live

- `TODO(client)`: connect the quote form to a real endpoint (inbox, WhatsApp, CRM) in `src/components/quote/QuoteFlow.jsx` (`submit`). Pass the UTM source and click IDs through, and flag honeypot hits server side.
- Write the POPIA privacy policy, terms and cookie policy. The links currently show a placeholder toast.
- Replace the demo phone and WhatsApp toasts with real `tel:` and `wa.me` links (`src/components/ui/Actions.jsx`, `DemoLink`).
- Tune the lead-score weights with Ashley after the first 30 leads (`src/lib/leadScore.js`).
- Remove the concept strip (`src/components/layout/DemoStrip.jsx`) and the behind-the-scenes panel when this replaces the live site.

## Deploy to Netlify

Connect the Git repo in Netlify. It reads `netlify.toml`: build `npm run build`, publish `dist`, Node 20, plus an SPA fallback. If the repo root is the parent folder, set **Base directory** to `app` in Netlify.

## Custom domain (domains.co.za)

1. In Netlify, go to Domain management, add the domain and note the `<site>.netlify.app` name.
2. In the domains.co.za DNS manager, set an **A record** `@` to `75.2.60.5` and a **CNAME** `www` to `<site>.netlify.app`. Remove any old conflicting A/AAAA records.
3. Wait for propagation (usually minutes, up to 24–48h), then in Netlify choose HTTPS, then Verify DNS, then Provision certificate.
4. If SSL is stuck, check that no old records remain, then click "Renew certificate".

## Troubleshooting

| Symptom | Fix |
|---|---|
| `ERESOLVE unable to resolve dependency tree` | Check that `.npmrc` has `legacy-peer-deps=true`, then delete `node_modules` and `package-lock.json` and reinstall |
| plugin-react peer warning about Vite | Vite got bumped past 6. Re-pin `vite@^6` |
| Animations fire twice in dev | StrictMode double-mounts. Effects use `gsap.context()` / trigger `kill()` in cleanup, so keep that pattern in new code |
| ScrollTrigger positions wrong after load | `ScrollTrigger.refresh()` runs on window load. Call it again after any late layout change |
| A reveal never shows | The element needs the `rv` class inside `<main>`, and the class names must stay literal strings in the JSX |
| Netlify 404 on page refresh | The SPA redirect is missing from `netlify.toml` |
| Netlify build fails but local works | Node version mismatch (`NODE_VERSION`), `.npmrc` not committed, or Base directory not set to `app` |
