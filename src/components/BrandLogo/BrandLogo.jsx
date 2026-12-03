import './BrandLogo.css';

function BrandLogo({ name = 'Yatra Next', tagline, variant = 'light-bg' }) {
  const isDarkBg = variant === 'dark-bg';
  const sealStroke = isDarkBg ? '#C58B55' : '#173F35';

  const normalizedName = name.replace(/([a-z])([A-Z])/g, '$1 $2').trim();
  const words = normalizedName.split(/\s+/);
  const firstWord = words[0] || 'Yatra';
  const remainingWords = words.slice(1).join(' ');

  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <svg
        className="brand-logo__mark"
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Solid heritage pine travel medallion */}
        <circle
          cx="26"
          cy="26"
          r="24"
          fill="#173F35"
          stroke={sealStroke}
          strokeWidth="1.5"
        />
        <circle
          cx="26"
          cy="26"
          r="20.4"
          stroke="#C58B55"
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />

        {/* Top 4-point compass North star */}
        <path
          className="brand-logo__compass-star"
          d="M26 7.5L27.4 11.1L31 12.5L27.4 13.9L26 17.5L24.6 13.9L21 12.5L24.6 11.1L26 7.5Z"
          fill="#C58B55"
        />

        {/* Side cardinal dots */}
        <circle cx="9.2" cy="26" r="1.1" fill="#C58B55" fillOpacity="0.85" />
        <circle cx="42.8" cy="26" r="1.1" fill="#C58B55" fillOpacity="0.85" />

        {/* Sculpted 'Y' (Yatra) in warm linen */}
        <path
          d="M14.2 19.8L19.4 27.6L24.6 19.8M19.4 27.6V35.2"
          stroke="#F5F1E8"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sculpted 'N' + forward compass tip (Next) in terracotta */}
        <path
          d="M27.8 35.2V19.8L36.2 35.2V19.8"
          stroke="#C58B55"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="brand-logo__arrow-tip"
          d="M33.9 22.1L36.2 18.8L38.5 22.1"
          stroke="#C58B55"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sweeping horizon journey curve */}
        <path
          d="M14.5 39.2C21.2 36.8 30.8 36.8 37.5 39.2"
          stroke="#F5F1E8"
          strokeWidth="1.25"
          strokeOpacity="0.72"
          strokeLinecap="round"
        />
      </svg>

      <span className="brand-logo__text">
        <span className="brand-logo__wordmark">
          <span className="brand-logo__word-yatra">{firstWord}</span>
          {remainingWords && (
            <span className="brand-logo__word-next">{remainingWords}</span>
          )}
        </span>
        {tagline && (
          <span className="brand-logo__tagline">
            <span className="brand-logo__tagline-rule" aria-hidden="true" />
            <span>{tagline}</span>
          </span>
        )}
      </span>
    </span>
  );
}

export default BrandLogo;
