/**
 * Options.jsx
 * The two answer styles in the quote flow:
 * - TypeOptions: photo cards, multi-select, first pick marked "Main job"
 * - ChoiceOptions: radio-style buttons, single select
 * Both only report clicks; QuoteFlow owns the answers.
 * Used in: quote/QuoteFlow.jsx
 */
import { projectTypes } from '../../data/quote';
import { CheckIcon } from '../ui/Icons';

/**
 * Project type cards (step 1).
 * @param {{ selected: string[], onToggle: (key: string) => void }} props
 * @returns {JSX.Element}
 */
export function TypeOptions({ selected, onToggle }) {
  return (
    <div className="opts">
      {Object.entries(projectTypes).map(([key, t]) => (
        <button
          key={key}
          type="button"
          className="opt"
          aria-pressed={selected.includes(key)}
          onClick={() => onToggle(key)}
        >
          <img src={`/img/${t.img}.webp`} alt="" loading="lazy" />
          <span>{t.label}</span>
          <span className="tick">
            <CheckIcon />
          </span>
          {/* Only label the main job once there is more than one pick */}
          {selected[0] === key && selected.length > 1 && <span className="main">Main job</span>}
        </button>
      ))}
    </div>
  );
}

/**
 * Single-choice answers (location, plans, timing).
 * @param {{ options: string[], value: string|null, onPick: (v: string) => void }} props
 * @returns {JSX.Element}
 */
export function ChoiceOptions({ options, value, onPick }) {
  return (
    <div className="row2">
      {options.map((o) => (
        <button key={o} type="button" className="dot" aria-pressed={value === o} onClick={() => onPick(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}
