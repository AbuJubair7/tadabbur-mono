export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none absolute h-9 w-9 text-[#9e7738] ${className}`}
      fill="none"
    >
      <path
        d="M2 2 H34 C22 2 16 8 16 16 C8 16 2 22 2 34 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(180, 137, 62, 0.12)"
      />
      <path d="M6 6 H22 M6 6 V22" stroke="currentColor" strokeWidth="1" />
      <circle cx="11" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}