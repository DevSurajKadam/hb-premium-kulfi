import { useCallback, useEffect, useMemo, useState } from 'react';
import { flavoursSection } from '../data/siteContent.js';
import { useProducts } from '../hooks/useProducts.js';
import SectionHeading from '../components/SectionHeading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import ProductModal from '../components/ProductModal.jsx';
import './Flavours.css';

const QUERY_KEY = 'flavour';

function setFlavourParam(id) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(QUERY_KEY, id);
  else url.searchParams.delete(QUERY_KEY);
  window.history.replaceState(null, '', url);
}

export default function Flavours() {
  const { status, products, retry } = useProducts();
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  const featuredCount = useMemo(() => products.filter((p) => p.featured).length, [products]);
  const shown = filter === 'featured' ? products.filter((p) => p.featured) : products;
  const selectedIndex = shown.findIndex((p) => p.id === selectedId);
  const selected = selectedIndex >= 0 ? shown[selectedIndex] : products.find((p) => p.id === selectedId);

  // Open a flavour shared via link: ?flavour=kesar-dry-fruit
  useEffect(() => {
    if (status !== 'ready') return;
    const id = new URLSearchParams(window.location.search).get(QUERY_KEY);
    if (id && products.some((p) => p.id === id)) {
      setSelectedId(id);
      document.getElementById('flavours')?.scrollIntoView();
    }
  }, [status, products]);

  const open = useCallback((id) => {
    setSelectedId(id);
    setFlavourParam(id);
  }, []);
  const close = useCallback(() => {
    setSelectedId(null);
    setFlavourParam(null);
  }, []);
  const step = useCallback(
    (dir) => {
      if (shown.length < 2 || selectedIndex < 0) return;
      open(shown[(selectedIndex + dir + shown.length) % shown.length].id);
    },
    [shown, selectedIndex, open],
  );

  return (
    <section id="flavours" className="section flavours" aria-labelledby="flavours-title">
      <div className="container">
        <SectionHeading id="flavours-title" tone="light" {...flavoursSection} />

        {status === 'ready' && featuredCount > 0 && featuredCount < products.length && (
          <div className="flavours__filters" role="group" aria-label="Filter flavours">
            {[
              ['all', `All Flavours (${products.length})`],
              ['featured', `Signature (${featuredCount})`],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`chip ${filter === key ? 'is-active' : ''}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {status === 'loading' && (
          <div className="flavours__grid" aria-busy="true" aria-label="Loading flavours">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="product-card product-card--skeleton" aria-hidden="true">
                <div className="product-card__media" />
                <div className="product-card__body"><span /><span /></div>
              </div>
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="flavours__message" role="alert">
            <h3>We couldn’t load our flavours right now.</h3>
            <p>Please check your connection and try again.</p>
            <button type="button" className="btn btn--gold" onClick={retry}>Try again</button>
          </div>
        )}

        {status === 'ready' && products.length === 0 && (
          <div className="flavours__message">
            <h3>New flavours are on their way.</h3>
            <p>Our collection is being updated – please check back soon.</p>
          </div>
        )}

        {status === 'ready' && shown.length > 0 && (
          <ul className="flavours__grid" key={filter}>
            {shown.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} index={i} onOpen={open} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProductModal
        product={selected}
        open={Boolean(selected)}
        onClose={close}
        onPrev={shown.length > 1 && selectedIndex >= 0 ? () => step(-1) : null}
        onNext={shown.length > 1 && selectedIndex >= 0 ? () => step(1) : null}
        position={selectedIndex >= 0 ? `${selectedIndex + 1} / ${shown.length}` : ''}
      />
    </section>
  );
}
