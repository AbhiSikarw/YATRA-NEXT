import { useEffect, useState } from 'react';
import { CheckCircle2, Info, MessageSquarePlus } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import {
  STORAGE_KEYS,
  readFromIndexedDb,
  readStoredValue,
  writeStoredValue,
} from '../../utils/storage';
import TestimonialCard from './TestimonialCard';
import FeedbackForm from './FeedbackForm';
import './Testimonials.css';

function Testimonials({
  eyebrow,
  heading,
  headingAccent,
  subheading,
  sampleNotice,
  testimonials,
}) {
  const [userReviews, setUserReviews] = useState(() =>
    readStoredValue(STORAGE_KEYS.REVIEWS, [], Array.isArray)
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const { elementRef, isVisible } = useScrollReveal();

  useEffect(() => {
    let active = true;
    async function hydrateReviews() {
      if (userReviews.length === 0) {
        const backedUp = await readFromIndexedDb(STORAGE_KEYS.REVIEWS);
        if (active && Array.isArray(backedUp) && backedUp.length > 0) {
          setUserReviews(backedUp);
        }
      }
    }
    void hydrateReviews();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.REVIEWS, userReviews);
  }, [userReviews]);

  const handleAddReview = (newReview) => {
    setUserReviews((prev) => [newReview, ...prev]);
    setIsFormOpen(false);
    setSubmittedNotice(true);
  };

  const handleDeleteReview = (reviewId) => {
    setUserReviews((prev) => prev.filter((item) => item.id !== reviewId));
  };

  const reviewList = [...userReviews, ...testimonials];

  return (
    <section
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div
        ref={elementRef}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="testimonials__top">
          <div className="testimonials__header">
            {eyebrow && (
              <p className="testimonials__eyebrow">
                <span className="testimonials__eyebrow-line" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            )}
            <h2 id="testimonials-heading" className="testimonials__heading">
              {heading}{' '}
              {headingAccent && (
                <em className="heading-italic heading-italic--accent">{headingAccent}</em>
              )}
            </h2>
            <p className="testimonials__subheading">{subheading}</p>
          </div>

          <div className="testimonials__top-right">
            {sampleNotice && (
              <div className="testimonials__notice" role="note">
                <Info size={16} className="testimonials__notice-icon" aria-hidden="true" />
                <span>{sampleNotice}</span>
              </div>
            )}

            <button
              type="button"
              className="btn btn--primary testimonials__write-btn"
              onClick={() => {
                setIsFormOpen((prev) => !prev);
                setSubmittedNotice(false);
              }}
              aria-expanded={isFormOpen}
            >
              <MessageSquarePlus size={16} aria-hidden="true" />
              <span>{isFormOpen ? 'Hide Feedback Form' : 'Write a Review'}</span>
            </button>
          </div>
        </div>

        {submittedNotice && (
          <div
            key={userReviews[0]?.id || 'review-confirmed'}
            className="testimonials__success"
            role="status"
            aria-live="polite"
          >
            <div className="testimonials__success-badge" aria-hidden="true">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <p className="testimonials__success-title">Review Published</p>
              <p className="testimonials__success-desc">
                Thank you for sharing your feedback! Your review is now highlighted below.
              </p>
            </div>
          </div>
        )}

        {isFormOpen && (
          <FeedbackForm
            onSubmitReview={handleAddReview}
            onCancel={() => setIsFormOpen(false)}
          />
        )}

        <div className="testimonials__grid">
          {reviewList.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
              onDelete={item.isUserSubmitted ? () => handleDeleteReview(item.id) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
