interface BotanicalMarkProps {
  className?: string;
}

/** Delicate inline floral sprig used sparingly as an editorial divider. */
export function BotanicalDivider({ className = '' }: BotanicalMarkProps) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-[#DCE2D8]" />
      <svg
        width="36"
        height="24"
        viewBox="0 0 36 24"
        fill="none"
        className="text-[#C93B62]"
      >
        <path
          d="M2 12C9 12 12 12 18 12C24 12 27 12 34 12"
          stroke="#5C7056"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M11 12C9.5 8.5 6.5 7 4.5 7.5C5 10 7.5 11.8 11 12Z"
          fill="#5C7056"
          fillOpacity="0.22"
          stroke="#5C7056"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M25 12C26.5 8.5 29.5 7 31.5 7.5C31 10 28.5 11.8 25 12Z"
          fill="#5C7056"
          fillOpacity="0.22"
          stroke="#5C7056"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="8" r="2.6" fill="currentColor" fillOpacity="0.85" />
        <circle cx="14.6" cy="11.2" r="2.5" fill="currentColor" fillOpacity="0.65" />
        <circle cx="21.4" cy="11.2" r="2.5" fill="currentColor" fillOpacity="0.65" />
        <circle cx="16.2" cy="15" r="2.4" fill="currentColor" fillOpacity="0.72" />
        <circle cx="19.8" cy="15" r="2.4" fill="currentColor" fillOpacity="0.72" />
        <circle cx="18" cy="12" r="1.7" fill="#E4B13A" />
      </svg>
      <span className="h-px w-12 bg-[#DCE2D8]" />
    </div>
  );
}

/** Small minimalist blossom SVG for tasteful floral section accents. */
export function CornerBlossom({ className = '' }: BotanicalMarkProps) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M22 22C22 14 27 8 33 7C33 14 29 20 22 22Z"
        fill="#5C7056"
        fillOpacity="0.2"
        stroke="#5C7056"
        strokeWidth="1.1"
      />
      <path
        d="M22 22C15 20 9 14 8 8C14 8 20 13 22 22Z"
        fill="#5C7056"
        fillOpacity="0.2"
        stroke="#5C7056"
        strokeWidth="1.1"
      />
      <circle cx="22" cy="19" r="5" fill="#C93B62" fillOpacity="0.82" />
      <circle cx="17.5" cy="23.5" r="4.8" fill="#E48A63" fillOpacity="0.8" />
      <circle cx="26.5" cy="23.5" r="4.8" fill="#C93B62" fillOpacity="0.7" />
      <circle cx="22" cy="27.5" r="4.5" fill="#E48A63" fillOpacity="0.72" />
      <circle cx="22" cy="23" r="2.8" fill="#F2C85B" />
    </svg>
  );
}
