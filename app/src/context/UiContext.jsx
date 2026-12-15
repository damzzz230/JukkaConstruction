/**
 * UiContext.jsx
 * Page-wide UI state that many components touch: the toast queue and the
 * quote sheet (open or closed, and which project type a button pre-selected).
 * Used in: App.jsx (provider), and any component that opens the quote flow or shows a toast
 */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

const UiContext = createContext(null);

/**
 * Provides toast and quote-sheet controls to the whole page.
 * @param {{ children: React.ReactNode }} props
 * @returns {JSX.Element}
 */
export function UiProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  // `request` changes on every open so QuoteFlow can apply the preset even
  // when the same button is pressed twice.
  const [quote, setQuote] = useState({ open: false, preset: null, request: 0 });

  /** Queues a short message at the top of the screen. */
  const toast = useCallback((message) => {
    nextId.current += 1;
    const id = nextId.current;
    setToasts((t) => [...t, { id, message }]);
  }, []);

  /** Removes a toast once it has timed out or been swiped away. */
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  /** Opens the quote sheet, optionally pre-selecting a project type (build, renovate, kb, paint). */
  const openQuote = useCallback(
    (preset = null) => setQuote((q) => ({ open: true, preset, request: q.request + 1 })),
    [],
  );

  const closeQuote = useCallback(() => setQuote((q) => ({ ...q, open: false })), []);

  const value = useMemo(
    () => ({ toasts, toast, dismissToast, quote, openQuote, closeQuote }),
    [toasts, toast, dismissToast, quote, openQuote, closeQuote],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

/**
 * Reads the UI context.
 * @returns {{ toasts: Array, toast: Function, dismissToast: Function, quote: Object, openQuote: Function, closeQuote: Function }}
 */
export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used inside <UiProvider>');
  return ctx;
}
