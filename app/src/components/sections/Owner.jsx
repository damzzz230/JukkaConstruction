/**
 * Owner.jsx
 * "Proudly owner led": Ashley's photo, a "20+ years" number that counts up
 * once it is 60% in view, his story, and four quick credentials.
 * Used in: App.jsx
 */
import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsap';
import { duration, ease, prefersReducedMotion, triggerStart } from '../../lib/motion';
import { ownerFacts as facts, ownerYears as YEARS } from '../../data/site';
import { Container, Kicker, Lede } from '../ui/Primitives';

/**
 * @returns {JSX.Element}
 */
export default function Owner() {
  const countRef = useRef(null);

  // Count-up: 0 → 20 over 1.2s with a cubic ease-out, once, when the number
  // is 60% visible. The number lands on its final value straight away with
  // reduced motion. Cleanup kills the trigger and any running tween.
  useEffect(() => {
    const el = countRef.current;
    let tween;
    const st = ScrollTrigger.create({
      trigger: el,
      start: triggerStart.sixty,
      once: true,
      onEnter: () => {
        if (prefersReducedMotion()) {
          el.textContent = YEARS;
          return;
        }
        const state = { v: 0 };
        tween = gsap.to(state, {
          v: YEARS,
          duration: duration.countUp,
          ease: ease.countUp,
          onUpdate: () => {
            el.textContent = Math.round(state.v);
          },
        });
      },
    });
    return () => {
      st.kill();
      tween?.kill();
    };
  }, []);

  return (
    <section id="owner">
      <Container className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-center gap-[clamp(24px,6vw,80px)] to860:grid-cols-1">
        <div className="pic rv aspect-square max-w-[460px]">
          <img
            src="/img/ashley.webp"
            alt="Ashley Svensson, founder of Jukka"
            loading="lazy"
            width="640"
            height="640"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="rv d1">
          <Kicker>Proudly owner led</Kicker>
          <div className="font-display text-[length:clamp(56px,8vw,96px)] font-bold leading-none tracking-[-0.04em] text-navy tabular-nums">
            <span ref={countRef}>0</span>+ years
          </div>
          <h2 className="mt-2 text-[length:clamp(26px,3vw,36px)]">Ashley Svensson grew up on building sites</h2>
          <Lede>
            The son of an architect, Ashley worked his way from hardware retail to site foreman, partner and director
            before founding Jukka. He has delivered luxury homes and renovations across Johannesburg, including
            Waterfall Estate, and still runs every project personally.
          </Lede>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
            {facts.map((f) => (
              <div key={f.label}>
                <small className="block text-[14px] text-mute">{f.label}</small>
                <b className="font-display text-[17px] font-semibold leading-[normal]">{f.value}</b>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
