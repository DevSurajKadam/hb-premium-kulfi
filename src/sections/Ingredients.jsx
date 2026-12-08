import { ingredientsSection } from '../data/siteContent.js';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import SafeImage from '../components/SafeImage.jsx';
import './Ingredients.css';

export default function Ingredients() {
  const { items, ...heading } = ingredientsSection;
  return (
    <section id="ingredients" className="section ingredients" aria-labelledby="ingredients-title">
      <div className="container">
        <SectionHeading id="ingredients-title" tone="light" {...heading} />
        <ul className="ingredients__grid">
          {items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={(i % 3) * 100} className="ingredient">
              <div className="ingredient__media">
                <SafeImage src={item.image} alt={item.name} width="600" height="600" />
              </div>
              <div className="ingredient__body">
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
