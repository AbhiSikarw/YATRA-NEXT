import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import { useTripPlan } from '../../context/TripPlanContext';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';

function PackageCard({ pkg, onCustomizePackage }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { isItemSaved, toggleSaveItem } = useTripPlan();
  const savedKey = `package:${pkg.id}`;
  const isSaved = isItemSaved(savedKey);

  return (
    <article className="package-card">
      <div className="package-card__media">
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          className="package-card__image"
          loading="lazy"
          decoding="async"
        />
        <span className="package-card__badge">Curated Route</span>
        <button
          type="button"
          className={`package-card__save-btn ${
            isSaved ? 'package-card__save-btn--saved' : ''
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
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${pkg.title} from trip plan` : `Save ${pkg.title} to trip plan`}
        >
          <Bookmark size={14} aria-hidden="true" />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <div className="package-card__body">
        <div className="package-card__top-meta">
          <span className="package-card__category">{pkg.category}</span>
          <span className="package-card__duration">
            <Clock size={14} className="package-card__duration-icon" aria-hidden="true" />
            <span>{pkg.duration}</span>
          </span>
        </div>

        <h3 className="package-card__title">
          <Link to={`/travel/${pkg.id}`} className="package-card__title-link">
            {pkg.title}
          </Link>
        </h3>

        <p className="package-card__route">
          <MapPin size={14} className="package-card__route-icon" aria-hidden="true" />
          <span>{pkg.route}</span>
        </p>

        <p className="package-card__summary">{pkg.summary}</p>

        <ul className="package-card__highlights" aria-label="Sample itinerary highlights">
          {pkg.highlights.map((item) => (
            <li key={item} className="package-card__highlight-item">
              <Check size={15} className="package-card__check-icon" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {isExpanded && (
          <div className="package-card__schedule">
            <p className="package-card__schedule-title">Sample Day-by-Day Outline</p>
            <ul className="package-card__schedule-list">
              {pkg.sampleDays.map((entry) => (
                <li key={entry.days} className="package-card__schedule-item">
                  <strong>{entry.days}:</strong> {entry.detail}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="package-card__footer">
          <button
            type="button"
            className="package-card__toggle"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Hide outline' : 'Preview outline'}</span>
            {isExpanded ? (
              <ChevronUp size={15} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} aria-hidden="true" />
            )}
          </button>

          <div className="package-card__actions">
            <a
              href={buildWhatsAppInquiryUrl(
                `Hello YatraNext, I would like to inquire about the package route:\nPackage: ${pkg.title}\nRoute: ${pkg.route}\nDuration: ${pkg.duration}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="package-card__whatsapp-btn"
              aria-label={`Inquire about ${pkg.title} route on WhatsApp`}
              title="Inquire on WhatsApp"
            >
              <WhatsAppIcon size={19} />
            </a>

            <a
              href={buildMailtoInquiryUrl(
                `Package Route Inquiry: ${pkg.title}`,
                `Package: ${pkg.title}\nRoute: ${pkg.route}\nDuration: ${pkg.duration}`
              )}
              className="package-card__mail-btn"
              aria-label={`Inquire about ${pkg.title} route via Email`}
              title="Inquire via Email"
            >
              <MailIcon size={19} />
            </a>

            <button
              type="button"
              className="btn btn--primary package-card__cta"
              onClick={() => onCustomizePackage(pkg)}
            >
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>Customize route</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PackageCard;
