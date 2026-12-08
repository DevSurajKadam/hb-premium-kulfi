import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBodyLock } from '../hooks/useBodyLock.js';
import Icon from './Icon.jsx';
import './Modal.css';

const EXIT_MS = 280;
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal with open/close transitions: focus trap, Esc to close,
 * backdrop click to close, background scroll lock and focus restore.
 */
export default function Modal({ open, onClose, labelledBy, className = '', children, onKeyDown }) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const panelRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement;
      setMounted(true);
      // Short timeout (not rAF, which pauses in background tabs) lets the
      // closed state paint first so the opening transition runs.
      const t = setTimeout(() => setShown(true), 20);
      return () => clearTimeout(t);
    }
    setShown(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setMounted(false), reduce ? 0 : EXIT_MS);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (shown) panelRef.current?.querySelector('[data-autofocus]')?.focus({ preventScroll: true });
  }, [shown]);

  useEffect(() => {
    if (!mounted && returnFocus.current) {
      returnFocus.current.focus?.({ preventScroll: true });
      returnFocus.current = null;
    }
  }, [mounted]);

  useBodyLock(mounted);

  if (!mounted) return null;

  const handleKey = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key === 'Tab') {
      const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    onKeyDown?.(e);
  };

  return createPortal(
    <div className={`modal ${shown ? 'is-open' : ''}`} onKeyDown={handleKey}>
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className={`modal__panel ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close" data-autofocus>
          <Icon name="close" size={22} />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
