import { ArrowRight, Bookmark, Calendar, Info, MapPin } from 'lucide-react';
import { useTripPlan } from '../../context/TripPlanContext';

function DestinationCard({ destination, onSelectDestination, onOpenDetails }) {
  const { isItemSaved, toggleSaveItem } = useTripPlan();
  const savedKey = `destination:${destination.id}`;
  const isSaved = isItemSaved(savedKey);

  return (
    <article className="destination-card">
      <div className="destination-card__media-wrap">
        <button
          type="button"
          className="destination-card__media-btn"
          onClick={() => onOpenDetails(destination)}
          aria-label={`View details for ${destination.name}, ${destination.state}`}
        >
          <div className="destination-card__media">
            <img
              src={destination.image}
              alt={destination.imageAlt}
              className="destination-card__image"
              loading="lazy"
              decoding="async"
            />
            <span className="destination-card__photo-hint">View details</span>
          </div>
        </button>

        <button
          type="button"
          className={`destination-card__save-btn ${
            isSaved ? 'destination-card__save-btn--saved' : ''
          }`}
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
          aria-label={isSaved ? `Remove ${destination.name} from saved plan` : `Save ${destination.name} to trip plan`}
          title={isSaved ? 'Saved in Trip Plan' : 'Save to Trip Plan'}
        >
          <Bookmark size={14} aria-hidden="true" />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <div className="destination-card__body">
        <div className="destination-card__meta">
          <span className="destination-card__region">{destination.region} India</span>
          <span className="destination-card__state">
            <MapPin size={13} aria-hidden="true" />
            <span>{destination.state}</span>
          </span>
        </div>

        <h3 className="destination-card__title">{destination.name}</h3>

        <p className="destination-card__description">{destination.description}</p>

        <div className="destination-card__footer">
          <span className="destination-card__season">
            <Calendar size={14} className="destination-card__season-icon" aria-hidden="true" />
            <span>{destination.bestSeason}</span>
          </span>

          <div className="destination-card__actions">
            <button
              type="button"
              className="destination-card__details-btn"
              onClick={() => onOpenDetails(destination)}
            >
              <Info size={13} aria-hidden="true" />
              <span>Details</span>
            </button>

            <button
              type="button"
              className="destination-card__action"
              onClick={() => onSelectDestination(destination.searchLabel)}
            >
              <span>Plan route</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
