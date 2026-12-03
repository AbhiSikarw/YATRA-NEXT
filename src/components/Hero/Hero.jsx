import { Link } from 'react-router-dom';
import { ArrowRight, Compass, MapPin } from 'lucide-react';
import './Hero.css';

function Hero({
  eyebrow,
  headline,
  headlineAccent,
  description,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  locationLabel,
}) {
  const handleAnchorClick = (event, href) => {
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
    <section id="hero" className="hero" aria-label="YatraNext introduction">
      <div className="hero__media">
        <img
          src={image}
          alt={imageAlt}
          className="hero__image"
          loading="eager"
          decoding="async"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          {eyebrow && (
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-line" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}

          <h1 className="hero__headline">
            {headline}{' '}
            {headlineAccent && (
              <em className="hero__headline-accent">{headlineAccent}</em>
            )}
          </h1>

          <p className="hero__description">{description}</p>

          <div className="hero__actions">
            {primaryCta && (
              <Link
                to={primaryCta.href}
                className="btn btn--light hero__btn"
                onClick={(event) => handleAnchorClick(event, primaryCta.href)}
              >
                <span>{primaryCta.label}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            )}

            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className="btn btn--outline-light hero__btn"
                onClick={(event) => handleAnchorClick(event, secondaryCta.href)}
              >
                <Compass size={17} aria-hidden="true" />
                <span>{secondaryCta.label}</span>
              </Link>
            )}
          </div>
        </div>

        {locationLabel && (
          <div className="hero__caption" aria-label="Featured destination photograph location">
            <MapPin size={15} className="hero__caption-icon" aria-hidden="true" />
            <span>{locationLabel}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;
