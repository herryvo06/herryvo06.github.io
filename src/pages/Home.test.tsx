import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { site, ui } from "../content/site";
import Home from "./Home";
import NotFound from "./NotFound";

describe("Home", () => {
  it("renders the skip link first and the 7 sections in depth order", () => {
    const { container } = render(<Home />);
    expect(container.querySelector("a")).toHaveAttribute("href", "#main");
    const ids = [...container.querySelectorAll("main > section")].map((s) => s.id);
    expect(ids).toEqual(site.nav.map((n) => n.id));
  });

  it("gives each section after the hero its heading from site.ts", () => {
    render(<Home />);
    for (const { heading } of Object.values(ui.sections)) {
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument();
    }
  });

  it("has a single sections navigation and a footer", () => {
    render(<Home />);
    expect(screen.getAllByRole("navigation", { name: ui.sectionsNavLabel })).toHaveLength(1);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});

describe("NotFound", () => {
  it("offers a way back to the surface", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: ui.notFound.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: ui.notFound.button })).toHaveAttribute("href", "/");
    expect(within(document.body).queryByText(/todo/i)).toBeNull();
  });
});
