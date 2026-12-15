/**
 * TrustStrip.jsx
 * Navy marquee of Jukka's credentials directly under the hero. The list is
 * rendered twice so the -50% CSS loop has no visible jump.
 * Used in: App.jsx
 */
import { trust } from '../../data/site';

/**
 * @returns {JSX.Element}
 */
export default function TrustStrip() {
  return (
    <div className="overflow-hidden bg-navy py-[18px] text-[15px] font-semibold text-trust-text" aria-label="Credentials">
      <div className="track">
        {[...trust, ...trust].map((t, i) => (
          // Second copy is a visual repeat for the loop; hide it from screen readers
          <span key={i} className="trust-item" aria-hidden={i >= trust.length || undefined}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
