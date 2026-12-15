/**
 * Footer.jsx
 * Dark footer: logo and pronunciation note, service and company links,
 * contact details, and the legal row (placeholder links for now).
 * Used in: App.jsx
 */
import { useUi } from '../../context/UiContext';
import { contact, demoToasts, footerCols } from '../../data/site';
import { Container } from '../ui/Primitives';
import { DemoLink } from '../ui/Actions';

/*
 * Footer links look like 6px-padded text (as in the original) but get a 44px
 * tap area: a 44px minimum height, cancelled out by a negative margin so the
 * spacing between rows doesn't change. 15px links: (44 - 35.25) / 2.
 */
const linkClass =
  'inline-flex min-h-[44px] items-center -my-[4.375px] text-mist no-underline hover:text-white';
/* Same idea for the 14px legal links: (44 - 33.7) / 2. They also get 6px of
   cancelled-out side padding so short ones like "Terms" are 44px wide. */
const legalClass =
  'inline-flex min-h-[44px] items-center -my-[5.15px] -mx-1.5 px-1.5 text-mist no-underline hover:text-white';

/**
 * @returns {JSX.Element}
 */
export default function Footer() {
  const { openQuote } = useUi();

  return (
    <footer className="bg-ink pb-[120px] pt-16 text-[15px] text-mist">
      <Container>
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 to760:grid-cols-[1fr_1fr]">
          {/* ── Brand ── */}
          <div>
            <img
              src="/img/logo-white.png"
              alt="Jukka"
              width="140"
              height="64"
              loading="lazy"
              className="mb-4 h-14 w-auto"
            />
            <p>
              Jukka Construction &amp; Property Management.
              <br />
              Pronounced &quot;Yoo-Kah&quot;.
            </p>
          </div>

          {/* ── Link columns ── */}
          {footerCols.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 font-display text-[15px] font-semibold leading-[normal] text-white">{col.title}</h4>
              <ul className="grid gap-1">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className={linkClass}
                      onClick={
                        l.open
                          ? (e) => {
                              // "Get a quote" opens the sheet instead of scrolling to the finder
                              e.preventDefault();
                              openQuote();
                            }
                          : undefined
                      }
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Contact ── */}
          <div>
            <h4 className="mb-3 font-display text-[15px] font-semibold leading-[normal] text-white">Contact</h4>
            <ul className="grid gap-1">
              <li>{contact.area}</li>
              <li>{contact.phone}</li>
              <li>{contact.email}</li>
              <li>{contact.hours}</li>
            </ul>
          </div>
        </div>

        {/* ── Legal row ── */}
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[14px]">
          <span>© 2026 Jukka Construction &amp; Property Management</span>
          <span>
            <DemoLink message={demoToasts.legal} className={legalClass}>
              Privacy policy
            </DemoLink>
            {' · '}
            <DemoLink message={demoToasts.legal} className={legalClass}>
              Terms
            </DemoLink>
            {' · '}
            <DemoLink message={demoToasts.legal} className={legalClass}>
              Cookie settings
            </DemoLink>
          </span>
        </div>
      </Container>
    </footer>
  );
}
