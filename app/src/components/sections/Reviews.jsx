/**
 * Reviews.jsx
 * "Reviewed on Google": two rows of review cards drifting in opposite
 * directions (pause on hover), then one longer featured review beside a
 * project photo. With reduced motion the rows stop and wrap, and the second
 * row is hidden (see index.css).
 * Used in: App.jsx
 */
import { featuredReview, initials, reviews } from '../../data/reviews';
import { Container, Kicker, Stars } from '../ui/Primitives';

/**
 * One review card in the marquee.
 * @param {{ review: { name: string, text: string }, hidden: boolean }} props
 *   hidden: true for the repeated copy that only exists so the loop has no visible jump
 * @returns {JSX.Element}
 */
function ReviewCard({ review, hidden }) {
  return (
    <div className="rcard" aria-hidden={hidden || undefined}>
      <Stars />
      {/* One string, so the browser shapes the quote as a single text run */}
      <p className="text-[15px] text-ink">{`"${review.text}"`}</p>
      <div className="mt-auto flex items-center gap-2.5 text-[14px] text-mute">
        <span className="av">{initials(review.name)}</span>
        <span>
          <b className="font-semibold text-ink">{review.name}</b>
          <br />
          Google review
        </span>
      </div>
    </div>
  );
}

/**
 * A marquee row: the cards twice over, so translating by -50% loops cleanly.
 * @param {{ items: Array, className: string }} props
 * @returns {JSX.Element}
 */
function ReviewRow({ items, className }) {
  return (
    <div className={className}>
      {[...items, ...items].map((r, i) => (
        <ReviewCard key={i} review={r} hidden={i >= items.length} />
      ))}
    </div>
  );
}

/**
 * @returns {JSX.Element}
 */
export default function Reviews() {
  return (
    <section className="rev overflow-hidden bg-paper pb-[clamp(64px,9vw,120px)]" id="reviews">
      <Container className="rv mb-10">
        <Kicker>What homeowners say</Kicker>
        <h2>Reviewed on Google</h2>
      </Container>

      <ReviewRow items={reviews.slice(0, 4)} className="track" />
      <ReviewRow items={reviews.slice(4)} className="track b" />

      {/* ── Featured review ── */}
      <Container className="rv mt-16 grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-[clamp(24px,5vw,64px)] to860:grid-cols-1">
        <div className="pic aspect-[3/2]">
          <img
            src={`/img/${featuredReview.img}.webp`}
            alt={featuredReview.alt}
            loading="lazy"
            width="800"
            height="459"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <blockquote className="m-0 font-display text-[length:clamp(20px,2.4vw,28px)] font-medium leading-[1.35] tracking-[-0.01em] [text-wrap:pretty]">
            {`"${featuredReview.quote}"`}
          </blockquote>
          <cite className="mt-4 block font-body text-[15px] font-normal not-italic leading-[normal] text-mute">
            <b className="text-ink">{featuredReview.name}</b> · {featuredReview.context}
          </cite>
        </div>
      </Container>
    </section>
  );
}
