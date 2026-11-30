import { useState } from "react";
import { site, ui } from "../../content/site";
import { loadActivity } from "../../data/github";
import type { ActivityState } from "../../data/activityState";
import { pickCatches } from "../../lib/catches";
import { formatDate } from "../../lib/streaks";
import FishIcon from "../ui/FishIcon";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

function Float({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("https://");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(href === site.links.resume ? { download: true } : {})}
      className="group flex flex-col items-center"
    >
      {/* A fishing float: antenna, orange crown, pale body. */}
      <span aria-hidden="true" className="h-5 w-1 rounded-full bg-ink" />
      <span className="flex min-w-36 flex-col overflow-hidden rounded-[999px] border border-card-border text-center font-semibold transition-transform group-hover:-translate-y-1">
        <span aria-hidden="true" className="h-5 bg-kf-orange" />
        <span className="bg-ink px-6 py-3 text-sky-top">{label}</span>
      </span>
    </a>
  );
}

/** Contact · "Reel it in" (DESIGN.md 8.7): four floats and the Tackle Box. */
export default function Contact({ state: given }: { state?: ActivityState }) {
  const [loaded] = useState(() => loadActivity());
  const catches = pickCatches(given ?? loaded);
  const tb = site.contact.tackleBox;
  return (
    <Section id="contact">
      <Reveal>
        <h3 className="text-3xl">{site.contact.heading}</h3>
        <p className="mt-3 max-w-prose text-ink-muted">{site.contact.line}</p>
        <ul className="m-0 mt-8 flex list-none flex-wrap gap-6 p-0">
          <li>
            <Float href={site.links.email} label={ui.footer.email} />
          </li>
          <li>
            <Float href={site.links.linkedin} label={ui.footer.linkedin} />
          </li>
          <li>
            <Float href={site.links.github} label={ui.footer.github} />
          </li>
          <li>
            <Float href={site.links.resume} label={ui.footer.resume} />
          </li>
        </ul>
      </Reveal>

      <Reveal index={1} className="mt-16">
        <div className="glass p-8 lg:p-10">
          <h3 className="text-2xl">{tb.heading}</h3>
          <p className="mt-3 max-w-prose text-ink-muted">{tb.text}</p>
          <a
            href={site.links.tackleBoxNew}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-full bg-kf-orange px-6 py-3 font-semibold text-sky-top hover:brightness-110"
          >
            {tb.button}
          </a>
          <h4 className="depth-tag mt-10">{ui.tackle.catchesHeading}</h4>
          {catches.length === 0 ? (
            <p className="mt-3 text-ink-muted">{tb.empty}</p>
          ) : (
            <>
              <ul className="m-0 mt-3 list-none divide-y divide-card-border p-0">
                {catches.map((c) => (
                  <li key={c.url} className="flex items-center gap-3 py-3">
                    <FishIcon className="shrink-0 text-kf-blue" />
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 text-ink underline-offset-4 hover:text-kf-blue hover:underline"
                    >
                      {c.title}
                    </a>
                    <time
                      dateTime={c.answeredAt}
                      className="tabular font-mono text-[14px] text-ink-muted"
                    >
                      {formatDate(c.answeredAt.slice(0, 10))}
                    </time>
                  </li>
                ))}
              </ul>
              <a
                href={site.links.tackleBoxAll}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-kf-blue underline-offset-4 hover:underline"
              >
                {ui.tackle.seeAll}
              </a>
            </>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
