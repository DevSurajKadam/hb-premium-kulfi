import { contact } from '../data/siteContent.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import './Contact.css';

/** Builds the list of contact channels from siteContent.contact. */
export function getContactChannels(c = contact) {
  const digits = (s) => String(s || '').replace(/[^\d]/g, '');
  const handle = String(c.instagram || '').replace(/^@/, '').trim();
  return [
    { key: 'phone', icon: 'phone', label: 'Phone', value: c.phone, href: c.phone && `tel:${c.phone.replace(/[^\d+]/g, '')}` },
    { key: 'whatsapp', icon: 'whatsapp', label: 'WhatsApp', value: c.whatsapp && `+${digits(c.whatsapp)}`, href: c.whatsapp && `https://wa.me/${digits(c.whatsapp)}`, external: true },
    { key: 'email', icon: 'mail', label: 'Email', value: c.email, href: c.email && `mailto:${c.email}` },
    { key: 'instagram', icon: 'instagram', label: 'Instagram', value: handle && `@${handle}`, href: handle && `https://instagram.com/${handle}`, external: true },
    { key: 'location', icon: 'pin', label: 'Location', value: c.location, href: c.mapUrl || '', external: true },
  ];
}

export default function Contact() {
  const { eyebrow, title, intro } = contact;
  const channels = getContactChannels();

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" eyebrow={eyebrow} title={title} intro={intro} />
        <ul className="contact__grid">
          {channels.map((ch, i) => {
            const inner = (
              <>
                <span className="contact__icon"><Icon name={ch.icon} size={24} /></span>
                <span className="contact__label">{ch.label}</span>
                <span className={`contact__value ${ch.value ? '' : 'is-empty'}`}>{ch.value || 'Coming soon'}</span>
              </>
            );
            return (
              <Reveal as="li" key={ch.key} delay={i * 80} className={`contact__card contact__card--${ch.key}`}>
                {ch.value && ch.href ? (
                  <a href={ch.href} {...(ch.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>
                ) : (
                  <div>{inner}</div>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
