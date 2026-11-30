import { ui } from "../../content/site";

/** First focusable element on the page (DESIGN.md 7.2). */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-lg bg-kf-blue px-4 py-2 font-semibold text-sky-top transition-transform focus:translate-y-0"
    >
      {ui.skipLink}
    </a>
  );
}
