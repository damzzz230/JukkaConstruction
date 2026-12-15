/**
 * useScrollReveal.js
 * Adds the `in` class to every `.rv` block (and the process `.steps` list)
 * the first time it scrolls into view. The CSS in index.css does the actual
 * fade, rise, photo wipe and line draw, exactly as on the original site;
 * GSAP ScrollTrigger only decides *when*.
 * Used in: App.jsx
 */
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import { triggerStart } from '../lib/motion';

/**
 * Wires one-shot reveal triggers for everything inside `scopeRef`.
 * @param {React.RefObject<HTMLElement>} scopeRef - container to search for `.rv` and `.steps`
 * @returns {void}
 */
export function useScrollReveal(scopeRef) {
  useEffect(() => {
    // gsap.context scopes the selector to this container and lets
    // ctx.revert() kill every trigger on unmount (StrictMode double-mount safe).
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.rv, .steps').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: triggerStart.reveal,
          once: true, // reveal once, never hide again
          onEnter: () => el.classList.add('in'),
        });
      });
    }, scopeRef);

    // Lazy images below the fold change the page height as they load;
    // re-measure trigger positions once everything has arrived.
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === 'complete') refresh();
    else window.addEventListener('load', refresh, { once: true });

    // Cleanup kills the triggers and drops the pending load listener
    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [scopeRef]);
}
