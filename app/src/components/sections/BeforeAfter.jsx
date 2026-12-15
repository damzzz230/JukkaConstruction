/**
 * BeforeAfter.jsx
 * Drag slider comparing before and after photos of six real Jukka jobs,
 * with project chips to switch pairs and a review that answers the
 * "living through a renovation" worry. The first time the slider is 60%
 * visible, the handle wiggles once to show it can be dragged.
 * Used in: sections/OurWork.jsx
 */
import { useEffect, useRef, useState } from 'react';
import { beforeAfter } from '../../data/projects';
import { renovationReview } from '../../data/reviews';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { duration, prefersReducedMotion, triggerStart } from '../../lib/motion';
import { Container, Kicker, Lede } from '../ui/Primitives';
import { DragIcon } from '../ui/Icons';

/**
 * @returns {JSX.Element}
 */
export default function BeforeAfter() {
  const [active, setActive] = useState(0);
  const frameRef = useRef(null);
  const rangeRef = useRef(null);
  const pair = beforeAfter[active];

  /**
   * Moves the handle. Written straight to the DOM (a CSS variable and the
   * range value) because it runs on every drag frame.
   * @param {number} v - handle position, 0–100
   */
  const setX = (v) => {
    frameRef.current.style.setProperty('--x', `${v}%`);
    rangeRef.current.value = v;
  };

  // One-time "drag me" nudge: when 60% of the slider is in view, swing the
  // handle ±14% around the middle with a decaying sine over 1.4s.
  // Skipped with reduced motion. Cleanup kills the trigger and the tween.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let tween;
    const st = ScrollTrigger.create({
      trigger: frameRef.current,
      start: triggerStart.sixty,
      once: true,
      onEnter: () => {
        const state = { p: 0 };
        tween = gsap.to(state, {
          p: 1,
          duration: duration.nudge,
          delay: duration.nudgeDelay,
          ease: 'none',
          onUpdate: () => setX(50 + Math.sin(state.p * Math.PI * 2) * 14 * (1 - state.p)),
        });
      },
    });
    return () => {
      st.kill();
      tween?.kill();
    };
  }, []);

  // The handle shrinks slightly while held; release anywhere on the page
  // ends the drag. Cleanup removes the window listener.
  useEffect(() => {
    const end = () => frameRef.current?.classList.remove('drag');
    window.addEventListener('pointerup', end);
    return () => window.removeEventListener('pointerup', end);
  }, []);

  return (
    <Container className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-[clamp(24px,5vw,64px)] to860:grid-cols-1">
      {/* ── Slider ── */}
      <div className="rv">
        <div className="cmp" ref={frameRef} style={{ '--x': '50%' }}>
          <img
            className="af"
            src={`/img/${pair.file}-after.webp`}
            alt={`After: ${pair.label}`}
            width="596"
            height="632"
            loading="lazy"
          />
          <img
            className="bf"
            src={`/img/${pair.file}-before.webp`}
            alt={`Before: ${pair.label}`}
            width="596"
            height="632"
            loading="lazy"
          />
          <span className="tag l">Before</span>
          <span className="tag r">After</span>
          <div className="hd">
            <b>
              <DragIcon />
            </b>
          </div>
          <input
            ref={rangeRef}
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            aria-label="Drag to compare before and after"
            onChange={(e) => setX(e.target.value)}
            onPointerDown={() => frameRef.current.classList.add('drag')}
          />
        </div>
      </div>

      {/* ── Copy, chips and review ── */}
      <div className="rv d1">
        <Kicker>Real Jukka projects</Kicker>
        <h2>Drag to see the difference</h2>
        <Lede>
          Every photo here is a home we worked on in Johannesburg&apos;s northern suburbs. Pick a project, then drag the
          handle.
        </Lede>
        <div className="chips" role="group" aria-label="Projects">
          {beforeAfter.map((b, i) => (
            <button
              key={b.file}
              type="button"
              className="chip"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {b.label}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-xl border border-line bg-white p-6">
          <h3 className="mb-2.5 text-[17px]">{renovationReview.heading}</h3>
          <p className="text-[17px]">{`"${renovationReview.quote}"`}</p>
          <footer className="mt-3 flex items-center gap-2.5 text-[14px] text-mute">
            <span className="av">{renovationReview.initials}</span>
            <span>
              <b className="text-ink">{renovationReview.name}</b> · Google review
            </span>
          </footer>
        </div>
      </div>
    </Container>
  );
}

