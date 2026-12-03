import { useEffect, useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../../utils/storage';
import DestinationCard from './DestinationCard';
import './PopularDestinations.css';

function PopularDestinations({
  eyebrow,
  heading,
  headingAccent,
  subheading,
  regions,
  destinations,
  onSelectDestination,
  onOpenDetails,
}) {
  const [activeRegion, setActiveRegion] = useState(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    return prefs?.region && regions.includes(prefs.region)
      ? prefs.region
      : regions[0] || 'All Regions';
  });
  const { elementRef, isVisible } = useScrollReveal();

  useEffect(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    writeStoredValue(STORAGE_KEYS.PLANNER_PREFS, {
      ...prefs,
      region: activeRegion,
    });
  }, [activeRegion]);

  const filteredDestinations =
    activeRegion === 'All Regions'
      ? destinations
      : destinations.filter((item) => item.region === activeRegion);

  return (
    <section
      id="destinations"
      className="destinations"
      aria-labelledby="popular-destinations-heading"
    >
      <div
        ref={elementRef}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="destinations__top">
          <div className="destinations__header">
            {eyebrow && (
              <p className="destinations__eyebrow">
                <span className="destinations__eyebrow-line" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            )}
            <h2 id="popular-destinations-heading" className="destinations__heading">
              {heading}{' '}
              {headingAccent && (
                <em className="heading-italic heading-italic--accent">{headingAccent}</em>
              )}
            </h2>
            <p className="destinations__subheading">{subheading}</p>
          </div>

          <div className="destinations__filters" role="group" aria-label="Filter destinations by region">
            {regions.map((region) => (
              <button
                key={region}
                type="button"
                className={`destinations__filter-btn ${
                  activeRegion === region ? 'destinations__filter-btn--active' : ''
                }`}
                onClick={() => setActiveRegion(region)}
                aria-pressed={activeRegion === region}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="destinations__grid">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onSelectDestination={onSelectDestination}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularDestinations;
