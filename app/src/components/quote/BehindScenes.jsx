/**
 * BehindScenes.jsx
 * Pitch-demo panel under the quote result: a toggle that reveals what Jukka
 * would see for this lead (score out of 10, how each answer counted, how it
 * gets followed up, and the hashed conversion event the ads would receive).
 * Demo only: nothing is sent.
 * Used in: quote/QuoteResult.jsx
 */
import { useRef, useState } from 'react';
import { routes } from '../../lib/leadScore';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * @param {{
 *   score: { total: number, rows: Array<[string, number]>, tier: 'hot'|'warm'|'cold' },
 *   event: string,
 *   source: string
 * }} props
 *   event: conversion-event preview text from leadScore.eventPreview
 *   source: where this visit came from
 * @returns {JSX.Element}
 */
export default function BehindScenes({ score, event, source }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const meterRef = useRef(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (!next) return;
    // Next frame, once the panel is displayed: fill the meter (CSS transition)
    // and bring the panel into view inside the scrolling result screen.
    requestAnimationFrame(() => {
      if (meterRef.current) meterRef.current.style.width = `${score.total * 10}%`;
      panelRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    });
  };

  return (
    <>
      <button type="button" className="btn bts-t" aria-expanded={open} onClick={toggle}>
        {open ? 'Hide the behind-the-scenes view' : 'Show what Jukka sees behind the scenes'}
      </button>
      <div className={`bts ${open ? 'on' : ''}`} ref={panelRef}>
        <h4>Lead score (demo)</h4>
        <div className="sc">
          <b>{score.total}</b>
          <span>out of 10</span> <span className={`tier ${score.tier}`}>{routes[score.tier][0]}</span>
        </div>
        <div className="meter">
          <i ref={meterRef} />
        </div>
        <table>
          <tbody>
            {score.rows.map(([label, points]) => (
              <tr key={label}>
                <td>{label}</td>
                <td>
                  {points > 0 ? '+' : ''}
                  {points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="route">
          <b>What happens now:</b> {routes[score.tier][1]}
        </div>
        <pre>{event}</pre>
        <small>
          Meta and Google only ever get the name, email and number scrambled (SHA-256 hashed), never the raw details.
          Source: {source}. Demo only, nothing was sent.
        </small>
      </div>
    </>
  );
}
