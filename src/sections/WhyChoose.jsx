import { whyChoose } from '../data/siteContent.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import './WhyChoose.css';

export default function WhyChoose() {
  const { items, ...heading } = whyChoose;
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading id="why-title" {...heading} />
        <ul className="why__grid">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 100} className="why__item">
              <span className="why__icon"><Icon name={item.icon} size={30} strokeWidth={1.4} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
