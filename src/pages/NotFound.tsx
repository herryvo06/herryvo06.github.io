import { Link } from "react-router-dom";
import { ui } from "../content/site";
import { Kingfisher } from "../components/art/Kingfisher";

/** 404 (DESIGN.md 8.9): dark lake, a puzzled kingfisher and an empty line. */
export default function NotFound() {
  return (
    <main
      id="main"
      className="grid min-h-screen place-items-center bg-water-gold px-(--pad-x-mobile) text-center"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-56">
          <Kingfisher pose="alert" detail="full" idle />
          {/* An empty fishing line hanging from above, ending in a bare hook. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 160"
            className="absolute top-0 -right-6 h-36 w-8"
            fill="none"
            stroke="var(--ink-faint)"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M20 0 V120 q0 20 10 16 q8 -4 0 -12" />
          </svg>
        </div>
        <h1 className="text-h2 max-lg:text-[36px]">{ui.notFound.title}</h1>
        <Link
          to="/"
          className="rounded-full bg-kf-orange px-6 py-3 font-semibold text-sky-top hover:brightness-110"
        >
          {ui.notFound.button}
        </Link>
      </div>
    </main>
  );
}
