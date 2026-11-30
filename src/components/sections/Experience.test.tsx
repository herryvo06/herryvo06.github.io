import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { site, ui } from "../../content/site";
import resumeFacts from "../../content/resume-facts.json";
import Experience from "./Experience";

describe("Experience", () => {
  it("shows the résumé titles, organisations and dates character for character", () => {
    render(<Experience />);
    for (const fact of resumeFacts.experience) {
      expect(
        screen.getByText(fact.title, { exact: true, selector: "button > span" }),
      ).toBeInTheDocument();
      expect(
        screen.getAllByText(new RegExp(fact.dates.replace(/[()|.]/g, "\\$&"))).length,
      ).toBeGreaterThan(0);
      expect(
        screen.getAllByText(new RegExp(fact.org.replace(/[()|.]/g, "\\$&"))).length,
      ).toBeGreaterThan(0);
    }
  });

  it("splits roles into Now and Before", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { name: ui.experience.now })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: ui.experience.before })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(site.experience.length);
  });

  it("expands the résumé bullets with aria-expanded", async () => {
    const user = userEvent.setup();
    render(<Experience />);
    const first = site.experience[0];
    const card = screen.getAllByRole("article")[0];
    const button = within(card).getByRole("button");
    expect(button).toHaveAttribute("aria-expanded", "false");
    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    for (const b of first.bullets) expect(within(card).getByText(b)).toBeVisible();
    await user.keyboard("{Enter}");
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});
