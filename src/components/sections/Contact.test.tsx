import { render, screen, within } from "@testing-library/react";
import sample from "../../data/github.json";
import { parseGithubData } from "../../data/schema";
import type { ActivityState } from "../../data/activityState";
import { site, ui } from "../../content/site";
import { pickCatches } from "../../lib/catches";
import Contact from "./Contact";

const base = parseGithubData(sample);
const withCatches = (n: number): ActivityState => ({
  status: "ok",
  data: {
    ...base,
    tackleBox: {
      open: 0,
      catches: Array.from({ length: n }, (_, i) => ({
        title: `Question ${i + 1}`,
        url: `https://example.com/issues/${i + 1}`,
        answeredAt: `2026-0${(i % 9) + 1}-15T10:00:00Z`,
      })),
    },
  },
});

describe("Contact", () => {
  it("links the four floats to the canonical URLs", () => {
    render(<Contact state={{ status: "refreshing" }} />);
    const href = (name: string) => screen.getByRole("link", { name }).getAttribute("href");
    expect(href(ui.footer.email)).toBe(site.links.email);
    expect(site.links.email.startsWith("mailto:")).toBe(true);
    expect(href(ui.footer.linkedin)).toBe(site.links.linkedin);
    expect(href(ui.footer.github)).toBe(site.links.github);
    expect(href(ui.footer.resume)).toBe(site.links.resume);
  });

  it("sends the bait button to the issue template", () => {
    render(<Contact state={{ status: "refreshing" }} />);
    expect(screen.getByRole("link", { name: site.contact.tackleBox.button })).toHaveAttribute(
      "href",
      site.links.tackleBoxNew,
    );
  });

  it("shows the empty line when there are no catches", () => {
    render(<Contact state={{ status: "ok", data: base }} />);
    expect(screen.getByText(site.contact.tackleBox.empty)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: ui.tackle.seeAll })).toBeNull();
  });

  it("lists at most 6 catches, newest first, with a See all link", () => {
    render(<Contact state={withCatches(8)} />);
    const list = screen.getByRole("heading", {
      name: ui.tackle.catchesHeading,
    }).nextElementSibling!;
    const rows = within(list as HTMLElement).getAllByRole("listitem");
    expect(rows).toHaveLength(6);
    expect(rows[0]).toHaveTextContent("Question 8");
    expect(rows[1]).toHaveTextContent("Question 7");
    expect(screen.getByRole("link", { name: ui.tackle.seeAll })).toHaveAttribute(
      "href",
      site.links.tackleBoxAll,
    );
  });

  it("ignores catches from stale or sample data", () => {
    const stale = withCatches(2);
    expect(pickCatches(stale)).toHaveLength(2);
    expect(pickCatches({ status: "sample", data: (stale as { data: typeof base }).data })).toEqual(
      [],
    );
    expect(pickCatches({ status: "refreshing" })).toEqual([]);
  });
});
