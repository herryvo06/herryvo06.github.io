import { site } from "../../content/site";
import { FishSilhouette } from "../art/FishSilhouette";

/** The faded "more catches coming soon" card (DESIGN.md 8.6). Not interactive. */
export default function GhostCard() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center rounded-(--radius-card) border border-dashed border-ink-faint p-8 text-center opacity-60">
      <FishSilhouette variant="ghost" width={88} className="mb-4" />
      <p className="font-display text-2xl font-bold">{site.ghostCard.title}</p>
      <p className="mt-2 text-ink-muted italic">{site.ghostCard.subtitle}</p>
    </div>
  );
}
