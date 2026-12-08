import { story } from '../data/siteContent.js';
import Reveal from '../components/Reveal.jsx';
import SafeImage from '../components/SafeImage.jsx';
import './Story.css';

export default function Story() {
  return (
    <section id="story" className="section story" aria-labelledby="story-title">
      <div className="container story__grid">
        <Reveal className="story__visual" variant="left">
          <div className="story__frame">
            <SafeImage src={story.image} alt={story.imageAlt} width="900" height="1100" />
          </div>
          <blockquote className="story__quote">
            <p>“{story.quote}”</p>
          </blockquote>
        </Reveal>

        <div className="story__copy">
          <Reveal>
            <p className="eyebrow">{story.eyebrow}</p>
            <h2 id="story-title" className="section-title">{story.title}</h2>
            <span className="ornament ornament--left" aria-hidden="true"><i /></span>
          </Reveal>
          {story.paragraphs.map((text, i) => (
            <Reveal as="p" key={i} delay={i * 80} className="story__p">{text}</Reveal>
          ))}
          <Reveal as="ul" className="story__pillars" delay={200}>
            {story.pillars.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
