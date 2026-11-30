/** Tiny monochrome fish glyph for list rows (Catch Log, Tackle Box). Decorative. */
export default function FishIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      className={className}
      fill="currentColor"
    >
      <path d="M2 12c3-4.6 7.2-6.8 12-6 2.2.4 4 1.5 5.4 3L22 6.5v11L19.4 15c-1.4 1.5-3.2 2.6-5.4 3-4.8.8-9-1.4-12-6Zm13-1.3a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
    </svg>
  );
}
