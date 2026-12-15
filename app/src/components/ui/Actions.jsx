/**
 * Actions.jsx
 * The two kinds of action every section repeats: a button that opens the
 * quote sheet, and a demo link that only shows a toast (this is a concept,
 * so calls, WhatsApp and legal pages don't go anywhere yet).
 * Used in: Nav, Hero, Services, WhyJukka, Finder, FinalCta, Footer, StickyBar, CookieBanner, quote/QuoteFlow
 */
import { useUi } from '../../context/UiContext';

/**
 * Underlined link inside a sentence. Vertical padding on an inline element
 * grows its tap area to 44px without moving the text around it.
 */
export const inlineLinkClass = 'underline py-[13px]';

/**
 * Opens the quote flow when clicked.
 * @param {{ preset?: string, className?: string, children: React.ReactNode }} props
 *   preset: project type to pre-select (build | renovate | kb | paint)
 *   className: defaults to the gold main button
 * @returns {JSX.Element}
 */
export function QuoteButton({ preset = null, className = 'btn btn-main', children, ...rest }) {
  const { openQuote } = useUi();
  return (
    <button type="button" className={className} onClick={() => openQuote(preset)} {...rest}>
      {children}
    </button>
  );
}

/**
 * A link that stays on the page and explains what it would do on the live site.
 * @param {{ message: string, className?: string, children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function DemoLink({ message, className = '', children, ...rest }) {
  const { toast } = useUi();
  return (
    <a
      href="#"
      className={className}
      onClick={(e) => {
        // Stop the jump to the top of the page; this is a placeholder action
        e.preventDefault();
        toast(message);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
