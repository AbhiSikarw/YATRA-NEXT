import { useEffect, useState } from 'react';
import { ArrowRight, BedDouble, Check, MapPin } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../../utils/storage';
import './HotelPromo.css';

function HotelPromo({
  eyebrow,
  heading,
  headingAccent,
  description,
  stayCategories,
  ctaLabel,
  sampleNote,
  onRequestStays,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    const valid = stayCategories.some((c) => c.id === prefs?.stayCategoryId);
    return valid ? prefs.stayCategoryId : stayCategories[0]?.id || 'heritage';
  });
  const { elementRef, isVisible } = useScrollReveal();

  useEffect(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    writeStoredValue(STORAGE_KEYS.PLANNER_PREFS, {
      ...prefs,
      stayCategoryId: activeCategoryId,
    });
  }, [activeCategoryId]);

  const activeCategory =
    stayCategories.find((item) => item.id === activeCategoryId) || stayCategories[0];

  return (
    <section
      id="hotels"
      className="hotel-promo"
      aria-labelledby="hotel-promo-heading"
    >
      <div
        ref={elementRef}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="hotel-promo__card">
          <div className="hotel-promo__media-col">
            <div className="hotel-promo__media">
              <img
                key={activeCategory.id}
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                className="hotel-promo__image"
                loading="lazy"
                decoding="async"
              />
            </div>
            {activeCategory.imageCaption && (
              <p className="hotel-promo__caption">
                <MapPin size={14} className="hotel-promo__caption-icon" aria-hidden="true" />
                <span>{activeCategory.imageCaption}</span>
              </p>
            )}
          </div>

          <div className="hotel-promo__content">
            {eyebrow && (
              <p className="hotel-promo__eyebrow">
                <span className="hotel-promo__eyebrow-line" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            )}

            <h2 id="hotel-promo-heading" className="hotel-promo__heading">
              {heading}{' '}
              {headingAccent && (
                <em className="heading-italic heading-italic--accent">{headingAccent}</em>
              )}
            </h2>

            <p className="hotel-promo__description">{description}</p>

            <div
              className="hotel-promo__tabs"
              role="tablist"
              aria-label="Sample stay categories"
            >
              {stayCategories.map((category) => {
                const isSelected = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`hotel-promo__tab ${
                      isSelected ? 'hotel-promo__tab--active' : ''
                    }`}
                    onClick={() => setActiveCategoryId(category.id)}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            {activeCategory && (
              <div key={`${activeCategory.id}-panel`} className="hotel-promo__panel" role="tabpanel">
                <div className="hotel-promo__panel-header">
                  <BedDouble size={18} className="hotel-promo__panel-icon" aria-hidden="true" />
                  <h3 className="hotel-promo__panel-title">{activeCategory.title}</h3>
                </div>
                <p className="hotel-promo__panel-summary">{activeCategory.summary}</p>
                <ul className="hotel-promo__highlights">
                  {activeCategory.highlights.map((item) => (
                    <li key={item} className="hotel-promo__highlight-item">
                      <Check size={15} className="hotel-promo__check-icon" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="hotel-promo__footer">
              <button
                type="button"
                className="btn btn--primary hotel-promo__cta"
                onClick={() => onRequestStays && onRequestStays(activeCategory)}
              >
                <span>{ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              {sampleNote && <p className="hotel-promo__note">{sampleNote}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HotelPromo;
