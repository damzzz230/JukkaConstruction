/**
 * QuoteResult.jsx
 * Shown after the details are "sent": a drawn tick, a thank-you, three
 * portfolio projects like theirs, what happens next, and a clear note that
 * this demo sent nothing (with the visit source it would have been tagged with),
 * then the "behind the scenes" lead-score panel for the pitch.
 * Used in: quote/QuoteFlow.jsx
 */
import { pickLabels, picks } from '../../data/projects';
import { hasPlans } from '../../data/quote';
import BehindScenes from './BehindScenes';

/**
 * @param {{ firstName: string, main: string, plans: string|null, source: string, score: Object, event: string }} props
 *   main: main project type key, picks the matching portfolio
 *   plans: the visitor's answer to "Do you have plans?"
 *   source: where this visit came from (UTM / referrer / direct)
 *   score / event: lead score and conversion preview for the behind-the-scenes panel
 * @returns {JSX.Element}
 */
export default function QuoteResult({ firstName, main, plans, source, score, event }) {
  return (
    <>
      <svg
        className="check"
        viewBox="0 0 64 64"
        fill="none"
        style={{ stroke: 'var(--navy)' }}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="29" />
        <path d="M20 33l8 8 16-17" />
      </svg>
      <h3 className="mt-4">Thanks {firstName}, we&apos;ve got your project</h3>
      <p className="hint !text-[15px]">
        Ashley&apos;s team will be in touch to set up a site meeting. Here are projects like yours while you wait.
      </p>

      {/* ── Projects like yours ── */}
      <div className="picks">
        {picks[main].map((p, i) => (
          <div key={p.img} className="pk">
            <img src={`/img/${p.img}.webp`} alt="" loading="lazy" />
            <div>
              <em>{pickLabels[i]}</em>
              <b>{p.title}</b>
              <small>{p.note}</small>
            </div>
          </div>
        ))}
      </div>

      {/* ── Next steps ── */}
      <h3 className="mt-6 !text-[17px]">What happens next</h3>
      <ol className="nx">
        <li>
          <b>1</b>We call you to book a site meeting.
        </li>
        <li>
          <b>2</b>
          {hasPlans.includes(plans) ? 'You send us your plans.' : 'We take measurements on site.'}
        </li>
        <li>
          <b>3</b>You get an obligation-free quote, within 14 working days.
        </li>
      </ol>

      <div className="note">
        <b className="text-ink">Demo only:</b> nothing was sent. On the live site this lead goes straight to Jukka&apos;s
        inbox, WhatsApp and lead pipeline, tagged with where the visitor came from (this visit: {source}).
      </div>
      <BehindScenes score={score} event={event} source={source} />
    </>
  );
}
