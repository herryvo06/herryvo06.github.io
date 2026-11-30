import { useEffect, useState } from "react";
import { heroUi, site } from "../../content/site";
import { LakeBed } from "../art/LakeBed";
import CaseStudyDialog from "../projects/CaseStudyDialog";
import FishCard from "../projects/FishCard";
import GhostCard from "../projects/GhostCard";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

const PREFIX = "#project-";

/** `#project-sea` → `sea`, only for projects that exist. */
function idFromHash(hash: string): string | null {
  if (!hash.startsWith(PREFIX)) return null;
  const id = hash.slice(PREFIX.length);
  return site.projects.some((p) => p.id === id) ? id : null;
}

/** Projects · 18m · Gold (DESIGN.md 8.6): fish cards, a ghost card and deep-linked case studies. */
export default function Projects() {
  const [openId, setOpenId] = useState<string | null>(() => idFromHash(window.location.hash));

  useEffect(() => {
    const onHash = () => setOpenId(idFromHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const open = (id: string) => {
    window.history.replaceState(null, "", `#project-${id}`);
    setOpenId(id);
  };
  const close = () => {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setOpenId(null);
  };

  const project = site.projects.find((p) => p.id === openId);
  return (
    <Section id="projects">
      <ul className="m-0 grid list-none gap-6 p-0 lg:grid-cols-3">
        {site.projects.map((p, i) => (
          <li key={p.id} className="flex">
            <Reveal index={i} className="h-full w-full">
              <FishCard project={p} onOpen={open} />
            </Reveal>
          </li>
        ))}
        <li className="flex">
          <Reveal index={site.projects.length} className="h-full w-full">
            <GhostCard />
          </Reveal>
        </li>
      </ul>
      <LakeBed label={heroUi.formula} className="mt-12 block w-full" />
      {project && <CaseStudyDialog project={project} onClose={close} />}
    </Section>
  );
}
