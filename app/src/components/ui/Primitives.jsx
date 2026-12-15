/**
 * Primitives.jsx
 * Small building blocks repeated across sections: the page-width container,
 * the kicker line above headings, the grey lede paragraph, the section head
 * row and the five-star rating.
 * Used in: every section component
 */
import { StarIcon } from './Icons';

/**
 * Centres content at the 1240px page width with fluid side padding.
 * @param {{ as?: string, className?: string, children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`mx-auto max-w-wrap px-[clamp(16px,4vw,40px)] ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Short grey label above a heading. Turns light grey inside a `.dark` section.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function Kicker({ children }) {
  return <div className="mb-3 text-[14px] font-semibold text-mute [.dark_&]:text-mist">{children}</div>;
}

/**
 * Supporting paragraph under a heading.
 * @param {{ narrow?: boolean, children: React.ReactNode }} props - narrow: 44ch instead of 60ch
 * @returns {JSX.Element}
 */
export function Lede({ narrow = false, children }) {
  return (
    <p
      className={`mt-4 text-[17px] text-mute [text-wrap:pretty] [.dark_&]:text-mist ${
        narrow ? 'max-w-[44ch]' : 'max-w-[60ch]'
      }`}
    >
      {children}
    </p>
  );
}

/**
 * Heading row: kicker + title on the left, extra content (lede or arrows)
 * pushed to the right, wrapping underneath on narrow screens.
 * @param {{ kicker: string, title: string, aside?: React.ReactNode, className?: string }} props
 * @returns {JSX.Element}
 */
export function SectionHead({ kicker, title, aside, className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <div>
        <Kicker>{kicker}</Kicker>
        <h2>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

/**
 * Five gold stars.
 * @param {{ className?: string }} props - extra classes (the hero spaces its stars wider)
 * @returns {JSX.Element}
 */
export function Stars({ className = '' }) {
  return (
    <span className={`stars ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} />
      ))}
    </span>
  );
}
