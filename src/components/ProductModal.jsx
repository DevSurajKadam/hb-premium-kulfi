import { useRef } from 'react';
import Modal from './Modal.jsx';
import SafeImage from './SafeImage.jsx';
import Icon from './Icon.jsx';
import './ProductModal.css';

export default function ProductModal({ product, open, onClose, onPrev, onNext, position }) {
  // Keep showing the last product while the closing animation plays.
  const last = useRef(product);
  if (product) last.current = product;
  const p = product || last.current;
  const touch = useRef(null);

  if (!p) return null;

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft' && onPrev) onPrev();
    if (e.key === 'ArrowRight' && onNext) onNext();
  };
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    touch.current = null;
    if (Math.abs(dx) < 60) return;
    if (dx > 0) onPrev?.();
    else onNext?.();
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="product-modal-title" className="product-modal" onKeyDown={onKeyDown}>
      <div
        className="product-modal__grid"
        key={p.id}
        style={{ '--accent': p.accent || '#E8C873' }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="product-modal__media">
          <SafeImage src={p.image} alt={`${p.name} kulfi on a stick`} lazy={false} width="1152" height="864" />
        </div>
        <div className="product-modal__content">
          {p.featured && <p className="eyebrow">Signature Flavour</p>}
          <h2 id="product-modal-title" className="product-modal__title">{p.name}</h2>
          <span className="ornament ornament--left" aria-hidden="true"><i /></span>
          {p.description && <p className="product-modal__lead">{p.description}</p>}
          {p.details && <p className="product-modal__details">{p.details}</p>}

          {p.ingredients.length > 0 && (
            <div className="product-modal__ingredients">
              <h3>Ingredients</h3>
              <ul>
                {p.ingredients.map((ing) => <li key={ing}>{ing}</li>)}
              </ul>
            </div>
          )}

          {(onPrev || onNext) && (
            <div className="product-modal__nav">
              <button type="button" onClick={onPrev} aria-label="Previous flavour"><Icon name="chevronLeft" size={20} /></button>
              <span aria-live="polite">{position}</span>
              <button type="button" onClick={onNext} aria-label="Next flavour"><Icon name="chevronRight" size={20} /></button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
