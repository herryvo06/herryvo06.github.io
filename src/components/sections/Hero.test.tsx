import { fireEvent, render, screen } from "@testing-library/react";
import { PATH_LENGTH, ROOT_POINTS, pathAt } from "../art/dicksonPath";
import { CONSTELLATION } from "../art/lakeLayout";
import { heroUi, site } from "../../content/site";
import { Hero } from "./Hero";

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia;
}

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

describe("Dickson path (DESIGN.md 8.8)", () => {
  it("maps the four roots onto the constellation axis, symmetric about the centre", () => {
    expect(ROOT_POINTS).toHaveLength(4);
    for (const p of ROOT_POINTS) expect(p.y).toBe(CONSTELLATION.axisY);
    expect(ROOT_POINTS[0].x + ROOT_POINTS[3].x).toBeCloseTo(2 * CONSTELLATION.cx, 6);
  });

  it("is a closed loop that passes through every root", () => {
    const start = pathAt(0);
    const end = pathAt(PATH_LENGTH);
    expect(Math.hypot(start.x - end.x, start.y - end.y)).toBeLessThan(1e-6);
    for (const root of ROOT_POINTS) {
      let best = Infinity;
      for (let s = 0; s < PATH_LENGTH; s += 2) {
        const p = pathAt(s);
        best = Math.min(best, Math.hypot(p.x - root.x, p.y - root.y));
      }
      expect(best).toBeLessThan(2);
    }
  });
});

describe("hero copy", () => {
  it("has no empty or placeholder strings", () => {
    const strings = [
      heroUi.skip,
      heroUi.sceneLabel,
      heroUi.formula,
      heroUi.viewSlides,
      heroUi.close,
      ...Object.values(heroUi.social),
    ];
    for (const s of strings) {
      expect(s.trim()).not.toBe("");
      expect(s).not.toMatch(/todo|lorem|xxx/i);
    }
  });
});

describe("<Hero />", () => {
  afterEach(() => sessionStorage.clear());

  it("shows the name, both CTAs and the contact icons", () => {
    mockReducedMotion(false);
    render(<Hero />);
    expect(
      screen.getByRole("heading", { level: 1, name: site.person.displayName }),
    ).toBeInTheDocument();
    const resume = screen.getByRole("link", { name: site.hero.ctas.resume });
    expect(resume).toHaveAttribute("href", site.links.resume);
    expect(resume).toHaveAttribute("download");
    expect(screen.getByRole("link", { name: site.hero.ctas.contact })).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(screen.getByRole("link", { name: heroUi.social.email })).toHaveAttribute(
      "href",
      site.links.email,
    );
  });

  it("offers a skip button during the intro", () => {
    mockReducedMotion(false);
    render(<Hero />);
    expect(screen.getByRole("button", { name: heroUi.skip })).toBeInTheDocument();
  });

  it("skips the intro under reduced motion and reveals the golden fish by keyboard", () => {
    mockReducedMotion(true);
    render(<Hero />);
    expect(screen.queryByRole("button", { name: heroUi.skip })).not.toBeInTheDocument();
    const reveal = screen.getByRole("button", { name: site.dickson.revealLabel });
    fireEvent.click(reveal);
    expect(screen.getByRole("heading", { name: site.dickson.caughtTitle })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: heroUi.viewSlides })).toHaveAttribute(
      "href",
      "/dickson.pdf",
    );
  });

  it("announces rotating facts politely", () => {
    mockReducedMotion(true);
    render(<Hero />);
    const live = document.querySelector("[aria-live=polite]");
    expect(live?.textContent).toBe(site.hero.rotatingFacts[0]);
  });
});
