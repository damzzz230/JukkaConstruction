/**
 * Finder.jsx
 * "Not sure where to start?": four photo buttons, one per project type.
 * Each opens the quote flow with that type already picked, so the visitor
 * starts answering straight away.
 * Used in: App.jsx
 */
import { projectTypes } from '../../data/quote';
import { Container, Kicker, Lede } from '../ui/Primitives';
import { QuoteButton } from '../ui/Actions';

/**
 * @returns {JSX.Element}
 */
export default function Finder() {
  return (
    <section className="bg-paper" id="start">
      <Container>
        <div className="rv">
          <Kicker>Not sure where to start?</Kicker>
          <h2>Answer 6 quick questions, get a quote that fits</h2>
          <Lede>
            Takes about a minute. Tell us what you&apos;re planning and we&apos;ll come back with the right team and next
            steps.
          </Lede>
        </div>
        <div className="rv d1 mt-10 grid grid-cols-4 gap-4 to760:grid-cols-2 to760:gap-3">
          {Object.entries(projectTypes).map(([key, t]) => (
            <QuoteButton key={key} preset={key} className="opt">
              <img src={`/img/${t.img}.webp`} alt="" loading="lazy" />
              <span>{t.label}</span>
            </QuoteButton>
          ))}
        </div>
      </Container>
    </section>
  );
}
