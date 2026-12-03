import { useEffect } from 'react';
import { ArrowRight, Bookmark, Calendar, Check, Clock, MapPin, Plane, X } from 'lucide-react';
import { useTripPlan } from '../../context/TripPlanContext';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';

function DestinationModal({ destination, onClose, onSelectDestination }) {
  const { isItemSaved, toggleSaveItem } = useTripPlan();
  useEffect(() => {
    if (!destination) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) return null;

  const { details } = destination;
  const savedKey = `destination:${destination.id}`;
  const isSaved = isItemSaved(savedKey);

  const handlePlanTrip = () => {
    onClose();
    onSelectDestination(destination.searchLabel);
  };

  return (
    <div
      className="dest-modal__backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="dest-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dest-modal-title"
      >
        <div className="dest-modal__media">
          <img
            src={destination.image}
            alt={destination.imageAlt}
            className="dest-modal__image"
          />
          <button
            type="button"
            className="dest-modal__close"
            onClick={onClose}
            aria-label={`Close details for ${destination.name}`}
          >
            <X size={18} aria-hidden="true" />
          </button>
          <span className="dest-modal__badge">
            {destination.region} India &bull; {destination.state}
          </span>
        </div>

        <div className="dest-modal__body">
          <div className="dest-modal__header">
            <h3 id="dest-modal-title" className="dest-modal__title">
              {destination.name}
            </h3>
            <p className="dest-modal__location">
              <MapPin size={14} className="dest-modal__icon" aria-hidden="true" />
              <span>{destination.state}, India</span>
            </p>
          </div>

          <p className="dest-modal__overview">{details.overview}</p>

          <div className="dest-modal__facts">
            <div className="dest-modal__fact">
              <Calendar size={15} className="dest-modal__icon" aria-hidden="true" />
              <div>
                <span className="dest-modal__fact-label">Best Season</span>
                <span className="dest-modal__fact-value">{destination.bestSeason}</span>
              </div>
            </div>

            <div className="dest-modal__fact">
              <Clock size={15} className="dest-modal__icon" aria-hidden="true" />
              <div>
                <span className="dest-modal__fact-label">Suggested Stay</span>
                <span className="dest-modal__fact-value">{details.recommendedDuration}</span>
              </div>
            </div>

            <div className="dest-modal__fact">
              <Plane size={15} className="dest-modal__icon" aria-hidden="true" />
              <div>
                <span className="dest-modal__fact-label">Nearest Arrival Hub</span>
                <span className="dest-modal__fact-value">{details.nearestHub}</span>
              </div>
            </div>
          </div>

          <div className="dest-modal__highlights-wrap">
            <h4 className="dest-modal__highlights-title">Key Places &amp; Experiences</h4>
            <ul className="dest-modal__highlights">
              {details.highlights.map((item) => (
                <li key={item} className="dest-modal__highlight-item">
                  <Check size={15} className="dest-modal__check-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dest-modal__footer">
            <button
              type="button"
              className="dest-modal__cancel-btn"
              onClick={onClose}
            >
              Close
            </button>

            <button
              type="button"
              className={`dest-modal__save-btn ${isSaved ? 'dest-modal__save-btn--saved' : ''}`}
              onClick={() =>
                toggleSaveItem({
                  key: savedKey,
                  type: 'Destination',
                  id: destination.id,
                  title: destination.name,
                  subtitle: `${destination.state} • Best: ${destination.bestSeason}`,
                  searchLabel: destination.searchLabel,
                })
              }
              aria-pressed={isSaved}
            >
              <Bookmark size={15} aria-hidden="true" />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <a
              href={buildWhatsAppInquiryUrl(
                `Hello YatraNext, I would like to inquire about planning a trip to ${destination.name} (${destination.state}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="dest-modal__whatsapp-btn"
              aria-label={`Inquire about ${destination.name} on WhatsApp`}
              title="Inquire on WhatsApp"
            >
              <WhatsAppIcon size={21} />
            </a>

            <a
              href={buildMailtoInquiryUrl(
                `Destination Inquiry: ${destination.name}`,
                `Hello YatraNext, I would like to inquire about planning a trip to ${destination.name} (${destination.state}).`
              )}
              className="dest-modal__mail-btn"
              aria-label={`Inquire about ${destination.name} via Email`}
              title="Inquire via Email"
            >
              <MailIcon size={21} />
            </a>

            <button
              type="button"
              className="btn btn--primary dest-modal__cta"
              onClick={handlePlanTrip}
            >
              <span>Plan a trip to {destination.name}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DestinationModal;
