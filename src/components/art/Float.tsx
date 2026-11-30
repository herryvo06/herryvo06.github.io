import { useId } from "react";

/** A fishing float in kingfisher colours (DESIGN.md 8.2, 8.7): blue antenna, orange cap, white body. */
export function Float({ className, size = 22 }: { className?: string; size?: number }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 16 32"
      width={(size * 16) / 32}
      height={size}
      className={className}
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`fl-${uid}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#D2560B" />
          <stop offset="0.45" stopColor="#FF9A4A" />
          <stop offset="1" stopColor="#E0640F" />
        </linearGradient>
        <linearGradient id={`fl-${uid}-body`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B9C6D2" />
          <stop offset="0.45" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C7D1DB" />
        </linearGradient>
      </defs>
      <line x1="8" y1="1" x2="8" y2="9" stroke="#18B4F0" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M2.6 16 C2.6 12 5 9 8 9 C11 9 13.4 12 13.4 16 Z" fill={`url(#fl-${uid}-cap)`} />
      <path
        d="M2.6 16 L13.4 16 C13.4 21 11 26 8 29 C5 26 2.6 21 2.6 16 Z"
        fill={`url(#fl-${uid}-body)`}
      />
      <rect x="2.6" y="15.2" width="10.8" height="1.6" fill="#0A6FB8" />
      <ellipse cx="6.2" cy="12.6" rx="1.1" ry="1.8" fill="#FFFFFF" opacity="0.45" />
      <line
        x1="8"
        y1="29"
        x2="8"
        y2="31.4"
        stroke="#C7D1DB"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
