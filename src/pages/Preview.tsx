import { useEffect, useRef, useState } from "react";
import { Kingfisher } from "../components/art/Kingfisher";
import { KINGFISHER_POSES, type KingfisherPose } from "../components/art/kingfisherRig";

/**
 * Dev-only art gallery for Herry's approval (DESIGN.md 5.6). Never routed in production,
 * so its labels live here instead of site.ts.
 */

const PERCHED: KingfisherPose[] = ["perched", "alert", "holding", "nav"];
const SEQUENCE: KingfisherPose[] = ["perched", "alert", "dive", "swim", "holding", "perched"];
const SEQUENCE_STEP_MS = 900;

const DARK_WATER =
  "bg-[linear-gradient(180deg,var(--sky-bottom)_0%,var(--surface)_55%,var(--water-bronze)_100%)]";
const LIGHT = "bg-[#EEF3F6]";

function Perch({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 240 180"
      className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden
    >
      <path
        d="M4 125.4 C70 123.4 140 124.4 236 128.6"
        stroke="#5B4632"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Stage({
  pose,
  background,
  idle,
  className = "",
}: {
  pose: KingfisherPose;
  background: string;
  idle: boolean;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-(--radius-card) ${background} ${className}`}>
      <div className="relative aspect-[4/3]">
        <Perch visible={PERCHED.includes(pose)} />
        <Kingfisher pose={pose} idle={idle} className="absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}

export default function Preview() {
  const [pose, setPose] = useState<KingfisherPose>("perched");
  const [idle, setIdle] = useState(true);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = () => {
    window.clearTimeout(timer.current);
    setPlaying(true);
    SEQUENCE.forEach((step, i) => {
      timer.current = window.setTimeout(() => {
        setPose(step);
        if (i === SEQUENCE.length - 1) setPlaying(false);
      }, i * SEQUENCE_STEP_MS);
    });
  };

  return (
    <main id="main" className="mx-auto max-w-(--container-content) px-12 py-16">
      <p className="depth-tag">Dev only · DESIGN.md 5.6</p>
      <h1 className="mt-2 text-h2">Kingfisher preview</h1>

      <section aria-labelledby="switcher" className="mt-12">
        <h2 id="switcher" className="text-2xl">
          Pose switcher
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {KINGFISHER_POSES.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pose === p}
              onClick={() => setPose(p)}
              className="rounded-full border border-card-border px-4 py-1.5 font-mono text-sm uppercase tracking-(--tracking-tag) text-ink-muted aria-pressed:border-kf-blue aria-pressed:text-ink"
            >
              {p}
            </button>
          ))}
          <span className="mx-2 h-6 w-px bg-card-border" aria-hidden />
          <button
            type="button"
            onClick={play}
            disabled={playing}
            className="rounded-full bg-kf-orange px-4 py-1.5 font-semibold text-sky-top disabled:opacity-50"
          >
            Play dive sequence
          </button>
          <label className="ml-2 flex items-center gap-2 text-sm text-ink-muted">
            <input type="checkbox" checked={idle} onChange={(e) => setIdle(e.target.checked)} />
            Idle life (blink, tilt, shimmer)
          </label>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-6">
          <Stage pose={pose} background={DARK_WATER} idle={idle} />
          <Stage pose={pose} background={LIGHT} idle={idle} />
        </div>
      </section>

      <section aria-labelledby="poses" className="mt-16">
        <h2 id="poses" className="text-2xl">
          Every pose
        </h2>
        {[DARK_WATER, LIGHT].map((background) => (
          <div key={background} className="mt-6 grid grid-cols-3 gap-6">
            {KINGFISHER_POSES.map((p) => (
              <figure key={p}>
                <Stage pose={p} background={background} idle={idle} />
                <figcaption className="depth-tag mt-2">{p}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </section>

      <section aria-labelledby="icon" className="mt-16">
        <h2 id="icon" className="text-2xl">
          Nav icon (detail = simple)
        </h2>
        <div className="mt-6 flex items-end gap-10 rounded-(--radius-card) bg-water-silver p-8">
          {(["nav", "perched", "swim", "holding"] as const).map((p) => (
            <figure key={p} className="text-center">
              <Kingfisher pose={p} detail="simple" framing="tight" idle={idle} className="w-9" />
              <figcaption className="depth-tag mt-2">{p} · 36px</figcaption>
            </figure>
          ))}
          <figure className="text-center">
            <Kingfisher pose="nav" framing="tight" idle={idle} className="w-18" />
            <figcaption className="depth-tag mt-2">nav · 72px</figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
