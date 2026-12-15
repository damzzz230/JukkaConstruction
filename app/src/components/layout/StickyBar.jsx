/**
 * StickyBar.jsx
 * Phone and tablet only (860px and below): a bar pinned to the bottom with
 * the quote button and a call button. It slides up once the visitor is 70%
 * of the way past the hero, and hides while the quote sheet is open.
 * Used in: App.jsx
 */
import { useState } from 'react';
import { useUi } from '../../context/UiContext';
import { useScrollY } from '../../hooks/useScrollY';
import { demoToasts } from '../../data/site';
import { DemoLink, QuoteButton } from '../ui/Actions';
import { PhoneIcon } from '../ui/Icons';

/**
 * @returns {JSX.Element}
 */
export default function StickyBar() {
  const { quote } = useUi();
  const [pastHero, setPastHero] = useState(false);

  useScrollY((y) => {
    const hero = document.getElementById('top');
    setPastHero(!!hero && y > hero.offsetHeight * 0.7);
  });

  return (
    <div className={`sbar ${pastHero && !quote.open ? 'on' : ''}`}>
      <QuoteButton>Get my free quote</QuoteButton>
      <DemoLink message={demoToasts.call} className="btn call" aria-label="Call Jukka">
        <PhoneIcon />
      </DemoLink>
    </div>
  );
}
