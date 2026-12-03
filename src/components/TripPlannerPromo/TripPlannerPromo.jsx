import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ClipboardList,
  Compass,
  Route,
  SlidersHorizontal,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useTripPlan } from '../../context/TripPlanContext';
import {
  STORAGE_KEYS,
  readStoredValue,
  writeStoredValue,
} from '../../utils/storage';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';
import './TripPlannerPromo.css';

const FEATURE_ICON_MAP = {
  route: Route,
  sliders: SlidersHorizontal,
  clipboard: ClipboardList,
};

function TripPlannerPromo({
  eyebrow,
  heading,
  headingAccent,
  description,
  features,
  destinations,
  durations,
  paces,
  sampleItineraries,
  onApplyDestination,
}) {
  const initialPrefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
  const [selectedDestId, setSelectedDestId] = useState(() =>
    destinations.some((d) => d.id === initialPrefs?.plannerDestId)
      ? initialPrefs.plannerDestId
      : destinations[0]?.id || 'udaipur'
  );
  const [selectedDuration, setSelectedDuration] = useState(() =>
    durations.includes(initialPrefs?.plannerDuration)
      ? initialPrefs.plannerDuration
      : durations[0] || '3 Days'
  );
  const [selectedPace, setSelectedPace] = useState(() =>
    paces.includes(initialPrefs?.plannerPace)
      ? initialPrefs.plannerPace
      : paces[0] || 'Relaxed'
  );
  const { elementRef, isVisible } = useScrollReveal();
  const { isItemSaved, openDrawer, toggleSaveItem } = useTripPlan();

  useEffect(() => {
    const prefs = readStoredValue(STORAGE_KEYS.PLANNER_PREFS, {});
    writeStoredValue(STORAGE_KEYS.PLANNER_PREFS, {
      ...prefs,
      plannerDestId: selectedDestId,
      plannerDuration: selectedDuration,
      plannerPace: selectedPace,
    });
  }, [selectedDestId, selectedDuration, selectedPace]);

  const activeDestination =
    destinations.find((item) => item.id === selectedDestId) || destinations[0];

  const itineraryDraft =
    sampleItineraries?.[selectedDestId]?.[selectedDuration]?.[selectedPace] || [];

  const draftKey = `draft:${selectedDestId}:${selectedDuration}:${selectedPace}`;
  const isDraftSaved = isItemSaved(draftKey);
  const draftSummaryLines = itineraryDraft
    .map((item) => `${item.day}: ${item.plan}`)
    .join('\n');
  const draftInquiryText = `Hello YatraNext, I drafted this itinerary on your planner:\nDestination: ${activeDestination?.label}\nLength: ${selectedDuration}\nPace: ${selectedPace}\n\n${draftSummaryLines}`;

  return (
    <section
      id="trip-planner"
      className="trip-planner"
      aria-labelledby="trip-planner-heading"
    >
      <div
        ref={elementRef}
        className={`container trip-planner__layout reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="trip-planner__intro">
          {eyebrow && (
            <p className="trip-planner__eyebrow">
              <span className="trip-planner__eyebrow-line" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}

          <h2 id="trip-planner-heading" className="trip-planner__heading">
            {heading}{' '}
            {headingAccent && (
              <em className="heading-italic heading-italic--accent">{headingAccent}</em>
            )}
          </h2>

          <p className="trip-planner__description">{description}</p>

          <ul className="trip-planner__features">
            {features.map((feature) => {
              const IconComponent = FEATURE_ICON_MAP[feature.icon] || Route;
              return (
                <li key={feature.id} className="trip-planner__feature-item">
                  <div className="trip-planner__feature-icon-box" aria-hidden="true">
                    <IconComponent size={18} className="trip-planner__feature-icon" />
                  </div>
                  <div>
                    <h3 className="trip-planner__feature-title">{feature.title}</h3>
                    <p className="trip-planner__feature-desc">{feature.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="trip-planner__workspace" aria-label="Interactive trip itinerary planner">
          <div className="trip-planner__workspace-bar">
            <div className="trip-planner__workspace-brand">
              <Compass size={17} className="trip-planner__workspace-icon" aria-hidden="true" />
              <span>YatraNext Itinerary Planner</span>
            </div>
            <span className="trip-planner__sample-tag">Live Route Builder</span>
          </div>

          <div className="trip-planner__workspace-body">
            <div className="trip-planner__controls">
              <div className="trip-planner__control-group">
                <span className="trip-planner__control-label">Destination</span>
                <div className="trip-planner__btn-row" role="group" aria-label="Choose destination">
                  {destinations.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      className={`trip-planner__option-btn ${
                        selectedDestId === dest.id ? 'trip-planner__option-btn--active' : ''
                      }`}
                      onClick={() => setSelectedDestId(dest.id)}
                      aria-pressed={selectedDestId === dest.id}
                    >
                      {dest.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="trip-planner__control-split">
                <div className="trip-planner__control-group">
                  <span className="trip-planner__control-label">Length</span>
                  <div className="trip-planner__btn-row" role="group" aria-label="Choose trip length">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        className={`trip-planner__option-btn ${
                          selectedDuration === duration ? 'trip-planner__option-btn--active' : ''
                        }`}
                        onClick={() => setSelectedDuration(duration)}
                        aria-pressed={selectedDuration === duration}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="trip-planner__control-group">
                  <span className="trip-planner__control-label">Daily Pace</span>
                  <div className="trip-planner__btn-row" role="group" aria-label="Choose daily pace">
                    {paces.map((pace) => (
                      <button
                        key={pace}
                        type="button"
                        className={`trip-planner__option-btn ${
                          selectedPace === pace ? 'trip-planner__option-btn--active' : ''
                        }`}
                        onClick={() => setSelectedPace(pace)}
                        aria-pressed={selectedPace === pace}
                      >
                        {pace}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="trip-planner__draft">
              <div className="trip-planner__draft-header">
                <span className="trip-planner__draft-title">
                  Route Draft: {activeDestination?.label} ({selectedDuration}, {selectedPace})
                </span>
              </div>

              <ul
                key={`${selectedDestId}-${selectedDuration}-${selectedPace}`}
                className="trip-planner__draft-list"
              >
                {itineraryDraft.map((item) => (
                  <li key={item.day} className="trip-planner__draft-item">
                    <span className="trip-planner__draft-day">{item.day}</span>
                    <span className="trip-planner__draft-text">{item.plan}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="trip-planner__workspace-footer">
              <div className="trip-planner__footer-actions">
                <a
                  href={buildWhatsAppInquiryUrl(draftInquiryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="trip-planner__icon-btn trip-planner__icon-btn--whatsapp"
                  aria-label="Send drafted itinerary on WhatsApp"
                  title="Send drafted itinerary on WhatsApp"
                >
                  <WhatsAppIcon size={19} />
                </a>

                <a
                  href={buildMailtoInquiryUrl(
                    `Trip Plan Draft: ${activeDestination?.label} (${selectedDuration})`,
                    draftInquiryText
                  )}
                  className="trip-planner__icon-btn"
                  aria-label="Send drafted itinerary via Email"
                  title="Send drafted itinerary via Email"
                >
                  <MailIcon size={19} />
                </a>

                <button
                  type="button"
                  className={`trip-planner__save-btn ${
                    isDraftSaved ? 'trip-planner__save-btn--saved' : ''
                  }`}
                  onClick={() =>
                    toggleSaveItem({
                      key: draftKey,
                      type: 'Planned Draft',
                      id: draftKey,
                      title: `${activeDestination?.label} (${selectedDuration})`,
                      subtitle: `${selectedPace} pace • ${itineraryDraft.length} day blocks`,
                      searchLabel: activeDestination?.searchLabel,
                    })
                  }
                  aria-pressed={isDraftSaved}
                >
                  <Bookmark size={14} aria-hidden="true" />
                  <span>{isDraftSaved ? 'Saved' : 'Save Draft'}</span>
                </button>

                <button
                  type="button"
                  className="btn btn--outline trip-planner__inquire-btn"
                  onClick={() =>
                    openDrawer({
                      destination: activeDestination?.searchLabel || activeDestination?.label,
                      notes: `Planned ${selectedDuration} (${selectedPace} pace) for ${activeDestination?.label}`,
                    })
                  }
                >
                  <span>Inquire</span>
                </button>
              </div>

              <button
                type="button"
                className="btn btn--primary trip-planner__apply-btn"
                onClick={() => onApplyDestination(activeDestination?.searchLabel)}
              >
                <span>Use in search</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TripPlannerPromo;
