import { render } from "@testing-library/react";
import { DicksonFish } from "./DicksonFish";
import { Fish, type FishSpecies } from "./Fish";
import { GoldenFish } from "./GoldenFish";
import { Lure } from "./Lure";
import { Rod } from "./Rod";
import { ROD_PERCH_T, rodPoint, rodTip } from "./rodGeometry";

describe("fish (DESIGN.md 5.3)", () => {
  it.each<FishSpecies>(["slim", "round", "long"])(
    "%s fish has body, dorsal, tail and pectoral parts",
    (species) => {
      const { container } = render(<Fish species={species} swimming={false} />);
      for (const part of ["sway", "tail", "dorsal", "pectoral"])
        expect(container.querySelector(`[data-fish="${part}"]`)).toBeInTheDocument();
      expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    },
  );

  it("golden fish is drawn in gold with a glow behind it", () => {
    const { container } = render(<GoldenFish swimming={false} />);
    expect(container.innerHTML).toContain("#FFC94A");
    expect(container.querySelectorAll("radialGradient").length).toBeGreaterThan(0);
  });

  it("Dickson fish carries the light trail", () => {
    const { container } = render(<DicksonFish swimming={false} />);
    expect(container.querySelectorAll("[data-trail]").length).toBeGreaterThan(5);
  });
});

describe("rod geometry (DESIGN.md 5.4)", () => {
  it("ends at the tip and starts at the left edge", () => {
    expect(rodPoint(1)).toEqual(rodTip());
    expect(rodPoint(0).x).toBeLessThanOrEqual(0);
  });

  it("droops the tip when loaded", () => {
    expect(rodTip(1).y).toBeGreaterThan(rodTip(0).y + 40);
  });

  it("offers a perch point on the rod", () => {
    const p = rodPoint(ROD_PERCH_T);
    expect(p.x).toBeGreaterThan(300);
    expect(p.x).toBeLessThan(rodTip().x);
  });

  it("renders the rod and the lure", () => {
    expect(render(<Rod />).container.querySelector("path")).toBeInTheDocument();
    expect(
      render(<Lure idle={false} />).container.querySelector("[data-lure=wings]"),
    ).toBeInTheDocument();
  });
});
