/**
 * Services.jsx
 * "One team for the whole house": the three Jukka divisions as cards. Each
 * card's link opens the quote flow with that project type pre-selected.
 * On desktop mouse pointers the cards tilt slightly towards the cursor.
 * Used in: App.jsx
 */
import { useRef } from 'react';
import { services } from '../../data/services';
import { prefersReducedMotion } from '../../lib/motion';
import { Container, Lede, SectionHead } from '../ui/Primitives';
import { QuoteButton } from '../ui/Actions';
import { ArrowIcon, CheckIcon } from '../ui/Icons';

/** Only tilt for a real mouse, and never with reduced motion. */
const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover:hover) and (pointer:fine)').matches &&
  !prefersReducedMotion();

/**
 * One service card.
 * @param {{ service: typeof services[number], index: number }} props
 * @returns {JSX.Element}
 */
function ServiceCard({ service: s, index }) {
  const ref = useRef(null);
  const tilt = useRef(canTilt());

  /** Tilts up to 2.5° towards the pointer and lifts the card 4px. */
  const onMove = (e) => {
    if (!tilt.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (tilt.current) ref.current.style.transform = '';
  };

  return (
    // d0/d1/d2 stagger the reveal of the three cards
    <article ref={ref} className={`card rv d${index}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="pic">
        <img src={`/img/${s.img}.webp`} alt={s.alt} loading="lazy" width="900" height="600" />
      </div>
      <div className="body">
        <div className="mb-1.5 text-[14px] text-mute">{s.division}</div>
        <h3>{s.title}</h3>
        <p className="mt-2.5 text-mute">{s.text}</p>
        <ul className="mb-2 mt-4 grid gap-2 text-[15px]">
          {s.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <CheckIcon />
              {p}
            </li>
          ))}
        </ul>
        <QuoteButton preset={s.key} className="more">
          Get a quote for this <ArrowIcon />
        </QuoteButton>
      </div>
    </article>
  );
}

/**
 * @returns {JSX.Element}
 */
export default function Services() {
  return (
    <section id="services">
      <Container>
        <SectionHead
          className="rv mb-12"
          kicker="What we do"
          title="One team for the whole house"
          aside={
            <Lede narrow>
              Each division has its own specialist team, so you get the right professional for the job and one person
              accountable for all of it.
            </Lede>
          }
        />
        <div className="grid grid-cols-3 gap-6 to900:grid-cols-1">
          {services.map((s, i) => (
            <ServiceCard key={s.key} service={s} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
