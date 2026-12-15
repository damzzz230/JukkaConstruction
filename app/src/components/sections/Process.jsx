/**
 * Process.jsx
 * "From first call to a fixed quote": four numbered steps joined by a line
 * that draws itself when the list scrolls into view, with each number
 * filling navy in turn. Common objections are answered inline.
 * The `.steps` list gets its `in` class from useScrollReveal (App.jsx).
 * Used in: App.jsx
 */
import { steps } from '../../data/steps';
import { Container, Kicker } from '../ui/Primitives';

/**
 * @returns {JSX.Element}
 */
export default function Process() {
  return (
    <section id="process">
      <Container>
        <div className="rv">
          <Kicker>How it works</Kicker>
          <h2>From first call to a fixed quote</h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <div className="n">{i + 1}</div>
              <h3>{s.title}</h3>
              <p className="mt-2 text-[15px] text-mute">{s.text}</p>
              {s.answer && <div className="mt-3 rounded-lg bg-paper px-3 py-2.5 text-[14px] text-ink">{s.answer}</div>}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
