/**
 * DemoStrip.jsx
 * Thin black bar at the very top that says this is a concept, not Jukka's
 * live site. The "for Jukka Construction" part hides on small phones.
 * Used in: App.jsx
 */

/**
 * @returns {JSX.Element}
 */
export default function DemoStrip() {
  return (
    <div className="relative z-[60] bg-black px-4 py-1.5 text-center text-[13px] text-demo-text to560:text-[12px]">
      <b className="font-semibold text-white">Redesign concept</b> by Athea Digital
      <span className="to560:hidden"> for Jukka Construction</span>. Not the live site; nothing here sends.
    </div>
  );
}
