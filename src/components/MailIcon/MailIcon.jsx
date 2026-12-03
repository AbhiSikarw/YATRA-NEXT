function MailIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4 5C2.9 5 2 5.9 2 7V17C2 18.1 2.9 19 4 19H20C21.1 19 22 18.1 22 17V7C22 5.9 21.1 5 20 5H4ZM4.6 7L12 12.1L19.4 7H4.6ZM4 17V8.9L11.4 14C11.76 14.25 12.24 14.25 12.6 14L20 8.9V17H4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default MailIcon;
