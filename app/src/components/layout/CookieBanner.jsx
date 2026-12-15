/**
 * CookieBanner.jsx
 * POPIA-style cookie choice. Appears only after the visitor scrolls 60% past
 * the hero (so it never covers the first impression), and never again once a
 * choice is saved. On phones it sits above the sticky quote bar.
 * Used in: App.jsx
 */
import { useEffect, useState } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { demoToasts } from '../../data/site';
import { DemoLink, inlineLinkClass } from '../ui/Actions';

const STORAGE_KEY = 'jk_ck';

/**
 * Reads the saved cookie choice, if storage is available.
 * @returns {string|null} 'essential', 'all' or null
 */
const savedChoice = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

/**
 * @returns {JSX.Element|null}
 */
export default function CookieBanner() {
  // 'waiting' → 'shown' → 'closing' → 'gone'
  const [state, setState] = useState(() => (savedChoice() ? 'gone' : 'waiting'));

  useScrollY((y) => {
    if (state !== 'waiting') return;
    const hero = document.getElementById('top');
    if (hero && y > hero.offsetHeight * 0.6) setState('shown');
  });

  // After the fade-out, take the banner out of the page entirely.
  // Cleanup cancels the timer if the component unmounts mid-fade.
  useEffect(() => {
    if (state !== 'closing') return undefined;
    const t = setTimeout(() => setState('gone'), 400);
    return () => clearTimeout(t);
  }, [state]);

  if (state === 'gone') return null;

  /** Saves the choice and fades the banner out. */
  const choose = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage blocked: the banner still closes for this visit
    }
    setState('closing');
  };

  return (
    <div className={`cookie ${state === 'shown' ? 'on' : ''}`} role="dialog" aria-label="Cookie choice">
      <p>
        <b className="text-ink">Cookies.</b> Essential ones run the site
        <span className="ckx">. Optional ones show us which adverts bring in enquiries</span>.{' '}
        <DemoLink message={demoToasts.legal} className={inlineLinkClass}>
          Policy
        </DemoLink>
      </p>
      <div className="b">
        <button type="button" className="btn btn-line" onClick={() => choose('essential')}>
          Essential only
        </button>
        <button type="button" className="btn btn-main" onClick={() => choose('all')}>
          Accept all
        </button>
      </div>
    </div>
  );
}
