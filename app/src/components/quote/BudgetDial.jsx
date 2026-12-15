/**
 * BudgetDial.jsx
 * Step 4 of the quote flow: a ruler the visitor drags or flicks sideways to
 * set a rough budget. The amount rolls digit by digit like an odometer, and
 * a hint underneath says what that budget usually covers. Arrow, Page and
 * Home/End keys work too, and "I'm not sure yet" is always an option.
 * Used in: quote/QuoteFlow.jsx
 */
import { useEffect, useRef } from 'react';
import { budgetHint, budgetLabel, budgetStart, budgetValues, formatRand } from '../../data/quote';
import { prefersReducedMotion } from '../../lib/motion';

/** Pixels of drag per budget step; the ruler ticks are drawn on this scale. */
const PX = 14;
const LAST = budgetValues.length - 1;
/** Keys that nudge the dial, and by how many steps. */
const KEY_STEPS = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };

/**
 * @param {{
 *   value: number|'unsure'|null,
 *   onChange: (v: number|'unsure') => void,
 *   active: boolean
 * }} props
 *   value: dial index, 'unsure', or null before the visitor touches it
 *   active: true while this step is on screen (re-syncs the ruler position)
 * @returns {JSX.Element}
 */
export default function BudgetDial({ value, onChange, active }) {
  const ticksRef = useRef(null);
  const pos = useRef(null); // fractional dial position while dragging/gliding
  const vel = useRef(0); // steps per frame, for the flick glide
  const raf = useRef(0);
  const drag = useRef({ on: false, x: 0, t: 0 });
  // Latest value/onChange for the glide loop, which outlives a single render
  const latest = useRef({ value, onChange });
  latest.current = { value, onChange };

  const index = value === null || value === 'unsure' ? null : value;

  // ── Text shown in the big number ──
  const text = index === null ? (value === 'unsure' ? 'Not sure' : formatRand(budgetValues[budgetStart])) : budgetLabel(index);
  // `roll` remembers the previous text so changed digits can roll in.
  // `n` changes every time so those spans remount and replay the animation.
  // Worked out during render (idempotent, so StrictMode's double render is safe).
  const rollRef = useRef({ text, prev: '', n: 0 });
  if (rollRef.current.text !== text) {
    rollRef.current = { text, prev: rollRef.current.text, n: rollRef.current.n + 1 };
  }
  const roll = rollRef.current;

  /** Slides the ruler so the current position sits under the needle. */
  const placeTicks = () => {
    const p = pos.current ?? budgetStart;
    if (ticksRef.current) ticksRef.current.style.backgroundPosition = `${-p * PX}px 60%, ${-p * PX}px 70%`;
  };

  // Re-place the ruler when the step comes on screen (it may have changed
  // while hidden, for example after "I'm not sure yet").
  useEffect(() => {
    if (active) placeTicks();
  }, [active]);

  // Stop any glide if the dial unmounts mid-flick
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /**
   * Moves the dial to a (possibly fractional) position.
   * @param {number} f - target position in steps
   * @param {boolean} [snap] - settle on the nearest whole step
   */
  const setIndex = (f, snap = false) => {
    pos.current = Math.max(0, Math.min(LAST, f));
    const i = Math.round(pos.current);
    if (latest.current.value !== i) latest.current.onChange(i);
    if (snap) pos.current = i;
    placeTicks();
  };

  // ── Pointer drag with flick-to-glide ──
  const onPointerDown = (e) => {
    drag.current = { on: true, x: e.clientX, t: performance.now() };
    cancelAnimationFrame(raf.current);
    vel.current = 0;
    if (pos.current === null) pos.current = budgetStart;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!drag.current.on) return;
    // Dragging left moves to higher amounts, like pulling a tape measure
    const dx = drag.current.x - e.clientX;
    const now = performance.now();
    vel.current = (dx / PX / Math.max(1, now - drag.current.t)) * 16;
    drag.current.x = e.clientX;
    drag.current.t = now;
    setIndex(pos.current + dx / PX);
  };

  const endDrag = () => {
    if (!drag.current.on) return;
    drag.current.on = false;
    if (prefersReducedMotion() || Math.abs(vel.current) < 0.05) {
      setIndex(pos.current, true);
      return;
    }
    // Flick: keep moving with friction (8% per frame) until slow, then snap
    const glide = () => {
      vel.current *= 0.92;
      if (Math.abs(vel.current) < 0.03) {
        setIndex(pos.current, true);
        return;
      }
      setIndex(pos.current + vel.current);
      raf.current = requestAnimationFrame(glide);
    };
    raf.current = requestAnimationFrame(glide);
  };

  const onKeyDown = (e) => {
    const from = index ?? budgetStart;
    if (e.key in KEY_STEPS) {
      e.preventDefault();
      setIndex(from + KEY_STEPS[e.key], true);
    }
    if (e.key === 'Home') {
      e.preventDefault();
      setIndex(0, true);
    }
    if (e.key === 'End') {
      e.preventDefault();
      setIndex(LAST, true);
    }
  };

  // ── Odometer digits ──
  const rm = prefersReducedMotion();
  const up = index !== null && roll.prev && parseInt(roll.text.replace(/\D/g, ''), 10) > parseInt(roll.prev.replace(/\D/g, ''), 10);
  const padded = roll.prev.padStart(roll.text.length);
  const label =
    index === null
      ? value === 'unsure'
        ? "That's fine, we'll talk it through"
        : 'Drag to set your budget'
      : budgetHint(index);

  return (
    <div className="dial">
      {/* Grey until the visitor picks something, so the default doesn't read as an answer */}
      <div className="dval" aria-hidden="true" style={value === null ? { color: 'var(--control)' } : undefined}>
        {[...roll.text].map((c, k) => {
          const changed = c !== padded[k] && roll.prev && !rm;
          return (
            <span key={`${roll.n}-${k}`} className={changed ? (up ? 'u' : 'd') : undefined}>
              {c === ' ' ? ' ' : c}
            </span>
          );
        })}
      </div>
      <div className="dlab">{label}</div>
      <div
        className="ruler"
        tabIndex={0}
        role="slider"
        aria-label="Budget"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={index ?? 0}
        aria-valuetext={index === null ? 'Not set' : budgetLabel(index)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        <div className="ticks" ref={ticksRef} />
        <div className="needle" />
      </div>
      <div className="dhint">
        <span>Lower</span>
        <span>Higher</span>
      </div>
      <button type="button" className="chip unsure" aria-pressed={value === 'unsure'} onClick={() => onChange('unsure')}>
        I&apos;m not sure yet
      </button>
    </div>
  );
}
