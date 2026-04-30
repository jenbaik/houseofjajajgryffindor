export default function BroomSVG({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Broom handle */}
      <rect
        x="5"
        y="18"
        width="55"
        height="4"
        rx="2"
        fill="#c8a96e"
        transform="rotate(-8 5 18)"
      />
      {/* Broom bristles */}
      <path
        d="M52 14 C58 10 68 8 72 12 C74 14 72 18 68 20 C64 22 56 24 52 22 Z"
        fill="#d4a853"
      />
      <path
        d="M52 18 C58 16 68 15 72 18 C74 20 72 24 68 26 C64 28 56 28 52 26 Z"
        fill="#c8974a"
      />
      {/* Bristle lines */}
      <line x1="58" y1="10" x2="56" y2="26" stroke="#b88040" strokeWidth="1" opacity="0.6" />
      <line x1="63" y1="9" x2="61" y2="26" stroke="#b88040" strokeWidth="1" opacity="0.6" />
      <line x1="68" y1="10" x2="66" y2="26" stroke="#b88040" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}
