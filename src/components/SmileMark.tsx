export function SmileMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="30" fill="currentColor" />
      <circle cx="32" cy="32" r="24" fill="#f3ebdd" />
      <path
        d="M20 28c4-8 20-8 24 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <ellipse cx="25" cy="36" rx="3.1" ry="5.2" fill="currentColor" />
      <ellipse cx="39" cy="36" rx="3.1" ry="5.2" fill="currentColor" />
    </svg>
  );
}
