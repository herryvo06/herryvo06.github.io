import { site, ui } from "../../content/site";
import { Kingfisher } from "../art/Kingfisher";

/** Site footer (DESIGN.md 8.7): links, source, copyright and a small kingfisher mark. */
export default function Footer() {
  const links = [
    { label: ui.footer.email, href: site.links.email },
    { label: ui.footer.linkedin, href: site.links.linkedin },
    { label: ui.footer.github, href: site.links.github },
    { label: ui.footer.resume, href: site.links.resume },
    { label: ui.footer.source, href: site.links.source },
  ];
  return (
    <footer
      aria-label={ui.footer.label}
      className="border-t border-card-border px-(--pad-x-mobile) py-10 pb-24 lg:px-(--pad-x) lg:pr-(--nav-gutter) lg:pb-10"
    >
      <div className="mx-auto flex max-w-(--container-content) flex-wrap items-center justify-between gap-6">
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[15px]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.href.startsWith("https://") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="text-ink-muted underline-offset-4 hover:text-kf-blue hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3 text-[15px] text-ink-muted">
          <span>{ui.footer.copyright}</span>
          <span aria-hidden="true" className="block w-9">
            <Kingfisher pose="perched" detail="simple" framing="tight" />
          </span>
        </div>
      </div>
    </footer>
  );
}
