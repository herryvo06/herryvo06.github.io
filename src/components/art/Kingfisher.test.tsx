import { render } from "@testing-library/react";
import { Kingfisher } from "./Kingfisher";
import { KINGFISHER_PARTS, KINGFISHER_POSES, mixPoses, poseValues } from "./kingfisherRig";

describe("kingfisher rig (DESIGN.md 5.2)", () => {
  it("defines all six poses", () => {
    expect([...KINGFISHER_POSES]).toEqual(["perched", "alert", "dive", "swim", "holding", "nav"]);
  });

  it("shows the fish only when holding", () => {
    for (const pose of KINGFISHER_POSES)
      expect(poseValues(pose).fish.o).toBe(pose === "holding" ? 1 : 0);
  });

  it("mixes poses linearly between their endpoints", () => {
    const a = poseValues("perched");
    const b = poseValues("dive");
    expect(mixPoses(a, b, 0)).toEqual(a);
    expect(mixPoses(a, b, 1)).toEqual(b);
    expect(mixPoses(a, b, 0.5).root.r).toBeCloseTo((a.root.r + b.root.r) / 2);
  });
});

describe("<Kingfisher />", () => {
  it("renders every rigged part as its own group", () => {
    const { container } = render(<Kingfisher />);
    for (const part of KINGFISHER_PARTS)
      expect(container.querySelector(`[data-part="${part}"]`)).toBeInTheDocument();
  });

  it("is decorative without a title and named with one", () => {
    const { container, rerender, getByRole } = render(<Kingfisher />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    rerender(<Kingfisher title="Kingfisher" />);
    expect(getByRole("img", { name: "Kingfisher" })).toBeInTheDocument();
  });

  it("jumps straight to a new pose when duration is 0", () => {
    const { container, rerender } = render(<Kingfisher pose="perched" duration={0} idle={false} />);
    rerender(<Kingfisher pose="holding" duration={0} idle={false} />);
    expect(container.querySelector('[data-part="fish"]')).toHaveAttribute("opacity", "1");
  });

  it("drops fine detail in the simple version", () => {
    const full = render(<Kingfisher />).container.querySelectorAll("ellipse").length;
    const simple = render(<Kingfisher detail="simple" />).container.querySelectorAll(
      "ellipse",
    ).length;
    expect(simple).toBeLessThan(full);
  });
});
