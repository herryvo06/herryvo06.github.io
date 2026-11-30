import { ui, type Site } from "../../content/site";
import { FishSilhouette } from "../art/FishSilhouette";

type Project = Site["projects"][number];

/** A project shaped like a fish tag (DESIGN.md 8.6): gold rim when Depth is Gold. */
export default function FishCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (id: string) => void;
}) {
  const gold = project.depth === "gold";
  const p = ui.projects;
  const fields: [string, string][] = [
    [p.species, project.species],
    [p.spot, project.spot],
    [p.bait, project.bait.join(", ")],
  ];
  return (
    <article
      aria-labelledby={`card-${project.id}`}
      className={`glass relative flex h-full flex-col p-7 lg:p-8 ${
        gold ? "border-metal-gold/60 shadow-[0_0_32px_-12px_var(--gold-glow)]" : ""
      }`}
    >
      <FishSilhouette
        variant={gold ? "gold" : "silver"}
        width={60}
        className="absolute top-6 right-6"
      />
      <h3 id={`card-${project.id}`} className="pr-16 text-2xl">
        {project.name}
      </h3>
      <dl className="mt-5 space-y-3 text-[16px]">
        {fields.map(([k, v]) => (
          <div key={k}>
            <dt className="depth-tag">{k}</dt>
            <dd className="m-0 text-ink">{v}</dd>
          </div>
        ))}
        <div>
          <dt className="depth-tag">{p.weight}</dt>
          <dd className="m-0 font-display text-2xl font-bold text-metal-gold">{project.weight}</dd>
        </div>
        <div>
          <dt className="depth-tag">{p.depth}</dt>
          <dd className="m-0 text-ink">
            <span aria-hidden="true">{p.depthEmoji[project.depth]} </span>
            {p.depthNames[project.depth]}: {p.depthMeaning[project.depth]}
          </dd>
        </div>
      </dl>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
        <button
          type="button"
          data-case-trigger={project.id}
          onClick={() => onOpen(project.id)}
          className="rounded-full bg-kf-orange px-5 py-2.5 font-semibold text-sky-top hover:brightness-110"
        >
          {p.readCaseStudy}
        </button>
        {project.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            {...(l.href.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
            className="rounded-full border border-kf-blue/60 px-5 py-2.5 text-kf-blue hover:bg-kf-blue/10"
          >
            {l.label}
          </a>
        ))}
      </div>
    </article>
  );
}
