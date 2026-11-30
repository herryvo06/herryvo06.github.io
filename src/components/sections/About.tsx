import { site, ui } from "../../content/site";
import FishIcon from "../ui/FishIcon";
import ArtSlot from "../ui/ArtSlot";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

/** About · 02m (DESIGN.md 8.2): the angler on the left, the Catch Log on the right (5/7 split). */
export default function About() {
  const { bio, keywords, catchLog } = site.about;
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h3 className="text-2xl">{ui.about.anglerHeading}</h3>
          <div className="relative mt-6 grid h-56 w-56 place-items-center">
            {/* Ripple rings around the portrait (CSS only; static under reduced motion). */}
            <span aria-hidden="true" className="ripple-ring" />
            <span aria-hidden="true" className="ripple-ring ripple-ring-late" />
            <img
              src="/img/portrait-400.webp"
              srcSet="/img/portrait-400.webp 400w, /img/portrait-800.webp 800w"
              sizes="224px"
              width={400}
              height={400}
              alt={ui.about.portraitAlt}
              loading="lazy"
              className="relative h-48 w-48 rounded-full border-2 border-kf-blue object-cover"
            />
          </div>
          <p className="mt-6 max-w-prose text-ink">{bio.join(" ")}</p>
          <ul
            aria-label={ui.about.keywordsLabel}
            className="mt-6 flex list-none flex-wrap gap-3 p-0"
          >
            {keywords.map((k, i) => (
              <li
                key={k}
                className="float-bob flex items-center gap-2 font-mono text-[14px] text-ink"
                style={{ animationDelay: `${i * 0.35}s` }}
              >
                <ArtSlot name="float" compact />
                <span aria-hidden="true" className="h-3 w-1.5 rounded-full bg-kf-orange" />
                {k}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1} className="lg:col-span-7">
          <h3 className="text-2xl">{ui.about.catchLogHeading}</h3>
          <ul className="glass mt-6 list-none divide-y divide-card-border p-2">
            {catchLog.map((row) => (
              <li key={`${row.title}-${row.detail}`} className="flex items-start gap-4 px-4 py-3.5">
                <FishIcon className="mt-1 shrink-0 text-kf-blue" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{row.title}</p>
                  <p className="text-[16px] text-ink-muted">{row.detail}</p>
                </div>
                {row.year && (
                  <span className="tabular font-mono text-[14px] text-ink-muted">{row.year}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
