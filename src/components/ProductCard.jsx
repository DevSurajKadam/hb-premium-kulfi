import Reveal from './Reveal.jsx';
import SafeImage from './SafeImage.jsx';
import Icon from './Icon.jsx';

const DEFAULT_ACCENT = '#E8C873';

export default function ProductCard({ product, index, onOpen }) {
  return (
    <Reveal
      as="article"
      className="product-card"
      delay={(index % 4) * 90}
      style={{ '--accent': product.accent || DEFAULT_ACCENT }}
    >
      <button
        type="button"
        className="product-card__hit"
        onClick={() => onOpen(product.id)}
        aria-label={`View details: ${product.name}`}
      />
      <div className="product-card__media">
        <span className="product-card__stage" aria-hidden="true" />
        <SafeImage
          className="product-card__img"
          src={product.image}
          alt={`${product.name} kulfi on a stick`}
          width="1152"
          height="864"
        />
        {product.featured && <span className="product-card__badge">Signature</span>}
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        {product.description && <p className="product-card__desc">{product.description}</p>}
        <span className="product-card__cta" aria-hidden="true">
          View Details <Icon name="arrowRight" size={16} />
        </span>
      </div>
    </Reveal>
  );
}
