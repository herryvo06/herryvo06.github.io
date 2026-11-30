import { render, screen } from "@testing-library/react";
import { ui } from "../../content/site";
import ArtSlot from "./ArtSlot";
import SkipLink from "./SkipLink";

describe("ui primitives", () => {
  it("skip link targets #main with the site.ts label", () => {
    render(<SkipLink />);
    expect(screen.getByRole("link", { name: ui.skipLink })).toHaveAttribute("href", "#main");
  });

  it("art slot is labelled in dev", () => {
    const { container } = render(<ArtSlot name="hero" />);
    expect(container.querySelector("[data-art-slot='hero']")).not.toBeNull();
  });

  it("ui copy has no empty or TODO strings", () => {
    const all: string[] = [];
    const walk = (v: unknown) => {
      if (typeof v === "string") all.push(v);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(ui);
    expect(all.filter((s) => !s.trim() || /todo|lorem|xxx/i.test(s))).toEqual([]);
  });
});
