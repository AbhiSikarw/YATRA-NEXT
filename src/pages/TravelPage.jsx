import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Clock,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import { useTripPlan } from '../context/TripPlanContext';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../utils/storage';
import { PACKAGES_SECTION_CONTENT } from '../data/packagesData';
import { DESTINATIONS_SECTION_CONTENT } from '../data/destinationsData';
import WhatsAppIcon from '../components/WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../components/MailIcon/MailIcon';
import PackageCustomizerModal from '../components/FeaturedPackages/PackageCustomizerModal';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../utils/contactLinks';
import './TravelPage.css';

const ROUTE_FILTERS = [
  'All Routes',
  'Himalayan Circuit',
  'Heritage & Culture',
  'Hills & Backwaters',
  'Northeast Nature',
  'Western Ghats',
  'Coastal Heritage',
];

function TravelPage() {
  const { routeId } = useParams();
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    return prefs?.travelCategory && ROUTE_FILTERS.includes(prefs.travelCategory)
      ? prefs.travelCategory
      : 'All Routes';
  });
  const [customizingPackage, setCustomizingPackage] = useState(null);
  const { isItemSaved, toggleSaveItem } = useTripPlan();

  useEffect(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    writeStoredValue(STORAGE_KEYS.PLANNER_PREFS, {
      ...prefs,
      travelCategory: selectedCategory,
    });
  }, [selectedCategory]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [routeId]);

  const { packages } = PACKAGES_SECTION_CONTENT;
  const { destinations } = DESTINATIONS_SECTION_CONTENT;

  const focusedPackage = routeId
    ? packages.find((pkg) => pkg.id === routeId)
    : null;

  const visiblePackages = focusedPackage
    ? [focusedPackage]
    : selectedCategory === 'All Routes'
      ? packages
      : packages.filter((pkg) => pkg.category === selectedCategory);

  return (
    <main className="travel-page">
      <section className="travel-page__hero" aria-labelledby="travel-page-heading">
        <div className="container">
          <Link to="/" className="travel-page__back">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="travel-page__hero-row">
            <div className="travel-page__hero-copy">
              <p className="travel-page__eyebrow">
                <span className="travel-page__eyebrow-line" aria-hidden="true" />
                <span>YatraNext Travel Routes</span>
              </p>
              <h1 id="travel-page-heading" className="travel-page__heading">
                {focusedPackage ? (
                  focusedPackage.title
                ) : (
                  <>
                    Curated Indian{' '}
                    <em className="heading-italic heading-italic--accent">Travel Routes</em>
                  </>
                )}
              </h1>
              <p className="travel-page__subheading">
                {focusedPackage
                  ? focusedPackage.summary
                  : 'Browse sample multi-day travel routes across India with realistic pacing, stops, and direct WhatsApp or Email inquiry.'}
              </p>
            </div>
          </div>

          {focusedPackage ? (
            <div className="travel-page__filter-reset">
              <Link to="/travel" className="travel-page__filter-btn">
                View all travel routes
              </Link>
            </div>
          ) : (
            <div
              className="travel-page__filters"
              role="group"
              aria-label="Filter travel routes by category"
            >
              {ROUTE_FILTERS.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`travel-page__filter-btn ${
                    selectedCategory === category ? 'travel-page__filter-btn--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="travel-page__list-section" aria-label="Travel route itineraries">
        <div className="container">
          <div className="travel-page__list">
            {visiblePackages.map((pkg) => (
              <article key={pkg.id} className="route-row">
                <div className="route-row__media">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    className="route-row__image"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="route-row__badge">Sample Itinerary</span>
                </div>

                <div className="route-row__content">
                  <div className="route-row__meta">
                    <span className="route-row__category">{pkg.category}</span>
                    <span className="route-row__duration">
                      <Clock size={14} className="route-row__icon" aria-hidden="true" />
                      <span>{pkg.duration}</span>
                    </span>
                  </div>

                  <h2 className="route-row__title">{pkg.title}</h2>

                  <p className="route-row__stops">
                    <MapPin size={14} className="route-row__icon" aria-hidden="true" />
                    <span>{pkg.route}</span>
                  </p>

                  <p className="route-row__summary">{pkg.summary}</p>

                  <div className="route-row__columns">
                    <div>
                      <h3 className="route-row__subhead">Route Highlights</h3>
                      <ul className="route-row__highlights">
                        {pkg.highlights.map((item) => (
                          <li key={item} className="route-row__highlight-item">
                            <Check size={14} className="route-row__check" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="route-row__subhead">Sample Day-by-Day Outline</h3>
                      <ul className="route-row__days">
                        {pkg.sampleDays.map((entry) => (
                          <li key={entry.days} className="route-row__day-item">
                            <strong>{entry.days}:</strong> {entry.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="route-row__footer">
                    <span className="route-row__inquiry-note">
                      Inquire about this route:
                    </span>
                    <div className="route-row__actions">
                      <a
                        href={buildWhatsAppInquiryUrl(
                          `Hello YatraNext, I would like to inquire about the travel route:\nRoute: ${pkg.title}\nStops: ${pkg.route}\nDuration: ${pkg.duration}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="route-row__icon-btn route-row__icon-btn--primary"
                        aria-label={`Inquire about ${pkg.title} on WhatsApp`}
                        title="Inquire on WhatsApp"
                      >
                        <WhatsAppIcon size={20} />
                      </a>

                      <a
                        href={buildMailtoInquiryUrl(
                          `Travel Route Inquiry: ${pkg.title}`,
                          `Route: ${pkg.title}\nStops: ${pkg.route}\nDuration: ${pkg.duration}`
                        )}
                        className="route-row__icon-btn"
                        aria-label={`Inquire about ${pkg.title} via Email`}
                        title="Inquire via Email"
                      >
                        <MailIcon size={20} />
                      </a>

                      <button
                        type="button"
                        className={`route-row__save-btn ${
                          isItemSaved(`package:${pkg.id}`) ? 'route-row__save-btn--saved' : ''
                        }`}
                        onClick={() =>
                          toggleSaveItem({
                            key: `package:${pkg.id}`,
                            type: 'Route Package',
                            id: pkg.id,
                            title: pkg.title,
                            subtitle: `${pkg.route} (${pkg.duration})`,
                            linkTo: `/travel/${pkg.id}`,
                            searchLabel: pkg.searchLabel,
                          })
                        }
                        aria-pressed={isItemSaved(`package:${pkg.id}`)}
                      >
                        <Bookmark size={15} aria-hidden="true" />
                        <span>{isItemSaved(`package:${pkg.id}`) ? 'Saved' : 'Save'}</span>
                      </button>

                      <button
                        type="button"
                        className="btn btn--outline route-row__customize-btn"
                        onClick={() => setCustomizingPackage(pkg)}
                      >
                        <SlidersHorizontal size={15} aria-hidden="true" />
                        <span>Customize</span>
                      </button>

                      <Link
                        to={`/search?destination=${encodeURIComponent(pkg.searchLabel)}`}
                        className="btn btn--primary route-row__search-btn"
                      >
                        Plan custom dates
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="travel-page__places-strip">
            <h2 className="travel-page__strip-title">
              Regional Places Included Across Our Routes ({destinations.length})
            </h2>
            <div className="travel-page__place-chips">
              {destinations.map((place) => (
                <Link
                  key={place.id}
                  to="/destinations"
                  className="travel-page__place-chip"
                >
                  {place.name}, {place.state}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PackageCustomizerModal
        pkg={customizingPackage}
        onClose={() => setCustomizingPackage(null)}
      />
    </main>
  );
}

export default TravelPage;
