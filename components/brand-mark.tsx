export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="13" fill="currentColor" />
      <path
        d="M10 23c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0M10 17c3.2-5.3 6.3 5.3 10 0s6.8-5.3 10 0"
        stroke="#F7F5EF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="30" r="1.5" fill="#E9A978" />
    </svg>
  );
}
