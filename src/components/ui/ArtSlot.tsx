/**
 * Marked placeholder for art owned by another track (CLAUDE.md "Art gate").
 * Renders a dashed labelled box in dev and nothing in production.
 */
export default function ArtSlot({
  name,
  className = "",
  compact = false,
}: {
  name: string;
  className?: string;
  /** Small inline chip instead of a block box (for floats and icons). */
  compact?: boolean;
}) {
  if (!import.meta.env.DEV) return null;
  return (
    <div
      data-art-slot={name}
      aria-hidden="true"
      className={`flex items-center justify-center border border-dashed border-ink-faint font-mono text-[11px] text-ink-faint ${
        compact
          ? "inline-flex rounded px-1.5 py-0.5"
          : "min-h-16 rounded-(--radius-card) p-3 text-[13px]"
      } ${className}`}
    >
      {compact ? name : `art slot: ${name}`}
    </div>
  );
}
