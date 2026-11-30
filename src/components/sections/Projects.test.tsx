import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { site, ui } from "../../content/site";
import CaseStudyDialog from "../projects/CaseStudyDialog";
import Projects from "./Projects";

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("Projects", () => {
  it("shows a fish card per project plus the ghost card", () => {
    render(<Projects />);
    for (const p of site.projects) {
      const card = screen.getByRole("article", { name: p.name });
      expect(within(card).getByText(p.weight)).toBeInTheDocument();
    }
    expect(screen.getByText(site.ghostCard.title)).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the case study, updates the hash, closes on Esc and returns focus", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const trigger = screen.getAllByRole("button", { name: ui.projects.readCaseStudy })[0];
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: site.projects[0].name });
    expect(window.location.hash).toBe("#project-sea");
    expect(within(dialog).getByText(site.projects[0].caseStudy.question)).toBeInTheDocument();
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(window.location.hash).toBe("");
    expect(trigger).toHaveFocus();
  });

  it("opens straight from a deep link", () => {
    window.history.replaceState(null, "", "/#project-dickson");
    render(<Projects />);
    expect(screen.getByRole("dialog", { name: site.projects[1].name })).toBeInTheDocument();
  });

  it("ignores an unknown project hash", () => {
    window.history.replaceState(null, "", "/#project-nope");
    render(<Projects />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("traps Tab focus inside the dialog", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    await user.click(screen.getAllByRole("button", { name: ui.projects.readCaseStudy })[0]);
    const dialog = screen.getByRole("dialog");
    for (let i = 0; i < 6; i++) {
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
    await user.tab({ shift: true });
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
  });
});

describe("CaseStudyDialog figures", () => {
  it("renders figures when present", () => {
    const project = {
      ...site.projects[0],
      caseStudy: {
        ...site.projects[0].caseStudy,
        figures: [{ src: "/projects/sea/01.webp", alt: "Remittance trend" }],
      },
    };
    render(<CaseStudyDialog project={project} onClose={() => {}} />);
    expect(screen.getByAltText("Remittance trend")).toHaveAttribute("src", "/projects/sea/01.webp");
  });

  it("omits the figures group when there are none", () => {
    const dickson = site.projects.find((p) => p.id === "dickson")!;
    render(<CaseStudyDialog project={dickson} onClose={() => {}} />);
    expect(screen.queryByRole("group", { name: ui.projects.dialog.figures })).toBeNull();
  });

  it("shows the three SEA figures from the repo", () => {
    const sea = site.projects.find((p) => p.id === "sea")!;
    render(<CaseStudyDialog project={sea} onClose={() => {}} />);
    expect(
      screen
        .getAllByRole("img")
        .filter((el) => el.getAttribute("src")?.startsWith("/projects/sea/")),
    ).toHaveLength(3);
  });
});
