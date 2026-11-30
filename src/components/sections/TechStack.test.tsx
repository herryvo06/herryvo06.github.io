import { render, screen, within } from "@testing-library/react";
import { site, ui } from "../../content/site";
import ToolIcon from "../ui/ToolIcon";
import TechStack from "./TechStack";

describe("TechStack", () => {
  it("renders exactly 8 groups with their tools in order", () => {
    render(<TechStack />);
    const groups = within(screen.getByRole("list", { name: ui.stack.groupsLabel })).getAllByRole(
      "heading",
      { level: 3 },
    );
    expect(groups.map((h) => h.textContent)).toEqual(site.stack.map((g) => `${g.emoji}${g.group}`));
    expect(groups).toHaveLength(8);
  });

  it("states the tier in text, not colour alone", () => {
    render(<TechStack />);
    const heavy = site.stack.flatMap((g) => g.tools).filter((t) => t.tier === "heavy");
    expect(screen.getAllByText(ui.stack.srHeavy)).toHaveLength(heavy.length);
  });

  it("describes where a tool is used when usedIn is set", () => {
    render(<TechStack />);
    const tips = screen.getAllByRole("tooltip");
    const withUse = site.stack.flatMap((g) => g.tools).filter((t) => t.usedIn?.length);
    expect(tips).toHaveLength(withUse.length);
    expect(tips[0]).toHaveTextContent(`${ui.stack.usedIn} ${withUse[0].usedIn![0]}`);
  });

  it("has an icon for every tool in site.ts", () => {
    const tools = site.stack.flatMap((g) => g.tools);
    for (const t of tools) {
      const { container } = render(<ToolIcon icon={t.icon} />);
      expect(container.querySelector("svg path"), t.name).not.toBeNull();
    }
  });
});
