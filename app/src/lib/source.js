/**
 * source.js
 * Works out where this visitor came from, so every quote request can be
 * tagged with its ad or channel:
 * - the source: UTM tags, else the referring site, else "direct"
 * - ad click IDs (Google gclid/gbraid/wbraid, Meta fbclid) for offline conversions
 * Both are kept in sessionStorage. Concept only: nothing is sent anywhere.
 * Used in: components/quote/QuoteFlow.jsx
 */

/**
 * Reads the visit source once and stores it under `jk_src`.
 * @returns {string} e.g. "facebook / cpc / winter-reno", "google.com" or "direct"
 */
export function captureSource() {
  let src = 'direct';
  try {
    const q = new URLSearchParams(window.location.search);
    src = q.get('utm_source')
      ? [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ')
      : document.referrer
        ? new URL(document.referrer).hostname
        : 'direct';
    sessionStorage.setItem('jk_src', src);
  } catch {
    // Private mode or a blocked storage API: keep the default and carry on
  }
  return src;
}

/** Click-ID parameters the ad platforms add to landing URLs. */
const CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid'];

/**
 * Collects ad click IDs from the URL, or from earlier in this session if the
 * visitor has since moved around, and stores each under `jk_<key>`.
 * @returns {Record<string, string>} only the IDs that were found
 */
export function captureClickIds() {
  const ids = {};
  try {
    const q = new URLSearchParams(window.location.search);
    CLICK_KEYS.forEach((k) => {
      const v = q.get(k) || sessionStorage.getItem(`jk_${k}`);
      if (v) {
        ids[k] = v;
        sessionStorage.setItem(`jk_${k}`, v);
      }
    });
  } catch {
    // Storage blocked: return whatever was read from the URL
  }
  return ids;
}
