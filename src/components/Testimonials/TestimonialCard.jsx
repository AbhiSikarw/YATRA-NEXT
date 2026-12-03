import { MapPin, Quote, Star, Trash2 } from 'lucide-react';

function TestimonialCard({ item, onDelete }) {
  return (
    <article
      className={`testimonial-card ${
        item.isUserSubmitted ? 'testimonial-card--submitted' : ''
      }`}
    >
      <div className="testimonial-card__header">
        <Quote size={20} className="testimonial-card__quote-icon" aria-hidden="true" />
        <div className="testimonial-card__header-right">
          <span className="testimonial-card__tag">{item.tag}</span>
          {onDelete && (
            <button
              type="button"
              className="testimonial-card__delete-btn"
              onClick={onDelete}
              aria-label="Remove your submitted review"
              title="Remove review"
            >
              <Trash2 size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {typeof item.rating === 'number' && (
        <div
          className="testimonial-card__stars"
          aria-label={`Rated ${item.rating} out of 5 stars`}
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <Star
              key={value}
              size={14}
              className={
                value <= item.rating
                  ? 'testimonial-card__star testimonial-card__star--filled'
                  : 'testimonial-card__star'
              }
              fill={value <= item.rating ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      <blockquote className="testimonial-card__quote">{item.quote}</blockquote>

      <footer className="testimonial-card__footer">
        <p className="testimonial-card__author">{item.author}</p>
        <p className="testimonial-card__route">
          <MapPin size={13} className="testimonial-card__route-icon" aria-hidden="true" />
          <span>{item.route}</span>
        </p>
      </footer>
    </article>
  );
}

export default TestimonialCard;
