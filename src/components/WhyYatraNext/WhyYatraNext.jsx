import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Compass, FileCheck2, Headphones } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './WhyYatraNext.css';

const ICON_MAP = {
  compass: Compass,
  'file-check': FileCheck2,
  building: Building2,
  headphones: Headphones,
};

function WhyYatraNext({
  eyebrow,
  heading,
  headingAccent,
  description,
  editorialNote,
  editorialCaption,
  cta,
  pillars,
}) {
  const { elementRef, isVisible } = useScrollReveal();
  const handleCtaClick = (event, href) => {
    if (href && href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="why-yatranext"
      className="why-yatranext"
      aria-labelledby="why-yatranext-heading"
    >
      <div
        ref={elementRef}
        className={`container why-yatranext__layout reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="why-yatranext__intro">
          {eyebrow && (
            <p className="why-yatranext__eyebrow">
              <span className="why-yatranext__eyebrow-line" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}

          <h2 id="why-yatranext-heading" className="why-yatranext__heading">
            {heading}{' '}
            {headingAccent && (
              <em className="heading-italic heading-italic--accent">{headingAccent}</em>
            )}
          </h2>

          <p className="why-yatranext__description">{description}</p>

          {editorialNote && (
            <blockquote className="why-yatranext__quote-box">
              <p className="why-yatranext__quote-text">{editorialNote}</p>
              {editorialCaption && (
                <footer className="why-yatranext__quote-caption">{editorialCaption}</footer>
              )}
            </blockquote>
          )}

          {cta && (
            <Link
              to={cta.href}
              className="btn btn--primary why-yatranext__cta"
              onClick={(event) => handleCtaClick(event, cta.href)}
            >
              <span>{cta.label}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="why-yatranext__grid">
          {pillars.map((pillar) => {
            const IconComponent = ICON_MAP[pillar.icon] || Compass;
            return (
              <article key={pillar.id} className="why-card">
                <div className="why-card__icon-box" aria-hidden="true">
                  <IconComponent size={20} className="why-card__icon" />
                </div>
                <h3 className="why-card__title">{pillar.title}</h3>
                <p className="why-card__description">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyYatraNext;
