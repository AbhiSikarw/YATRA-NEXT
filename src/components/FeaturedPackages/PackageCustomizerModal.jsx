import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  Clock,
  Compass,
  Copy,
  MapPin,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useTripPlan } from '../../context/TripPlanContext';
import { CUSTOMIZER_OPTIONS } from '../../data/packagesData';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';
import './PackageCustomizerModal.css';

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function PackageCustomizerModal({ pkg, onClose, onApplyToSearch }) {
  const { stayTiers, paceOptions, travelerOptions } = CUSTOMIZER_OPTIONS;
  const {
    addOrUpdateSavedItem,
    customRoutes,
    isItemSaved,
    openDrawer,
    saveRouteCustomization,
  } = useTripPlan();

  const [stayTierId, setStayTierId] = useState(stayTiers[1].id);
  const [paceId, setPaceId] = useState(paceOptions[1].id);
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(travelerOptions[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const pkgId = pkg?.id || null;

  useEffect(() => {
    if (!pkgId) return undefined;

    const stored = customRoutes?.[pkgId];
    setStayTierId(stored?.stayTierId || stayTiers[1].id);
    setPaceId(stored?.paceId || paceOptions[1].id);
    setTravelDate(stored?.travelDate || '');
    setTravelers(stored?.travelers || travelerOptions[1]);
    setNotes(stored?.notes || '');
    setCopied(false);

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
    // Hydrate once per opened package ID so edits aren't overwritten
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pkgId, onClose]);

  const updateRouteSetting = (patch) => {
    if (!pkg) return;
    const nextConfig = {
      stayTierId,
      paceId,
      travelDate,
      travelers,
      notes,
      ...patch,
    };
    saveRouteCustomization(pkg.id, nextConfig);
  };

  const selectedStay = useMemo(
    () => stayTiers.find((tier) => tier.id === stayTierId) || stayTiers[0],
    [stayTiers, stayTierId]
  );

  const selectedPace = useMemo(
    () => paceOptions.find((pace) => pace.id === paceId) || paceOptions[0],
    [paceOptions, paceId]
  );

  const customInquiryMessage = useMemo(() => {
    if (!pkg) return '';

    const lines = [
      `Hello YatraNext, I would like a tailored quote & itinerary customization for:`,
      `Route: ${pkg.title} (${pkg.category})`,
      `Stops: ${pkg.route}`,
      `Duration: ${pkg.duration}`,
      `Stay Tier: ${selectedStay.label}`,
      `Travel Pace: ${selectedPace.label}`,
      `Travelers: ${travelers}`,
      `Preferred Start Date: ${travelDate || 'Flexible'}`,
    ];

    if (notes.trim()) {
      lines.push(`Custom Requests: ${notes.trim()}`);
    }

    return lines.join('\n');
  }, [pkg, selectedStay, selectedPace, travelers, travelDate, notes]);

  if (!pkg) return null;

  const todayISO = getTodayISO();

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(customInquiryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleUseInPlanner = () => {
    if (onApplyToSearch) {
      onClose();
      onApplyToSearch(pkg.searchLabel);
    }
  };

  return (
    <div
      className="pkg-modal__backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="pkg-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pkg-modal-title"
      >
        <div className="pkg-modal__header">
          <div className="pkg-modal__header-meta">
            <span className="pkg-modal__eyebrow">
              <SlidersHorizontal size={13} aria-hidden="true" />
              <span>Customize Sample Route</span>
            </span>
            <h3 id="pkg-modal-title" className="pkg-modal__title">
              {pkg.title}
            </h3>
            <p className="pkg-modal__route-meta">
              <span>
                <MapPin size={14} aria-hidden="true" />
                {pkg.route}
              </span>
              <span>
                <Clock size={14} aria-hidden="true" />
                {pkg.duration}
              </span>
            </p>
          </div>

          <button
            type="button"
            className="pkg-modal__close"
            onClick={onClose}
            aria-label={`Close customizer for ${pkg.title}`}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="pkg-modal__body">
          <div className="pkg-modal__layout">
            {/* Left column: configuration controls */}
            <div className="pkg-modal__controls">
              <div className="pkg-modal__section">
                <span className="pkg-modal__label">1. Select Accommodation Tier</span>
                <div className="pkg-modal__tier-grid" role="radiogroup" aria-label="Accommodation tier">
                  {stayTiers.map((tier) => {
                    const isSelected = tier.id === stayTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`pkg-modal__choice-card ${
                          isSelected ? 'pkg-modal__choice-card--active' : ''
                        }`}
                        onClick={() => {
                          setStayTierId(tier.id);
                          updateRouteSetting({ stayTierId: tier.id });
                        }}
                      >
                        <div className="pkg-modal__choice-top">
                          <span className="pkg-modal__choice-title">{tier.label}</span>
                          {isSelected && <Check size={14} className="pkg-modal__choice-check" aria-hidden="true" />}
                        </div>
                        <span className="pkg-modal__choice-desc">{tier.description}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pkg-modal__section">
                <span className="pkg-modal__label">2. Travel Pace</span>
                <div className="pkg-modal__pace-grid" role="radiogroup" aria-label="Travel pace">
                  {paceOptions.map((pace) => {
                    const isSelected = pace.id === paceId;
                    return (
                      <button
                        key={pace.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`pkg-modal__choice-card ${
                          isSelected ? 'pkg-modal__choice-card--active' : ''
                        }`}
                        onClick={() => {
                          setPaceId(pace.id);
                          updateRouteSetting({ paceId: pace.id });
                        }}
                      >
                        <div className="pkg-modal__choice-top">
                          <span className="pkg-modal__choice-title">{pace.label}</span>
                          {isSelected && <Check size={14} className="pkg-modal__choice-check" aria-hidden="true" />}
                        </div>
                        <span className="pkg-modal__choice-desc">{pace.description}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pkg-modal__row">
                <label className="pkg-modal__field" htmlFor="pkg-custom-date">
                  <span className="pkg-modal__label">
                    <Calendar size={13} aria-hidden="true" />
                    <span>Preferred Start Date</span>
                  </span>
                  <input
                    id="pkg-custom-date"
                    type="date"
                    min={todayISO}
                    value={travelDate}
                    onChange={(event) => {
                      const val = event.target.value;
                      setTravelDate(val);
                      updateRouteSetting({ travelDate: val });
                    }}
                    className="pkg-modal__input"
                  />
                </label>

                <label className="pkg-modal__field" htmlFor="pkg-custom-travelers">
                  <span className="pkg-modal__label">
                    <Users size={13} aria-hidden="true" />
                    <span>Travelers</span>
                  </span>
                  <select
                    id="pkg-custom-travelers"
                    value={travelers}
                    onChange={(event) => {
                      const val = event.target.value;
                      setTravelers(val);
                      updateRouteSetting({ travelers: val });
                    }}
                    className="pkg-modal__input"
                  >
                    {travelerOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="pkg-modal__field" htmlFor="pkg-custom-notes">
                <span className="pkg-modal__label">
                  <Compass size={13} aria-hidden="true" />
                  <span>Custom Route Adjustments (Optional)</span>
                </span>
                <textarea
                  id="pkg-custom-notes"
                  rows={2}
                  value={notes}
                  onChange={(event) => {
                    const val = event.target.value;
                    setNotes(val);
                    updateRouteSetting({ notes: val });
                  }}
                  placeholder="E.g. extend stay by 1 night, prefer private cab from airport, vegetarian stays..."
                  className="pkg-modal__textarea"
                />
              </label>
            </div>

            {/* Right column: live summary & direct inquiry */}
            <div className="pkg-modal__summary-panel">
              <div className="pkg-modal__summary-box">
                <div className="pkg-modal__summary-head">
                  <Sparkles size={15} className="pkg-modal__accent-icon" aria-hidden="true" />
                  <span>Tailored Inquiry Brief</span>
                </div>

                <dl className="pkg-modal__spec-list">
                  <div>
                    <dt>Route</dt>
                    <dd>{pkg.route}</dd>
                  </div>
                  <div>
                    <dt>Stay Tier</dt>
                    <dd>{selectedStay.label}</dd>
                  </div>
                  <div>
                    <dt>Pace & Duration</dt>
                    <dd>
                      {selectedPace.label} &bull; {pkg.duration}
                    </dd>
                  </div>
                  <div>
                    <dt>Dates & Group</dt>
                    <dd>
                      {travelDate || 'Flexible dates'} &bull; {travelers}
                    </dd>
                  </div>
                </dl>

                <div className="pkg-modal__days-preview">
                  <span className="pkg-modal__days-label">Included Sample Stops</span>
                  <ul>
                    {pkg.sampleDays.map((entry) => (
                      <li key={entry.days}>
                        <strong>{entry.days}:</strong> {entry.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="pkg-modal__copy-btn"
                  onClick={() =>
                    addOrUpdateSavedItem({
                      key: `package:${pkg.id}`,
                      type: 'Customized Route',
                      id: pkg.id,
                      title: pkg.title,
                      subtitle: `${selectedStay.label} • ${selectedPace.label} • ${travelers}`,
                      linkTo: `/travel/${pkg.id}`,
                      searchLabel: pkg.searchLabel,
                    })
                  }
                >
                  <Bookmark size={14} aria-hidden="true" />
                  <span>
                    {isItemSaved(`package:${pkg.id}`) ? 'Updated in Trip Plan' : 'Save to Trip Plan'}
                  </span>
                </button>

                <button
                  type="button"
                  className="pkg-modal__copy-btn"
                  onClick={handleCopySummary}
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Inquiry brief copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy tailored brief</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pkg-modal__send-row">
                <a
                  href={buildWhatsAppInquiryUrl(customInquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pkg-modal__icon-btn pkg-modal__icon-btn--whatsapp"
                  aria-label={`Send custom ${pkg.title} inquiry on WhatsApp`}
                  title="Send custom inquiry on WhatsApp"
                >
                  <WhatsAppIcon size={21} />
                </a>

                <a
                  href={buildMailtoInquiryUrl(
                    `Custom Route Inquiry: ${pkg.title} (${selectedStay.label})`,
                    customInquiryMessage
                  )}
                  className="pkg-modal__icon-btn"
                  aria-label={`Send custom ${pkg.title} inquiry via Email`}
                  title="Send custom inquiry via Email"
                >
                  <MailIcon size={21} />
                </a>

                <button
                  type="button"
                  className="btn btn--primary pkg-modal__planner-btn"
                  onClick={() => {
                    addOrUpdateSavedItem({
                      key: `package:${pkg.id}`,
                      type: 'Customized Route',
                      id: pkg.id,
                      title: pkg.title,
                      subtitle: `${selectedStay.label} • ${selectedPace.label} • ${travelers}`,
                      linkTo: `/travel/${pkg.id}`,
                      searchLabel: pkg.searchLabel,
                    });
                    onClose();
                    openDrawer({
                      destination: pkg.title,
                      stayStyle:
                        selectedStay.id === 'standard'
                          ? 'Standard Comfort'
                          : selectedStay.id === 'premium'
                            ? 'Premium Retreats'
                            : 'Boutique & Heritage Stays',
                      startDate: travelDate,
                      travelers,
                      notes: `Pace: ${selectedPace.label}${notes.trim() ? ` | ${notes.trim()}` : ''}`,
                    });
                  }}
                >
                  Submit Inquiry
                </button>

                {onApplyToSearch && (
                  <button
                    type="button"
                    className="btn btn--outline pkg-modal__planner-btn"
                    onClick={handleUseInPlanner}
                  >
                    Search Dates
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PackageCustomizerModal;
