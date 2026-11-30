import { useEffect, useRef, useState } from "react";
import { Kingfisher } from "../components/art/Kingfisher";
import { KINGFISHER_POSES, type KingfisherPose } from "../components/art/kingfisherRig";
import { DicksonFish } from "../components/art/DicksonFish";
import { Fish, type FishSpecies } from "../components/art/Fish";
import { GoldenFish } from "../components/art/GoldenFish";
import { LURE_EYE, Lure } from "../components/art/Lure";
import { Rod } from "../components/art/Rod";
import { Hero } from "../components/sections/Hero";
import { ROD_PERCH_T, ROD_VIEWBOX, rodPoint, rodTip } from "../components/art/rodGeometry";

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

const SPECIES: FishSpecies[] = ["slim", "round", "long"];

/** Rod, perched kingfisher, line and lure together, to judge proportions before the hero. */
function Rig({ bend, idle }: { bend: number; idle: boolean }) {
  const perch = rodPoint(ROD_PERCH_T, bend);
  const tip = rodTip(bend);
  const { width: W, height: H } = ROD_VIEWBOX;
  // Kingfisher box: 22% of the rig width, feet at (96, 124) of its 240×180 viewBox.
  const kfW = 0.22 * W;
  const kfH = kfW * 0.75;
  const lureSize = 34;
  const lure = { x: tip.x - 14, y: H + 70 };
  return (
    <div className={`relative overflow-hidden rounded-(--radius-card) ${DARK_WATER}`}>
      <svg viewBox={`0 0 ${W} ${H + 130}`} className="block w-full" aria-hidden>
        <path
          d={`M${tip.x} ${tip.y} Q ${tip.x - 2} ${(tip.y + lure.y) / 2} ${lure.x} ${lure.y - lureSize / 2 + LURE_EYE.y * (lureSize / 40)}`}
          stroke="#C7D1DB"
          strokeOpacity="0.8"
          strokeWidth="1"
          fill="none"
        />
        <foreignObject x={0} y={0} width={W} height={H}>
          <Rod bend={bend} className="block h-full w-full" />
        </foreignObject>
        <foreignObject
          x={perch.x - (96 / 240) * kfW}
          y={perch.y - (124 / 180) * kfH}
          width={kfW}
          height={kfH}
        >
          <Kingfisher
            pose={bend > 0.5 ? "alert" : "perched"}
            idle={idle}
            className="block h-full w-full"
          />
        </foreignObject>
        <foreignObject
          x={lure.x - lureSize / 2}
          y={lure.y - lureSize / 2}
          width={lureSize}
          height={lureSize}
        >
          <Lure idle={idle} className="block h-full w-full" />
        </foreignObject>
      </svg>
    </div>
  );
}

export default function Preview() {
  // /preview?hero shows the hero alone, full screen, as it will sit at the top of Home.
  if (new URLSearchParams(window.location.search).has("hero")) {
    return (
      <main id="main">
        <section id="surface" aria-label="Hero preview">
          <Hero />
        </section>
        <div id="contact" className="h-screen" />
      </main>
    );
  }
  return <Gallery />;
}

function Gallery() {
  const [pose, setPose] = useState<KingfisherPose>("perched");
  const [idle, setIdle] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [swimming, setSwimming] = useState(true);
  const [bend, setBend] = useState(0);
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
      <p className="mt-4">
        <a href="/preview?hero" className="text-kf-blue underline underline-offset-4">
          Phase 3 · open the hero full screen →
        </a>
        <span className="ml-3 text-sm text-ink-muted">
          (the intro plays once per tab; open a new tab or clear sessionStorage to replay)
        </span>
      </p>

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

      <h2 className="mt-24 text-h2">Phase 2 · Fish, rod, lure</h2>
      <label className="mt-4 flex items-center gap-2 text-sm text-ink-muted">
        <input type="checkbox" checked={swimming} onChange={(e) => setSwimming(e.target.checked)} />
        Swimming (tail wag, body sway, fins, Dickson light trail)
      </label>

      <section aria-labelledby="fish" className="mt-10">
        <h3 id="fish" className="text-2xl">
          Ordinary fish · slim, round, long
        </h3>
        {[DARK_WATER, LIGHT].map((background) => (
          <div key={background} className="mt-6 grid grid-cols-3 gap-6">
            {SPECIES.map((sp) => (
              <figure key={sp}>
                <div className={`rounded-(--radius-card) p-10 ${background}`}>
                  <Fish species={sp} swimming={swimming} className="w-full" />
                </div>
                <figcaption className="depth-tag mt-2">{sp}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </section>

      <section aria-labelledby="golden" className="mt-16">
        <h3 id="golden" className="text-2xl">
          Golden fish
        </h3>
        {[DARK_WATER, LIGHT].map((background) => (
          <div key={background} className="mt-6 grid grid-cols-3 gap-6">
            {SPECIES.map((sp) => (
              <figure key={sp}>
                <div className={`rounded-(--radius-card) p-10 ${background}`}>
                  <GoldenFish species={sp} swimming={swimming} className="w-full" />
                </div>
                <figcaption className="depth-tag mt-2">golden · {sp}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </section>

      <section aria-labelledby="dickson" className="mt-16">
        <h3 id="dickson" className="text-2xl">
          Dickson golden fish · golden spiral on the flank, light trail
        </h3>
        <div className="mt-6 grid grid-cols-2 gap-6">
          {[DARK_WATER, LIGHT].map((background) => (
            <div key={background} className={`rounded-(--radius-card) px-16 py-14 ${background}`}>
              <DicksonFish swimming={swimming} className="w-full" />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="rod" className="mt-16">
        <h3 id="rod" className="text-2xl">
          Rod, line, lure, kingfisher together
        </h3>
        <label className="mt-4 flex items-center gap-3 text-sm text-ink-muted">
          Rod bend
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={bend}
            onChange={(e) => setBend(Number(e.target.value))}
          />
          <span className="font-mono tabular">{bend.toFixed(2)}</span>
        </label>
        <div className="mt-6">
          <Rig bend={bend} idle={idle} />
        </div>
        <div className="mt-6 grid grid-cols-4 gap-6">
          {[DARK_WATER, LIGHT].map((background) => (
            <figure key={background}>
              <div className={`flex justify-center rounded-(--radius-card) p-8 ${background}`}>
                <Lure idle={idle} className="w-32" />
              </div>
              <figcaption className="depth-tag mt-2">lure</figcaption>
            </figure>
          ))}
          <figure className="col-span-2">
            <div className={`rounded-(--radius-card) p-6 ${LIGHT}`}>
              <Rod bend={bend} className="w-full" />
            </div>
            <figcaption className="depth-tag mt-2">rod on light</figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
