/**
 * WhyJukka.jsx
 * Dark section: "the usual building experience" next to "the Jukka way",
 * built only from Jukka's own guarantees, then a quote button.
 * Used in: App.jsx
 */
import { Fragment } from 'react';
import { compare, compareHeads } from '../../data/steps';
import { Container, Kicker, Lede } from '../ui/Primitives';
import { QuoteButton } from '../ui/Actions';
import { CheckIcon, CrossIcon } from '../ui/Icons';

/**
 * @returns {JSX.Element}
 */
export default function WhyJukka() {
  return (
    <section className="dark bg-ink text-white" id="why">
      <Container>
        <div className="rv">
          <Kicker>Why homeowners choose Jukka</Kicker>
          <h2>Building without the usual horror stories</h2>
          <Lede>Most building stress comes from the same few things. This is how we run every site to avoid them.</Lede>
        </div>

        {/* ── Two-column table: odd cells are "usual", even cells are "Jukka" (styled by nth-child in index.css) ── */}
        <div className="vs rv d1">
          <div>{compareHeads[0]}</div>
          <div>{compareHeads[1]}</div>
          {compare.map((row) => (
            <Fragment key={row.topic}>
              <div>
                <CrossIcon />
                <span>
                  <span className="t">{row.topic}</span>
                  {row.usual}
                </span>
              </div>
              <div>
                <CheckIcon />
                <span>
                  <span className="t">{row.topic}</span>
                  {row.jukka}
                </span>
              </div>
            </Fragment>
          ))}
        </div>

        <div className="rv d2 mt-10">
          <QuoteButton>Get my free quote</QuoteButton>
        </div>
      </Container>
    </section>
  );
}
