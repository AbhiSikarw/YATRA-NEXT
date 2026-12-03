import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkCheck,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  Copy,
  Download,
  History,
  Phone,
  RotateCcw,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useTripPlan } from '../../context/TripPlanContext';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import MailIcon from '../MailIcon/MailIcon';
import {
  COMPANY_CONTACT,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
} from '../../utils/contactLinks';
import './TripPlanDrawer.css';

const STAY_STYLE_OPTIONS = [
  'Standard Comfort',
  'Boutique & Heritage Stays',
  'Nature & Backwater Retreats',
  'City & Transit Hotels',
  'Premium Retreats',
];

const TRAVELER_OPTIONS = [
  '1 Traveler',
  '2 Travelers',
  '3 Travelers',
  '4 Travelers',
  '5+ Group',
];

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function buildCompiledBrief(form, savedItems, refId) {
  const lines = [
    refId
      ? `Hello YatraNext (${refId}), here is my trip inquiry:`
      : 'Hello YatraNext, I would like to submit a trip inquiry:',
    `Name: ${form.fullName || 'Not provided'}`,
    `Phone: ${form.phone || 'Not provided'}`,
    `Email: ${form.email || 'Not provided'}`,
    `Destination / Route: ${form.destination || 'See shortlisted items'}`,
    `Preferred Stays: ${form.stayStyle}`,
    `Departure Date: ${form.startDate || 'Flexible'}`,
    `Travelers: ${form.travelers}`,
  ];

  if (savedItems.length > 0) {
    lines.push('Shortlisted Items:');
    savedItems.forEach((item, idx) => {
      lines.push(`  ${idx + 1}. [${item.type}] ${item.title}${item.subtitle ? ` — ${item.subtitle}` : ''}`);
    });
  }

  if (form.notes && form.notes.trim()) {
    lines.push(`Notes: ${form.notes.trim()}`);
  }

  return lines.join('\n');
}

