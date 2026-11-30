/**
 * Original monochrome glyphs for tools Simple Icons does not cover (DESIGN.md 8.4, D17).
 * 24 x 24 viewBox, one path each, filled with currentColor so they tint like the rest.
 * Each one evokes what the tool does (a bucket, a brick wall, a DAG) and deliberately does
 * not reproduce the vendor's trademarked mark.
 */

// Stacked database discs, shared by SQL (curved slices, 0.8 px gaps).
const slice = (y0: number, y1: number) =>
  `M4.5 ${y0}c1.6 1.2 4.1 1.9 7.5 1.9s5.9-.7 7.5-1.9V${y1}c-1.6 1.2-4.1 1.9-7.5 1.9s-5.9-.7-7.5-1.9Z`;

const GLYPHS: Record<string, string> = {
  // A cylinder cut into slices: a relational database.
  sql: `M4.5 5.4c1.6-1.2 4.1-1.9 7.5-1.9s5.9.7 7.5 1.9c-1.6 1.2-4.1 1.9-7.5 1.9S6.1 6.6 4.5 5.4Z${slice(6.2, 9.8)}${slice(10.6, 14.2)}${slice(15, 18.6)}`,
  // A hollow delta (triangle): a change between table versions.
  deltalake: "M12 3 22.5 21h-21Zm0 5.6L6.4 18.2h11.2Z",
  // An iceberg: a small tip above the waterline, the large mass below.
  apacheiceberg:
    "M7.6 9.2 10.4 4.4l1.8 2.2L14.2 3l3 6.2ZM3 11.1h18v1.6H3Zm2.4 3.2h13.2l-3.2 4.4-2.4 2.8h-3.6l-1.8-2.8Z",
  // A brick wall: building models course by course.
  dbt: "M3 5h8.2v5.2H3Zm9.8 0H21v5.2h-8.2ZM3 11.8h4.1V17H3Zm5.7 0h6.6V17H8.7Zm8.2 0H21V17h-4.1ZM3 18.6h8.2V21H3Zm9.8 0H21V21h-8.2Z",
  // Two nodes joined by a bar: a connector between source and destination.
  fivetran:
    "M5.5 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm13 0a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM9.5 11.1h5v1.8h-5Z",
  // A small DAG: one task fanning out to two downstream tasks.
  dagster:
    "M3 9h6v6H3ZM15 3h6v6h-6Zm0 12h6v6h-6ZM9 10.2h2.2V5.2H15v1.6h-2.2v5H9ZM9 12.2h3.8v5H15v1.6h-3.8v-5H9Z",
  // Three rising bars with rounded tops: a dashboard.
  powerbi:
    "M3.5 14a1.2 1.2 0 0 1 1.2-1.2h2.6A1.2 1.2 0 0 1 8.5 14v6.5h-5Zm6-5.5a1.2 1.2 0 0 1 1.2-1.2h2.6a1.2 1.2 0 0 1 1.2 1.2v12h-5Zm6-5A1.2 1.2 0 0 1 16.7 2.3h2.6a1.2 1.2 0 0 1 1.2 1.2v17h-5Z",
  // A sheet: header row and a two-by-two grid of cells.
  excel: "M3 3h18v4.8H3Zm0 6.2h8.4v5.4H3Zm9.6 0H21v5.4h-8.4ZM3 16h8.4v5H3Zm9.6 0H21v5h-8.4Z",
  // A bubble chart: circles sized by value.
  tableau:
    "M7 11a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm9.5-8a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm.5 12.5a2.7 2.7 0 1 1 0 5.4 2.7 2.7 0 0 1 0-5.4Z",
  // A magnifying lens with bars inside: looking into a report.
  lookerstudio:
    "M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-3 7h1.6v2.4H7Zm2.5-2.5h1.6v4.9H9.5ZM12 8h1.6v6.4H12ZM14.5 15.9l1.4-1.4 4.2 4.2-1.4 1.4Z",
  // A storage bucket: open ellipse on top, tapered body.
  aws: "M12 2.5c4.4 0 8 1.2 8 2.9s-3.6 2.9-8 2.9-8-1.3-8-2.9 3.6-2.9 8-2.9Zm-8 7c1.8 1.3 4.6 2 8 2s6.2-.7 8-2L18.6 19c-.3 1.4-3 2.5-6.6 2.5s-6.3-1.1-6.6-2.5Z",
};

/** Renders the custom glyph for `slug`, or nothing when there is none. */
export function ToolGlyph({ slug, className = "" }: { slug: string; className?: string }) {
  const d = GLYPHS[slug];
  if (!d) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      fillRule="evenodd"
      data-glyph={slug}
    >
      <path d={d} />
    </svg>
  );
}
