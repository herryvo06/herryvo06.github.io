import { site } from "../../content/site";
import ArtSlot from "../ui/ArtSlot";

/** The faded "more catches coming soon" card (DESIGN.md 8.6). Not interactive. */
export default function GhostCard() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center rounded-(--radius-card) border border-dashed border-ink-faint p-8 text-center opacity-60">
      <ArtSlot name="fish-silhouette-ghost" compact className="mb-4" />
      <p className="font-display text-2xl font-bold">{site.ghostCard.title}</p>
      <p className="mt-2 text-ink-muted italic">{site.ghostCard.subtitle}</p>
    </div>
  );
}
