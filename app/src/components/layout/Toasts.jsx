/**
 * Toasts.jsx
 * Short messages that drop in at the top of the screen (used to explain
 * demo-only links). Each one leaves after 3.8s or when swiped up.
 * Framer Motion handles the springy entrance and the exit; AnimatePresence
 * keeps a toast on screen until its exit animation has finished.
 * Used in: App.jsx
 */
import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useUi } from '../../context/UiContext';
import { toastSpring } from '../../lib/motion';

/** How long a toast stays before it leaves on its own (ms). */
const LIFETIME = 3800;

/**
 * One toast message.
 * @param {{ id: number, message: string, onDismiss: (id: number) => void }} props
 * @returns {JSX.Element}
 */
function Toast({ id, message, onDismiss }) {
  const startY = useRef(0);

  // Auto-dismiss timer; cleanup cancels it if the toast was swiped away first
  useEffect(() => {
    const t = setTimeout(() => onDismiss(id), LIFETIME);
    return () => clearTimeout(t);
  }, [id, onDismiss]);

  return (
    <m.div
      className="toast"
      initial={{ y: '-120%', opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: toastSpring }}
      exit={{ y: '-120%', opacity: 0, transition: { duration: 0.3, ease: [0.2, 0.8, 0.2, 1] } }}
      // A flick upwards of more than 10px dismisses, like the original
      onPointerDown={(e) => {
        startY.current = e.clientY;
      }}
      onPointerUp={(e) => {
        if (e.clientY < startY.current - 10) onDismiss(id);
      }}
    >
      {message}
    </m.div>
  );
}

/**
 * Toast stack.
 * @returns {JSX.Element}
 */
export default function Toasts() {
  const { toasts, dismissToast } = useUi();
  return (
    <div className="toasts" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <Toast key={t.id} id={t.id} message={t.message} onDismiss={dismissToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}
