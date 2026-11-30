/**
 * Marked placeholder for art owned by another track (CLAUDE.md "Art gate").
 * Renders a dashed labelled box in dev and nothing in production.
 */
export default function ArtSlot({ name, className = "" }: { name: string; className?: string }) {
  if (!import.meta.env.DEV) return null;
  return (
    <div
      data-art-slot={name}
      aria-hidden="true"
      className={`flex min-h-16 items-center justify-center rounded-(--radius-card) border border-dashed border-ink-faint p-3 font-mono text-[13px] text-ink-faint ${className}`}
    >
      art slot: {name}
    </div>
  );
}
