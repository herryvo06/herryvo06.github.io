import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { site, ui } from "../../content/site";
import DepthNav from "./DepthNav";
import MobileDepthBar from "./MobileDepthBar";

/** jsdom has no layout: stack the sections 1000 px apart so the scroll spy has real tops. */
beforeEach(() => {
  document.body.innerHTML = "";
  site.nav.forEach((n, i) => {
    const el = document.createElement("section");
    el.id = n.id;
    el.getBoundingClientRect = () => ({ top: i * 1000 }) as DOMRect;
    document.body.appendChild(el);
  });
});

describe("DepthNav", () => {
  it("lists the 7 anchors in depth order with the first active", () => {
    render(<DepthNav />);
    const nav = screen.getByRole("navigation", { name: ui.sectionsNavLabel });
    const links = within(nav).getAllByRole("link");
    expect(links).toHaveLength(7);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(site.nav.map((n) => `#${n.id}`));
    expect(links[0]).toHaveAttribute("aria-current", "true");
    expect(links[1]).not.toHaveAttribute("aria-current");
  });
});

describe("MobileDepthBar", () => {
  it("opens a sheet of 7 links with aria-expanded and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<MobileDepthBar />);
    const button = screen.getByRole("button", { name: ui.mobileNav.open });
    expect(button).toHaveAttribute("aria-expanded", "false");
    await user.click(button);
    expect(screen.getByRole("button", { name: ui.mobileNav.close })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(within(screen.getByRole("navigation")).getAllByRole("link")).toHaveLength(7);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});
