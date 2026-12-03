import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import PackageCard from './PackageCard';
import PackageCustomizerModal from './PackageCustomizerModal';
import './FeaturedPackages.css';

function FeaturedPackages({
  eyebrow,
  heading,
  headingAccent,
  subheading,
  packages,
  onRequestPackage,
}) {
  const { elementRef, isVisible } = useScrollReveal();
  const [customizingPackage, setCustomizingPackage] = useState(null);

  return (
    <section
      id="packages"
      className="packages"
      aria-labelledby="featured-packages-heading"
    >
      <div
        ref={elementRef}
        className={`container reveal ${isVisible ? 'reveal--visible' : ''}`}
      >
        <div className="packages__top">
          <div className="packages__header">
            {eyebrow && (
              <p className="packages__eyebrow">
                <span className="packages__eyebrow-line" aria-hidden="true" />
                <span>{eyebrow}</span>
              </p>
            )}
            <h2 id="featured-packages-heading" className="packages__heading">
              {heading}{' '}
              {headingAccent && (
                <em className="heading-italic heading-italic--accent">{headingAccent}</em>
              )}
            </h2>
            <p className="packages__subheading">{subheading}</p>
          </div>
        </div>

        <div className="packages__grid">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onCustomizePackage={setCustomizingPackage}
            />
          ))}
        </div>
      </div>

      <PackageCustomizerModal
        pkg={customizingPackage}
        onClose={() => setCustomizingPackage(null)}
        onApplyToSearch={onRequestPackage}
      />
    </section>
  );
}

export default FeaturedPackages;
