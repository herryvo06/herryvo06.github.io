import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import sample from "../../data/github.json";
import { parseGithubData } from "../../data/schema";
import { ui } from "../../content/site";
import Activity from "./Activity";

const data = parseGithubData(sample);

describe("Activity", () => {
  it("shows a Sample data badge and real numbers in dev", () => {
    render(<Activity state={{ status: "sample", data }} />);
    expect(screen.getByText(ui.activity.sampleBadge)).toBeInTheDocument();
    expect(
      screen.getByText(`${data.totals.contributions} ${ui.activity.contributionsSuffix}`),
    ).toBeInTheDocument();
    expect(screen.getByText("Jan 1, 2026 – Nov 29, 2026")).toBeInTheDocument();
  });

  it("shows streak cards with their ranges and active days", () => {
    render(<Activity state={{ status: "ok", data }} />);
    expect(screen.queryByText(ui.activity.sampleBadge)).toBeNull();
    expect(screen.getByText("2 days")).toBeInTheDocument();
    expect(screen.getByText("Nov 27 – Nov 28")).toBeInTheDocument();
    expect(screen.getByText("12 days")).toBeInTheDocument();
    expect(screen.getByText("Sep 2 – Sep 13")).toBeInTheDocument();
    expect(
      screen.getByText(`${data.activeDays.active} / ${data.activeDays.total}`),
    ).toBeInTheDocument();
  });

  it("renders one isometric block per day plus a hidden month table", () => {
    const { container } = render(<Activity state={{ status: "ok", data }} />);
    expect(container.querySelectorAll(".iso-day")).toHaveLength(data.calendar.length);
    const table = screen.getByRole("table", { name: ui.activity.calendarTable, hidden: true });
    expect(within(table).getAllByRole("row", { hidden: true })).toHaveLength(
      data.monthly.length + 1,
    );
  });

  it("moves through days with the arrow keys and announces them", async () => {
    const user = userEvent.setup();
    render(<Activity state={{ status: "ok", data }} />);
    screen.getByRole("group", { name: ui.activity.calendarLabel }).focus();
    await user.keyboard("{ArrowLeft}");
    expect(
      screen.getByText(/^Nov 28, 2026 · \d+ contributions?$/, { selector: "p" }),
    ).toBeInTheDocument();
  });

  it("toggles languages and the rhythm disclosure", async () => {
    const user = userEvent.setup();
    render(<Activity state={{ status: "ok", data }} />);
    await user.click(screen.getByRole("button", { name: ui.activity.byRepo }));
    expect(screen.getByRole("button", { name: ui.activity.byRepo })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    const toggle = screen.getByRole("button", { name: ui.activity.rhythmToggle });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("shows Data refreshing instead of zeros when there is no usable data", () => {
    render(<Activity state={{ status: "refreshing" }} />);
    expect(screen.getByText(ui.activity.refreshing)).toBeInTheDocument();
    expect(screen.queryByText(/contributions/)).toBeNull();
    expect(screen.queryByText(/^0/)).toBeNull();
  });
});
