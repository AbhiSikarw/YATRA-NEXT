import { useState } from 'react';
import { Send, Star, X } from 'lucide-react';

const TRIP_STYLES = ['Family Trip', 'Couple Retreat', 'Solo Journey', 'Small Group'];

const ROUTE_SUGGESTIONS = [
  'Udaipur, Rajasthan',
  'Spiti Valley, Himachal Pradesh',
  'Alleppey & Munnar, Kerala',
  'Leh & Ladakh',
  'Rishikesh, Uttarakhand',
  'Hampi, Karnataka',
  'Darjeeling, West Bengal',
  'Varanasi, Uttar Pradesh',
  'Jaisalmer, Rajasthan',
  'Sohra & Shillong, Meghalaya',
  'Rann of Kutch, Gujarat',
  'Mahabalipuram, Tamil Nadu',
  'Gangtok & Tsomgo, Sikkim',
];

function FeedbackForm({ onSubmitReview, onCancel }) {
  const [name, setName] = useState('');
  const [route, setRoute] = useState('');
  const [tripStyle, setTripStyle] = useState(TRIP_STYLES[0]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedRoute = route.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedRoute || trimmedComment.length < 10) {
      setErrorMessage(
        'Please enter your name, the route you traveled, and a brief review (at least 10 characters).'
      );
      return;
    }

    setErrorMessage('');

    onSubmitReview({
      id: `visitor-${Date.now()}`,
      tag: 'Traveler Review',
      quote: `“${trimmedComment.replace(/^[“"]|[”"]$/g, '')}”`,
      author: `${trimmedName} — ${tripStyle}`,
      route: trimmedRoute,
      rating,
      isUserSubmitted: true,
    });

    setName('');
    setRoute('');
    setTripStyle(TRIP_STYLES[0]);
    setRating(5);
    setComment('');
  };

  return (
    <form
      className="feedback-form"
      onSubmit={handleSubmit}
      aria-label="Share your travel feedback"
      noValidate
    >
      <div className="feedback-form__header">
        <div>
          <h3 className="feedback-form__title">Share Your Travel Feedback</h3>
          <p className="feedback-form__subtitle">
            Tell future travelers how your route, pacing, and stays felt.
          </p>
        </div>

        <button
          type="button"
          className="feedback-form__close"
          onClick={onCancel}
          aria-label="Close feedback form"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="feedback-form__grid">
        <div className="feedback-form__field">
          <label htmlFor="feedback-name" className="feedback-form__label">
            Your Name
          </label>
          <input
            id="feedback-name"
            type="text"
            className="feedback-form__input"
            placeholder="e.g. Ananya Sharma"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errorMessage) setErrorMessage('');
            }}
          />
        </div>

        <div className="feedback-form__field">
          <label htmlFor="feedback-route" className="feedback-form__label">
            Destination / Route
          </label>
          <input
            id="feedback-route"
            type="text"
            list="feedback-route-suggestions"
            className="feedback-form__input"
            placeholder="e.g. Jaipur & Udaipur Trail"
            value={route}
            onChange={(event) => {
              setRoute(event.target.value);
              if (errorMessage) setErrorMessage('');
            }}
          />
          <datalist id="feedback-route-suggestions">
            {ROUTE_SUGGESTIONS.map((place) => (
              <option key={place} value={place} />
            ))}
          </datalist>
        </div>

        <div className="feedback-form__field">
          <label htmlFor="feedback-style" className="feedback-form__label">
            Trip Type
          </label>
          <select
            id="feedback-style"
            className="feedback-form__input feedback-form__select"
            value={tripStyle}
            onChange={(event) => setTripStyle(event.target.value)}
          >
            {TRIP_STYLES.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        <div className="feedback-form__field">
          <span className="feedback-form__label">Overall Experience</span>
          <div className="feedback-form__stars" role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((value) => {
              const isFilled = value <= rating;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={rating === value}
                  aria-label={`Rate ${value} out of 5 stars`}
                  className={`feedback-form__star-btn ${
                    isFilled ? 'feedback-form__star-btn--active' : ''
                  }`}
                  onClick={() => setRating(value)}
                >
                  <Star
                    size={18}
                    fill={isFilled ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <span className="feedback-form__rating-text">{rating} / 5</span>
          </div>
        </div>
      </div>

      <div className="feedback-form__field feedback-form__field--full">
        <label htmlFor="feedback-comment" className="feedback-form__label">
          Your Review
        </label>
        <textarea
          id="feedback-comment"
          rows={3}
          className="feedback-form__input feedback-form__textarea"
          placeholder="Share what worked well about the route, stays, or planning..."
          value={comment}
          onChange={(event) => {
            setComment(event.target.value);
            if (errorMessage) setErrorMessage('');
          }}
        />
      </div>

      {errorMessage && (
        <p className="feedback-form__error" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="feedback-form__actions">
        <span className="feedback-form__note">
          Thank you for sharing your experience with YatraNext.
        </span>

        <div className="feedback-form__btn-group">
          <button
            type="button"
            className="feedback-form__cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn--primary feedback-form__submit">
            <Send size={15} aria-hidden="true" />
            <span>Submit Review</span>
          </button>
        </div>
      </div>
    </form>
  );
}

export default FeedbackForm;
