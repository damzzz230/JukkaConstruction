/**
 * Hero.jsx
 * Full-screen slideshow of Jukka's finished homes with a slow zoom on each
 * photo, the headline rising in word by word, the main quote button and the
 * proof row. Photos change every 6s; the dots double as progress bars.
 * Used in: App.jsx
 */
import { Fragment, useEffect, useState } from 'react';
import { hero, slides } from '../../data/site';
import { duration, prefersReducedMotion } from '../../lib/motion';
import { Container, Stars } from '../ui/Primitives';
import { QuoteButton } from '../ui/Actions';
import { ArrowIcon } from '../ui/Icons';

/**
 * @returns {JSX.Element}
 */
export default function Hero() {
  const [current, setCurrent] = useState(0);
  // Bumps on every slide change (auto or dot click) to restart the 6s timer
  const [turn, setTurn] = useState(0);
  // Slides 2–4 only start downloading after the page has loaded, so the
  // first photo gets the full connection
  const [pageLoaded, setPageLoaded] = useState(false);

  /** Shows slide i (wraps around) and restarts the timer. */
  const show = (i) => {
    setCurrent((i + slides.length) % slides.length);
    setTurn((t) => t + 1);
  };

  // Wait for window load before fetching the other slides and starting
  // autoplay. Cleanup removes the listener if we unmount first.
  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);

  // Autoplay: next slide after 6s. No autoplay with reduced motion.
  // Cleanup clears the pending timer whenever the slide changes.
  useEffect(() => {
    if (!pageLoaded || prefersReducedMotion()) return undefined;
    const t = setTimeout(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setTurn((n) => n + 1);
    }, duration.slide * 1000);
    return () => clearTimeout(t);
  }, [pageLoaded, turn]);

  const words = hero.headline.split(' ');

  return (
    // At least one screen tall (600px minimum), but allowed to grow: on short
    // screens (e.g. 1440x700, 375x667) the bottom-anchored copy used to push
    // up under the fixed nav. Fixed in the port; the reference still overlaps.
    <header className="relative -mt-[30px] flex min-h-[max(600px,100svh)] flex-col overflow-hidden bg-ink text-white" id="top">
      {/* ── Slides ── */}
      <div className="absolute inset-0">
        {slides.map((s, i) => {
          // First slide loads immediately (it's the LCP image); the rest wait for page load
          const load = i === 0 || pageLoaded;
          return (
            <div key={s.file} className={`slide ${i === current ? 'on' : ''}`}>
              <picture>
                <source media="(max-width:699px)" srcSet={load ? `/img/${s.file}-m.webp` : undefined} />
                <img
                  src={load ? `/img/${s.file}.webp` : undefined}
                  alt={s.caption}
                  width="1200"
                  height="800"
                  {...(i === 0 ? { fetchpriority: 'high' } : {})}
                />
              </picture>
            </div>
          );
        })}
      </div>
      <div className="hero-shade" />

      {/* ── Copy ── */}
      {/* pt is the highest the copy may sit. Desktop: clear the fixed nav (it covers ~104px
          of the hero) plus a 16px gap, the reference's gap at 1745x835. Phones (<=700px): the
          slide dots sit at 120-164px with their bar at ~142px, so start at 140px, where the
          reference's headline sits at 375x812. Sizes that already fit are unchanged. */}
      <Container className="relative z-[2] flex w-full flex-1 flex-col justify-end pb-[clamp(96px,14vh,140px)] pt-[120px] to700:pt-[140px]">
        {/* Size also follows screen height (10svh) so short desktop windows keep the copy on one screen */}
        <h1 className="max-w-[13ch] text-[length:clamp(40px,min(6.6vw,10svh),80px)] font-bold leading-[1.02] tracking-[-0.03em]">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="hero-word">
                {/* Each word starts 60ms after the previous one */}
                <span style={{ animationDelay: `${0.15 + i * 0.06}s` }}>{w}</span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>
        <p className="fade-in mt-5 max-w-[44ch] text-[length:clamp(17px,1.6vw,19px)] text-hero-text [animation-delay:.7s]">
          {hero.sub}
        </p>
        <div className="fade-in mt-8 flex flex-wrap gap-3 [animation-delay:.9s]">
          <QuoteButton>
            Get my free quote <ArrowIcon />
          </QuoteButton>
          <a className="btn btn-line" href="#work">
            See our work
          </a>
        </div>
        <div className="fade-in mt-7 flex flex-wrap gap-6 text-[14px] text-proof-text [animation-delay:1.1s]">
          <span className="flex items-center gap-2">
            {/* The original's `.proof span` rule also reached the stars, spacing them 8px apart */}
            <Stars className="gap-2" />
            {hero.proof[0]}
          </span>
          <span className="flex items-center gap-2">{hero.proof[1]}</span>
        </div>
      </Container>

      {/* ── Slide dots (also progress bars) ── */}
      <div className="dots" role="tablist" aria-label="Choose photo">
        {slides.map((s, i) => (
          <button
            key={s.file}
            type="button"
            role="tab"
            aria-label={`Photo ${i + 1}`}
            aria-selected={i === current}
            className={i === current ? 'on' : ''}
            onClick={() => show(i)}
          >
            <i />
          </button>
        ))}
      </div>
      <div className="caption" aria-live="polite">
        {slides[current].caption}
      </div>
    </header>
  );
}
