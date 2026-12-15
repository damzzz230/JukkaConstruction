/**
 * ProjectGallery.jsx
 * "Recent homes": a sideways-scrolling row of project photos that snaps card
 * by card, with the next card peeking in. Arrow buttons (desktop) and the
 * left/right keys move one card at a time.
 * Used in: sections/OurWork.jsx
 */
import { useRef } from 'react';
import { gallery } from '../../data/projects';
import { Container, SectionHead } from '../ui/Primitives';
import { ChevronLeft, ChevronRight } from '../ui/Icons';

/** Gap between cards in px, matching `.row { gap: 16px }`. */
const GAP = 16;

/**
 * @returns {JSX.Element}
 */
export default function ProjectGallery() {
  const rowRef = useRef(null);

  /**
   * Scrolls the row by one card width.
   * @param {1|-1} dir - 1 for next, -1 for previous
   */
  const move = (dir) => {
    const row = rowRef.current;
    const step = row.querySelector('.proj').offsetWidth + GAP;
    row.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
  };

  return (
    <div className="mt-[clamp(64px,8vw,96px)]">
      <Container>
        <SectionHead
          className="rv mb-6"
          kicker="Project gallery"
          title="Recent homes"
          aside={
            <div className="arrows">
              <button type="button" aria-label="Previous projects" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <button type="button" aria-label="Next projects" onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </div>
          }
        />
      </Container>
      {/* data-lenis-prevent-horizontal: sideways trackpad swipes scroll the row natively, not the page */}
      <div
        className="row"
        ref={rowRef}
        tabIndex={0}
        aria-label="Project photos, scroll sideways"
        onKeyDown={onKeyDown}
        data-lenis-prevent-horizontal=""
      >
        {gallery.map((p, i) => (
          <figure key={i} className="proj">
            <div className="pic">
              <img src={`/img/${p.img}.webp`} alt={`${p.name}, ${p.place}`} loading="lazy" width="800" height="459" />
            </div>
            <figcaption className="px-0.5 pt-3.5 font-semibold">
              {p.name}
              <small className="block text-[14px] font-normal text-mute">{p.place}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
