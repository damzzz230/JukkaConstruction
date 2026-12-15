/**
 * Nav.jsx
 * Fixed top navigation. Transparent with a white logo over the hero, then
 * turns solid white with the navy logo once the visitor scrolls 40px.
 * Section links and the phone number hide below 960px, leaving the logo and
 * the quote button.
 * Used in: App.jsx
 */
import { useState } from 'react';
import { useScrollY } from '../../hooks/useScrollY';
import { contact, demoToasts, navLinks } from '../../data/site';
import { Container } from '../ui/Primitives';
import { DemoLink, QuoteButton } from '../ui/Actions';
import { PhoneIcon } from '../ui/Icons';

/**
 * @returns {JSX.Element}
 */
export default function Nav() {
  const [solid, setSolid] = useState(false);
  // Solid background as soon as the page moves, so links stay readable over photos
  useScrollY((y) => setSolid(y > 40));

  return (
    <nav id="nav" aria-label="Main" className={`nav group fixed inset-x-0 top-[30px] z-50 ${solid ? 'solid' : ''}`}>
      <Container className="flex h-[76px] items-center gap-6">
        {/* ── Logo: white over the hero, navy on the solid bar ── */}
        {/* The link stays 44px tall for tapping even when the logo shrinks on small phones */}
        <a className="flex h-11 flex-none items-center" href="#top" aria-label="Jukka home">
          <img
            className="h-11 w-auto group-[.solid]:hidden to420:h-[38px]"
            src="/img/logo-white.png"
            alt="Jukka"
            width="709"
            height="323"
          />
          <img
            className="hidden h-11 w-auto group-[.solid]:block to420:h-[38px]"
            src="/img/logo.png"
            alt=""
            width="709"
            height="323"
          />
        </a>

        {/* ── Section links (desktop) ── */}
        <div className="ml-auto flex gap-1 to960:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3.5 py-3 text-[15px] font-semibold text-white no-underline transition-[background] duration-200 ease-[ease] hover:bg-white/[.12] group-[.solid]:text-ink group-[.solid]:hover:bg-paper"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* ── Phone (desktop) ── */}
        <DemoLink
          message={demoToasts.call}
          className="flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-white no-underline group-[.solid]:text-navy to960:hidden [&_svg]:h-[18px] [&_svg]:w-[18px]"
        >
          <PhoneIcon />
          {contact.phone}
        </DemoLink>

        <QuoteButton>Get my free quote</QuoteButton>
      </Container>
    </nav>
  );
}
