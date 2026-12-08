import { hero, brand } from '../data/siteContent.js';
import { assetUrl } from '../utils/assets.js';
import Icon from '../components/Icon.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__brand anim-fade-up" style={{ '--d': '0ms' }}>
            <img src={assetUrl(brand.logo)} alt="" width="40" height="40" />
            <span>{brand.name}</span>
          </p>
          <p className="eyebrow anim-fade-up" style={{ '--d': '120ms' }}>{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            <span className="anim-fade-up" style={{ '--d': '220ms' }}>{hero.headline[0]}</span>
            <em className="anim-fade-up" style={{ '--d': '340ms' }}>{hero.headline[1]}</em>
          </h1>
          <p className="hero__desc anim-fade-up" style={{ '--d': '460ms' }}>{hero.description}</p>
          <div className="hero__ctas anim-fade-up" style={{ '--d': '580ms' }}>
            <a href={hero.primaryCta.href} className="btn btn--gold">
              {hero.primaryCta.label}
              <Icon name="arrowRight" size={18} />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn--ghost">{hero.secondaryCta.label}</a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__halo" aria-hidden="true" />
          <div className="hero__stack anim-hero-img" role="img" aria-label={hero.products.map((p) => p.alt).join(', ')}>
            <span className="hero__floor" aria-hidden="true" />
            {hero.products.map((p, i) => (
              <img
                key={p.src}
                className={`hero__kulfi hero__kulfi--${['left', 'center', 'right'][i] || 'center'}`}
                style={{ '--r': `${p.rotate || 0}deg` }}
                src={assetUrl(p.src)}
                alt=""
                width="1152"
                height="864"
                decoding="async"
                fetchpriority={i === 1 ? 'high' : undefined}
              />
            ))}
          </div>
        </div>
      </div>
      <a href="#flavours" className="hero__scroll" aria-label="Scroll to our flavours">
        <span />
      </a>
    </section>
  );
}
