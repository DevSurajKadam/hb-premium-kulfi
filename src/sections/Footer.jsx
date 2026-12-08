import { brand, navLinks } from '../data/siteContent.js';
import { getContactChannels } from './Contact.jsx';
import { assetUrl } from '../utils/assets.js';
import Icon from '../components/Icon.jsx';
import './Footer.css';

export default function Footer() {
  const channels = getContactChannels().filter((c) => c.value);
  const socials = channels.filter((c) => c.key === 'instagram' || c.key === 'whatsapp');
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#home" className="footer__logo" aria-label={`${brand.name} – back to top`}>
            <img src={assetUrl(brand.logo)} alt="" width="56" height="56" loading="lazy" />
            <span>{brand.name}</span>
          </a>
          <p>{brand.footerBlurb}</p>
          {socials.length > 0 && (
            <ul className="footer__socials" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.key}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <Icon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h2>Explore</h2>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2>Contact</h2>
          {channels.length ? (
            <ul>
              {channels.map((c) => (
                <li key={c.key}>
                  {c.href ? (
                    <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{c.value}</a>
                  ) : (
                    <span>{c.value}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="footer__muted">Contact details coming soon.</p>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {brand.name}. All rights reserved.</p>
        <p className="footer__tag">A Taste of Tradition, Crafted Naturally.</p>
      </div>
    </footer>
  );
}