function TripPlanDrawer() {
  const {
    savedItems,
    inquiries,
    isDrawerOpen,
    drawerTab,
    setDrawerTab,
    inquiryDraft,
    setInquiryDraft,
    contactProfile,
    setContactProfile,
    removeSavedItem,
    clearSavedItems,
    closeDrawer,
    recordInquiry,
    removeInquiry,
    clearInquiryHistory,
  } = useTripPlan();

  const fullName = contactProfile?.fullName || '';
  const phone = contactProfile?.phone || '';
  const email = contactProfile?.email || '';
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [copiedId, setCopiedId] = useState('');
  const drawerBodyRef = useRef(null);

  useEffect(() => {
    if (!isDrawerOpen) {
      setSubmittedRecord(null);
      setFormError('');
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const currentMessage = useMemo(
    () =>
      buildCompiledBrief(
        {
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          destination: inquiryDraft.destination.trim(),
          stayStyle: inquiryDraft.stayStyle,
          startDate: inquiryDraft.startDate,
          travelers: inquiryDraft.travelers,
          notes: inquiryDraft.notes,
        },
        savedItems,
        null
      ),
    [fullName, phone, email, inquiryDraft, savedItems]
  );

  const submittedMessage = useMemo(() => {
    if (!submittedRecord) return '';
    return buildCompiledBrief(
      submittedRecord,
      submittedRecord.savedItemsSnapshot || [],
      submittedRecord.id
    );
  }, [submittedRecord]);

  useEffect(() => {
    if (submittedRecord && drawerBodyRef.current) {
      drawerBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [submittedRecord]);

  if (!isDrawerOpen) return null;

  const todayISO = getTodayISO();

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedDest = inquiryDraft.destination.trim();

    if (!trimmedName) {
      setFormError('Please enter your full name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    const hasValidPhone = digitsOnly.length >= 10;
    const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!hasValidPhone && !hasValidEmail) {
      setFormError('Please provide a valid 10-digit phone number or email address so our team can reach you.');
      return;
    }

    if (!trimmedDest && savedItems.length === 0) {
      setFormError('Please enter a destination or save at least one route or place to inquire about.');
      return;
    }

    setFormError('');

    const record = recordInquiry({
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      destination: trimmedDest || savedItems.map((i) => i.title).join(', '),
      stayStyle: inquiryDraft.stayStyle,
      startDate: inquiryDraft.startDate || 'Flexible',
      travelers: inquiryDraft.travelers,
      notes: inquiryDraft.notes.trim(),
      savedItemsSnapshot: savedItems,
    });

    setSubmittedRecord(record);
    setInquiryDraft((prev) => ({
      ...prev,
      destination: '',
      startDate: '',
      notes: '',
    }));
  };

  const handleDownloadBrief = (filename, content) => {
    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Ignore download errors cleanly
    }
  };

  const handleReuseInquiry = (rec) => {
    setSubmittedRecord(null);
    setFormError('');
    setContactProfile({
      fullName: rec.fullName || fullName,
      phone: rec.phone || phone,
      email: rec.email || email,
    });
    setInquiryDraft({
      destination: rec.destination || '',
      stayStyle: rec.stayStyle || STAY_STYLE_OPTIONS[1],
      startDate: rec.startDate && rec.startDate !== 'Flexible' ? rec.startDate : '',
      travelers: rec.travelers || TRAVELER_OPTIONS[1],
      notes: rec.notes || '',
    });
    setDrawerTab('plan');
  };

  const handleCopy = async (text, tag) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(tag);
      setTimeout(() => setCopiedId(''), 2500);
    } catch {
      setCopiedId('');
    }
  };

  return (
    <div
      className="trip-drawer__backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDrawer();
        }
      }}
    >
      <aside
        className="trip-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trip-drawer-title"
      >
        <div className="trip-drawer__header">
          <div>
            <span className="trip-drawer__eyebrow">
              <Compass size={13} aria-hidden="true" />
              <span>YatraNext Planner</span>
            </span>
            <h2 id="trip-drawer-title" className="trip-drawer__title">
              Your Trip Plan &amp; Inquiry
            </h2>
          </div>

          <button
            type="button"
            className="trip-drawer__close"
            onClick={closeDrawer}
            aria-label="Close trip plan drawer"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="trip-drawer__tabs" role="tablist" aria-label="Trip plan sections">
          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'plan'}
            className={`trip-drawer__tab ${drawerTab === 'plan' ? 'trip-drawer__tab--active' : ''}`}
            onClick={() => setDrawerTab('plan')}
          >
            <BookmarkCheck size={15} aria-hidden="true" />
            <span>
              {savedItems.length > 0
                ? `Plan & Inquire (${savedItems.length})`
                : 'Trip Inquiry'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={drawerTab === 'history'}
            className={`trip-drawer__tab ${drawerTab === 'history' ? 'trip-drawer__tab--active' : ''}`}
            onClick={() => setDrawerTab('history')}
          >
            <History size={15} aria-hidden="true" />
            <span>My Inquiries ({inquiries.length})</span>
          </button>
        </div>

        <div ref={drawerBodyRef} className="trip-drawer__body">
          {drawerTab === 'plan' ? (
            <>
              {submittedRecord && (
                <div
                  key={submittedRecord.id}
                  className="trip-drawer__success"
                  role="status"
                  aria-live="polite"
                >
                  <div className="trip-drawer__success-banner">
                    <div className="trip-drawer__success-badge" aria-hidden="true">
                      <CheckCircle2 size={20} />
                    </div>
                    <div className="trip-drawer__success-head-copy">
                      <span className="trip-drawer__success-kicker">Inquiry Confirmed</span>
                      <p className="trip-drawer__success-title">
                        Reference {submittedRecord.id}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="trip-drawer__success-dismiss"
                      onClick={() => setSubmittedRecord(null)}
                      aria-label="Dismiss confirmation"
                      title="Dismiss"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="trip-drawer__success-body">
                    <p className="trip-drawer__success-desc">
                      Thank you, <strong>{submittedRecord.fullName}</strong>! Your trip inquiry is
                      confirmed. Our team will contact you shortly, or message us right away:
                    </p>

                    <div className="trip-drawer__success-chips">
                      <span>{submittedRecord.destination}</span>
                      <span>{submittedRecord.startDate}</span>
                      <span>{submittedRecord.travelers}</span>
                      <span>{submittedRecord.stayStyle}</span>
                    </div>

                    <div className="trip-drawer__dispatch-row">
                      <a
                        href={buildWhatsAppInquiryUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary trip-drawer__dispatch-btn"
                      >
                        <WhatsAppIcon size={17} />
                        <span>Send on WhatsApp</span>
                      </a>

                      <a
                        href={buildMailtoInquiryUrl(
                          `Trip Inquiry ${submittedRecord.id}: ${submittedRecord.destination}`,
                          submittedMessage
                        )}
                        className="btn btn--outline trip-drawer__dispatch-btn"
                      >
                        <MailIcon size={17} />
                        <span>Send Email</span>
                      </a>

                      <a
                        href={COMPANY_CONTACT.phoneHref}
                        className="btn btn--outline trip-drawer__dispatch-btn"
                      >
                        <Phone size={15} aria-hidden="true" />
                        <span>Call {COMPANY_CONTACT.phone}</span>
                      </a>
                    </div>

                    <div className="trip-drawer__success-footer">
                      <button
                        type="button"
                        className="trip-drawer__secondary-action"
                        onClick={() => setDrawerTab('history')}
                      >
                        View My Inquiries ({inquiries.length})
                      </button>
                      <button
                        type="button"
                        className="trip-drawer__secondary-action trip-drawer__secondary-action--primary"
                        onClick={() => setSubmittedRecord(null)}
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {!submittedRecord && savedItems.length > 0 && (
                <div className="trip-drawer__section">
                  <div className="trip-drawer__section-head">
                    <h3 className="trip-drawer__section-title">
                      Shortlisted Places &amp; Routes ({savedItems.length})
                    </h3>
                    <button
                      type="button"
                      className="trip-drawer__text-btn"
                      onClick={clearSavedItems}
                    >
                      Clear all
                    </button>
                  </div>

                  <ul className="trip-drawer__saved-list">
                    {savedItems.map((item) => (
                      <li key={item.key} className="trip-drawer__saved-item">
                        <div className="trip-drawer__saved-copy">
                          <span className="trip-drawer__saved-type">{item.type}</span>
                          <p className="trip-drawer__saved-title">{item.title}</p>
                          {item.subtitle && (
                            <p className="trip-drawer__saved-sub">{item.subtitle}</p>
                          )}
                          {item.linkTo && (
                            <Link
                              to={item.linkTo}
                              className="trip-drawer__saved-link"
                              onClick={closeDrawer}
                            >
                              Open route details
                            </Link>
                          )}
                        </div>
                        <button
                          type="button"
                          className="trip-drawer__remove-btn"
                          onClick={() => removeSavedItem(item.key)}
                          aria-label={`Remove ${item.title} from trip plan`}
                          title="Remove"
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!submittedRecord && (
                <form
                  className={`trip-drawer__form ${
                    savedItems.length === 0 ? 'trip-drawer__form--flush' : ''
                  }`}
                  onSubmit={handleSubmit}
                  noValidate
                >
                <h3 className="trip-drawer__section-title">Submit Trip Request</h3>

                <div className="trip-drawer__field-grid">
                  <label className="trip-drawer__field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      className="trip-drawer__input"
                      placeholder="Your name"
                      value={fullName}
                      onChange={(e) => {
                        setContactProfile({ fullName: e.target.value });
                        if (formError) setFormError('');
                      }}
                    />
                  </label>

                  <label className="trip-drawer__field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      className="trip-drawer__input"
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => {
                        setContactProfile({ phone: e.target.value });
                        if (formError) setFormError('');
                      }}
                    />
                  </label>

                  <label className="trip-drawer__field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      className="trip-drawer__input"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setContactProfile({ email: e.target.value });
                        if (formError) setFormError('');
                      }}
                    />
                  </label>

                  <label className="trip-drawer__field">
                    <span>
                      Destination / Circuit{savedItems.length === 0 ? ' *' : ''}
                    </span>
                    <input
                      type="text"
                      className="trip-drawer__input"
                      placeholder="e.g. Udaipur, Ladakh, Kerala"
                      value={inquiryDraft.destination}
                      onChange={(e) => {
                        setInquiryDraft((prev) => ({ ...prev, destination: e.target.value }));
                        if (formError) setFormError('');
                      }}
                    />
                  </label>

                  <label className="trip-drawer__field">
                    <span>
                      <Calendar size={13} aria-hidden="true" /> Preferred Start Date
                    </span>
                    <input
                      type="date"
                      min={todayISO}
                      className="trip-drawer__input"
                      value={inquiryDraft.startDate}
                      onChange={(e) =>
                        setInquiryDraft((prev) => ({ ...prev, startDate: e.target.value }))
                      }
                    />
                  </label>

                  <label className="trip-drawer__field">
                    <span>
                      <Users size={13} aria-hidden="true" /> Travelers
                    </span>
                    <select
                      className="trip-drawer__input"
                      value={inquiryDraft.travelers}
                      onChange={(e) =>
                        setInquiryDraft((prev) => ({ ...prev, travelers: e.target.value }))
                      }
                    >
                      {TRAVELER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="trip-drawer__field">
                  <span>Preferred Stay Category</span>
                  <select
                    className="trip-drawer__input"
                    value={inquiryDraft.stayStyle}
                    onChange={(e) =>
                      setInquiryDraft((prev) => ({ ...prev, stayStyle: e.target.value }))
                    }
                  >
                    {STAY_STYLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="trip-drawer__field">
                  <span>Trip Preferences / Notes</span>
                  <textarea
                    rows={3}
                    className="trip-drawer__textarea"
                    placeholder="Mention preferred cities, pickup city, hotel budget comfort, or special requirements..."
                    value={inquiryDraft.notes}
                    onChange={(e) =>
                      setInquiryDraft((prev) => ({ ...prev, notes: e.target.value }))
                    }
                  />
                </label>

                {formError && (
                  <p className="trip-drawer__error" role="alert">
                    {formError}
                  </p>
                )}

                <div className="trip-drawer__form-actions">
                  <button type="submit" className="btn btn--primary trip-drawer__submit-btn">
                    <Send size={15} aria-hidden="true" />
                    <span>Submit Inquiry</span>
                  </button>

                  <button
                    type="button"
                    className="trip-drawer__icon-btn"
                    onClick={() => handleCopy(currentMessage, 'draft')}
                    aria-label="Copy inquiry summary"
                    title="Copy inquiry summary"
                  >
                    {copiedId === 'draft' ? <Check size={17} /> : <Copy size={17} />}
                  </button>

                  <a
                    href={buildWhatsAppInquiryUrl(currentMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="trip-drawer__icon-btn trip-drawer__icon-btn--whatsapp"
                    aria-label="Send directly via WhatsApp"
                    title="Send directly via WhatsApp"
                  >
                    <WhatsAppIcon size={19} />
                  </a>

                  <a
                    href={buildMailtoInquiryUrl(
                      `Trip Inquiry: ${inquiryDraft.destination || 'Custom India Route'}`,
                      currentMessage
                    )}
                    className="trip-drawer__icon-btn"
                    aria-label="Send directly via Email"
                    title="Send directly via Email"
                  >
                    <MailIcon size={19} />
                  </a>
                </div>
              </form>
              )}
            </>
          ) : (
            <div className="trip-drawer__section">
              <div className="trip-drawer__section-head">
                <h3 className="trip-drawer__section-title">
                  My Inquiries ({inquiries.length})
                </h3>
                {inquiries.length > 0 && (
                  <button
                    type="button"
                    className="trip-drawer__text-btn"
                    onClick={clearInquiryHistory}
                  >
                    Clear history
                  </button>
                )}
              </div>

              {inquiries.length === 0 ? (
                <p className="trip-drawer__empty">
                  No previous inquiries submitted yet. Complete the form in{' '}
                  <strong>Trip Inquiry</strong> to submit your travel request.
                </p>
              ) : (
                <ul className="trip-drawer__history-list">
                  {inquiries.map((rec) => {
                    const recMessage = buildCompiledBrief(
                      rec,
                      rec.savedItemsSnapshot || [],
                      rec.id
                    );
                    return (
                      <li key={rec.id} className="trip-drawer__history-card">
                        <div className="trip-drawer__history-top">
                          <span className="trip-drawer__history-id">
                            <ClipboardList size={14} aria-hidden="true" />
                            <span>{rec.id}</span>
                          </span>
                          <span className="trip-drawer__history-date">
                            {new Date(rec.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <p className="trip-drawer__history-dest">{rec.destination}</p>
                        <p className="trip-drawer__history-meta">
                          {rec.stayStyle} &bull; {rec.startDate} &bull; {rec.travelers}
                        </p>
                        <div className="trip-drawer__history-actions">
                          <a
                            href={buildWhatsAppInquiryUrl(recMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="trip-drawer__mini-link"
                          >
                            <WhatsAppIcon size={15} />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={buildMailtoInquiryUrl(
                              `Trip Inquiry ${rec.id}: ${rec.destination}`,
                              recMessage
                            )}
                            className="trip-drawer__mini-link"
                          >
                            <MailIcon size={15} />
                            <span>Email</span>
                          </a>
                          <button
                            type="button"
                            className="trip-drawer__mini-link"
                            onClick={() => handleCopy(recMessage, rec.id)}
                          >
                            {copiedId === rec.id ? <Check size={14} /> : <Copy size={14} />}
                            <span>{copiedId === rec.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            type="button"
                            className="trip-drawer__mini-link"
                            onClick={() => handleDownloadBrief(`YatraNext-${rec.id}.txt`, recMessage)}
                            title="Download summary file"
                          >
                            <Download size={14} aria-hidden="true" />
                            <span>Save .txt</span>
                          </button>
                          <button
                            type="button"
                            className="trip-drawer__mini-link"
                            onClick={() => handleReuseInquiry(rec)}
                            title="Load into inquiry form"
                          >
                            <RotateCcw size={14} aria-hidden="true" />
                            <span>Reuse</span>
                          </button>
                          <button
                            type="button"
                            className="trip-drawer__mini-link"
                            onClick={() => removeInquiry(rec.id)}
                            aria-label={`Delete inquiry ${rec.id}`}
                            title="Delete inquiry"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

export default TripPlanDrawer;
