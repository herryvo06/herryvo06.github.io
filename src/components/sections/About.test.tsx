import { render, screen, within } from "@testing-library/react";
import { site, ui } from "../../content/site";
import About from "./About";

describe("About", () => {
  it("serves the portrait with srcset and alt text", () => {
    render(<About />);
    const img = screen.getByAltText(ui.about.portraitAlt);
    expect(img).toHaveAttribute("srcset", expect.stringContaining("portrait-400.webp 400w"));
    expect(img).toHaveAttribute("srcset", expect.stringContaining("portrait-800.webp 800w"));
  });

  it("renders the bio and every keyword", () => {
    render(<About />);
    expect(screen.getByText(site.about.bio.join(" "))).toBeInTheDocument();
    const list = screen.getByRole("list", { name: ui.about.keywordsLabel });
    expect(within(list).getAllByRole("listitem")).toHaveLength(site.about.keywords.length);
  });

  it("lists every Catch Log row and shows a year only when one exists", () => {
    render(<About />);
    const log = screen.getByRole("heading", { name: ui.about.catchLogHeading }).nextElementSibling!;
    const rows = within(log as HTMLElement).getAllByRole("listitem");
    expect(rows).toHaveLength(site.about.catchLog.length);
    site.about.catchLog.forEach((entry, i) => {
      expect(rows[i]).toHaveTextContent(entry.detail);
      if (entry.year) expect(rows[i]).toHaveTextContent(entry.year);
      else expect(rows[i].textContent).not.toMatch(/\b20\d\d\b/);
    });
  });
});
