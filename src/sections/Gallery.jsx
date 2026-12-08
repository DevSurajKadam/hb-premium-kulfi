import { useState } from 'react';
import { gallery } from '../data/siteContent.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import SafeImage from '../components/SafeImage.jsx';
import Modal from '../components/Modal.jsx';
import { assetUrl } from '../utils/assets.js';
import './Gallery.css';

export default function Gallery() {
  const { items, ...heading } = gallery;
  const [active, setActive] = useState(null);
  const [lastActive, setLastActive] = useState(null);
  const current = active ?? lastActive;

  const open = (i) => {
    setActive(i);
    setLastActive(i);
  };
  const step = (dir) => open((active + dir + items.length) % items.length);

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading id="gallery-title" tone="light" {...heading} />
        <ul className="gallery__grid">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.src + i}
              delay={(i % 3) * 90}
              variant="zoom"
              className={`gallery__item gallery__item--${item.size || 'square'} ${item.backdrop ? 'gallery__item--product' : ''}`}
              style={item.backdrop ? { '--accent': item.backdrop } : undefined}
            >
              <button type="button" onClick={() => open(i)} aria-label={`Enlarge image: ${item.alt}`}>
                <SafeImage src={item.src} alt={item.alt} />
                {item.caption && <span className="gallery__caption">{item.caption}</span>}
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        labelledBy="lightbox-caption"
        className="lightbox"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
      >
        {current !== null && (
          <figure
            className={`lightbox__figure ${items[current].backdrop ? 'lightbox__figure--product' : ''}`}
            style={items[current].backdrop ? { '--accent': items[current].backdrop } : undefined}
          >
            <img src={assetUrl(items[current].src)} alt={items[current].alt} />
            <figcaption id="lightbox-caption">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">‹</button>
              <span>{items[current].caption || items[current].alt}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next image">›</button>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  );
}
