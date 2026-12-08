import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, intro, align = 'center', tone = 'dark', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align} section-heading--${tone}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-title">{title}</h2>
      <span className="ornament" aria-hidden="true"><i /></span>
      {intro && <p className="section-intro">{intro}</p>}
    </Reveal>
  );
}
