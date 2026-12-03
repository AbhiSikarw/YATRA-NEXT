import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  Compass,
  Info,
  RotateCcw,
  Search,
  Send,
  Users,
  MapPin,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useTripPlan } from '../../context/TripPlanContext';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';
import './TravelSearch.css';

function TravelSearch({
  eyebrow,
  heading,
  headingAccent,
  subheading,
  suggestedDestinations,
  recentSearches = [],
  tripTypes,
  travelerOptions,
  destination,
  onDestinationChange,
  onSearch,
  lastSearch,
  searchMatches,
  onResetSearch,
  onInspectDestination,
}) {
  const { elementRef, isVisible } = useScrollReveal();
  const { openDrawer, toggleSaveItem, isItemSaved } = useTripPlan();
  const resultsRef = useRef(null);
  const [tripType, setTripType] = useState(
    () => lastSearch?.tripType || tripTypes[0] || 'All Experiences'
  );
  const [departureDate, setDepartureDate] = useState(() =>
    lastSearch?.departureDate && lastSearch.departureDate !== 'Flexible dates'
      ? lastSearch.departureDate
      : ''
  );
  const [travelers, setTravelers] = useState(
    () => lastSearch?.travelers || travelerOptions[1] || '2 Travelers'
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [searchSubmitCount, setSearchSubmitCount] = useState(0);

  useEffect(() => {
    if (searchSubmitCount > 0 && lastSearch && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [searchSubmitCount, lastSearch]);

  const todayISO = new Date().toISOString().split('T')[0];

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedDestination = destination.trim();
    if (!trimmedDestination) {
      setErrorMessage('Please enter or select a destination to begin searching.');
      return;
    }

    setErrorMessage('');
    setSearchSubmitCount((prev) => prev + 1);

    if (onSearch) {
      onSearch({
        destination: trimmedDestination,
        tripType,
        departureDate: departureDate || 'Flexible dates',
        travelers,
      });
    }
  };

  const handleQuickSelect = (place) => {
    onDestinationChange(place);
    setErrorMessage('');
  };

  const handleClear = () => {
    onDestinationChange('');
    setTripType(tripTypes[0] || 'All Experiences');
    setDepartureDate('');
    setTravelers(travelerOptions[1] || '2 Travelers');
    setErrorMessage('');
    if (onResetSearch) {
      onResetSearch();
    }
  };

  const mergedSuggestions = [
    ...recentSearches,
    ...suggestedDestinations.filter(
      (item) => !recentSearches.some((r) => r.toLowerCase() === item.toLowerCase())
    ),
  ].slice(0, 6);

  return (
    <section id="search" className="travel-search" aria-labelledby="travel-search-heading">
      <div
        ref={elementRef}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="travel-search__header">
          {eyebrow && (
            <p className="travel-search__eyebrow">
              <span className="travel-search__eyebrow-line" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}
          <h2 id="travel-search-heading" className="travel-search__heading">
            {heading}{' '}
            {headingAccent && (
              <em className="heading-italic heading-italic--accent">{headingAccent}</em>
            )}
          </h2>
          <p className="travel-search__subheading">{subheading}</p>
        </div>

        <div className="travel-search__panel">
          <form className="travel-search__form" onSubmit={handleSubmit} noValidate>
            <div className="travel-search__field">
              <label htmlFor="search-destination" className="travel-search__label">
                <MapPin size={15} className="travel-search__icon" aria-hidden="true" />
                <span>Destination</span>
              </label>
              <input
                id="search-destination"
                type="text"
                list="yatranext-destinations"
                className={`travel-search__input ${errorMessage ? 'travel-search__input--error' : ''}`}
                placeholder="Where would you like to go?"
                value={destination}
                onChange={(event) => {
                  onDestinationChange(event.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorMessage ? 'search-destination-error' : undefined}
              />
              <datalist id="yatranext-destinations">
                {suggestedDestinations.map((place) => (
                  <option key={place} value={place} />
                ))}
              </datalist>
            </div>

            <div className="travel-search__field">
              <label htmlFor="search-trip-type" className="travel-search__label">
                <Compass size={15} className="travel-search__icon" aria-hidden="true" />
                <span>Experience</span>
              </label>
              <select
                id="search-trip-type"
                className="travel-search__input travel-search__select"
                value={tripType}
                onChange={(event) => setTripType(event.target.value)}
              >
                {tripTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="travel-search__field">
              <label htmlFor="search-date" className="travel-search__label">
                <Calendar size={15} className="travel-search__icon" aria-hidden="true" />
                <span>Departure</span>
              </label>
              <input
                id="search-date"
                type="date"
                min={todayISO}
                className="travel-search__input"
                value={departureDate}
                onChange={(event) => setDepartureDate(event.target.value)}
              />
            </div>

            <div className="travel-search__field">
              <label htmlFor="search-travelers" className="travel-search__label">
                <Users size={15} className="travel-search__icon" aria-hidden="true" />
                <span>Travelers</span>
              </label>
              <select
                id="search-travelers"
                className="travel-search__input travel-search__select"
                value={travelers}
                onChange={(event) => setTravelers(event.target.value)}
              >
                {travelerOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="travel-search__submit-wrap">
              <button type="submit" className="btn btn--primary travel-search__submit">
                <Search size={17} aria-hidden="true" />
                <span>Search Trips</span>
              </button>
            </div>
          </form>

          {errorMessage && (
            <p id="search-destination-error" className="travel-search__error" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="travel-search__suggestions">
            <span className="travel-search__suggestions-label">
              {recentSearches.length > 0 ? 'Recent & popular:' : 'Popular searches:'}
            </span>
            <div className="travel-search__chips">
              {mergedSuggestions.map((place) => (
                <button
                  key={place}
                  type="button"
                  className={`travel-search__chip ${
                    destination === place ? 'travel-search__chip--active' : ''
                  }`}
                  onClick={() => handleQuickSelect(place)}
                >
                  {place}
                </button>
              ))}
            </div>
          </div>

          {lastSearch && (
            <div
              ref={resultsRef}
              className="travel-search__result"
              role="status"
              aria-live="polite"
            >
              <div className="travel-search__result-top">
                <div className="travel-search__result-copy">
                  <span className="travel-search__result-badge">
                    {searchMatches.matchedPackages.length + searchMatches.matchedDestinations.length > 0
                      ? 'Matched Routes & Places'
                      : 'Custom Route Inquiry'}
                  </span>
                  <p className="travel-search__result-text">
                    Showing results for <strong>{lastSearch.destination}</strong> &bull;{' '}
                    {lastSearch.tripType} &bull; {lastSearch.departureDate} &bull;{' '}
                    {lastSearch.travelers}
                  </p>
                </div>

                <button
                  type="button"
                  className="travel-search__reset"
                  onClick={handleClear}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>

              {searchMatches.matchedPackages.length + searchMatches.matchedDestinations.length > 0 ? (
                <div className="travel-search__matches">
                  {searchMatches.matchedPackages.map((pkg) => {
                    const savedKey = `package:${pkg.id}`;
                    const saved = isItemSaved(savedKey);
                    return (
                      <div key={pkg.id} className="travel-search__match-card">
                        <div className="travel-search__match-meta">
                          <span className="travel-search__match-type">Curated Route</span>
                          <span className="travel-search__match-detail">
                            <Clock size={12} aria-hidden="true" />
                            <span>{pkg.duration}</span>
                          </span>
                        </div>
                        <h3 className="travel-search__match-title">{pkg.title}</h3>
                        <p className="travel-search__match-route">{pkg.route}</p>
                        <div className="travel-search__match-footer">
                          <button
                            type="button"
                            className="travel-search__match-action"
                            onClick={() => {
                              const packagesEl = document.getElementById('packages');
                              if (packagesEl) packagesEl.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            <span>View in packages</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            className={`travel-search__save-btn ${
                              saved ? 'travel-search__save-btn--saved' : ''
                            }`}
                            onClick={() =>
                              toggleSaveItem({
                                key: savedKey,
                                type: 'Route Package',
                                id: pkg.id,
                                title: pkg.title,
                                subtitle: `${pkg.route} (${pkg.duration})`,
                                linkTo: `/travel/${pkg.id}`,
                                searchLabel: pkg.searchLabel,
                              })
                            }
                            aria-pressed={saved}
                          >
                            <Bookmark size={13} aria-hidden="true" />
                            <span>{saved ? 'Saved' : 'Save'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  {searchMatches.matchedDestinations.map((place) => {
                    const savedKey = `destination:${place.id}`;
                    const saved = isItemSaved(savedKey);
                    return (
                      <div key={place.id} className="travel-search__match-card">
                        <div className="travel-search__match-meta">
                          <span className="travel-search__match-type">{place.region} India</span>
                          <span className="travel-search__match-detail">
                            <Calendar size={12} aria-hidden="true" />
                            <span>{place.bestSeason}</span>
                          </span>
                        </div>
                        <h3 className="travel-search__match-title">{place.name}</h3>
                        <p className="travel-search__match-route">{place.state}</p>
                        <div className="travel-search__match-footer">
                          <button
                            type="button"
                            className="travel-search__match-action"
                            onClick={() => onInspectDestination && onInspectDestination(place)}
                          >
                            <Info size={14} aria-hidden="true" />
                            <span>View place details</span>
                          </button>

                          <button
                            type="button"
                            className={`travel-search__save-btn ${
                              saved ? 'travel-search__save-btn--saved' : ''
                            }`}
                            onClick={() =>
                              toggleSaveItem({
                                key: savedKey,
                                type: 'Destination',
                                id: place.id,
                                title: place.name,
                                subtitle: `${place.state} • Best: ${place.bestSeason}`,
                                searchLabel: place.searchLabel,
                              })
                            }
                            aria-pressed={saved}
                          >
                            <Bookmark size={13} aria-hidden="true" />
                            <span>{saved ? 'Saved' : 'Save'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="travel-search__custom-box">
                  <p className="travel-search__custom-text">
                    No pre-built route matches &ldquo;{lastSearch.destination}&rdquo; yet.
                    Open the custom Trip Request drawer or draft an outline below with our planning team.
                  </p>
                  <button
                    type="button"
                    className="travel-search__match-action"
                    onClick={() => {
                      const plannerEl = document.getElementById('trip-planner');
                      if (plannerEl) plannerEl.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <span>Open Trip Planner</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="travel-search__inquiry-bar">
                <span className="travel-search__inquiry-label">
                  Ready to inquire about this route?
                </span>
                <div className="travel-search__inquiry-actions">
                  <button
                    type="button"
                    className="btn btn--primary travel-search__request-btn"
                    onClick={() =>
                      openDrawer({
                        destination: lastSearch.destination,
                        startDate:
                          lastSearch.departureDate !== 'Flexible dates'
                            ? lastSearch.departureDate
                            : '',
                        travelers: lastSearch.travelers,
                        notes: `Experience preference: ${lastSearch.tripType}`,
                      })
                    }
                  >
                    <Send size={14} aria-hidden="true" />
                    <span>Open Inquiry Form</span>
                  </button>

                  <a
                    href={buildWhatsAppInquiryUrl(
                      `Hello YatraNext, I would like to inquire about a trip.\nDestination: ${lastSearch.destination}\nExperience: ${lastSearch.tripType}\nDeparture: ${lastSearch.departureDate}\nTravelers: ${lastSearch.travelers}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="travel-search__whatsapp-btn"
                    aria-label="Inquire via WhatsApp"
                    title="Inquire via WhatsApp"
                  >
                    <WhatsAppIcon size={20} />
                  </a>

                  <a
                    href={buildMailtoInquiryUrl(
                      `Trip Inquiry: ${lastSearch.destination}`,
                      `Destination: ${lastSearch.destination}\nExperience: ${lastSearch.tripType}\nDeparture: ${lastSearch.departureDate}\nTravelers: ${lastSearch.travelers}`
                    )}
                    className="travel-search__email-btn"
                    aria-label="Inquire via Email"
                    title="Inquire via Email"
                  >
                    <MailIcon size={20} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TravelSearch;
