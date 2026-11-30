import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { DicksonFish } from "../art/DicksonFish";
import { Fish, type FishSpecies } from "../art/Fish";
import { GoldenFish } from "../art/GoldenFish";
import { Kingfisher } from "../art/Kingfisher";
import type { KingfisherPose } from "../art/kingfisherRig";
import { LakeScene } from "../art/LakeScene";
import { LURE_EYE, Lure } from "../art/Lure";
import { RodArt } from "../art/Rod";
import { runWhileVisible } from "../art/artLoops";
import { PATH_LENGTH, ROOT_POINTS, pathAt } from "../art/dicksonPath";
import {
  BANDS,
  CONSTELLATION,
  GOLDEN_FISH_REST,
  HERO_KINGFISHER,
  HERO_PERCH_T,
  HERO_ROD,
  LAKE,
  LAYER_LABELS,
  LURE_BOUNDS,
  LURE_REST,
} from "../art/lakeLayout";
import { rodPoint, rodTip } from "../art/rodGeometry";
import { heroUi, site } from "../../content/site";
import { gsap, useGSAP } from "../../lib/gsap";
import { CAUGHT_EVENT } from "../../lib/events";
import { useReducedMotion } from "../../lib/useReducedMotion";

/**
 * Hero · 00m (DESIGN.md 6.2, 6.3, 8.1, 8.8): the night lake, the kingfisher's dive intro,
 * the cursor-driven lure, fish that nibble, and the rare Dickson golden fish to catch.
 */

const INTRO_KEY = "insightlake:intro-played";

const FACT_INTERVAL_MS = 3500;
const TYPE_MS = 28;

const LURE_SIZE = 38;
const LURE_EYE_OFFSET = { x: (LURE_EYE.x / 40) * LURE_SIZE, y: (LURE_EYE.y / 40) * LURE_SIZE };

/** Ordinary fish: species, band, size and cruising speed (units per second). */
const FISH: {
  species: FishSpecies;
  x: number;
  y: number;
  w: number;
  speed: number;
  dir: 1 | -1;
}[] = [
  { species: "slim", x: 300, y: 500, w: 104, speed: 34, dir: 1 },
  { species: "round", x: 980, y: 540, w: 96, speed: 22, dir: -1 },
  { species: "long", x: 620, y: 650, w: 140, speed: 40, dir: 1 },
  { species: "slim", x: 1240, y: 690, w: 92, speed: 30, dir: -1 },
  { species: "round", x: 160, y: 620, w: 84, speed: 18, dir: 1 },
];

const DICKSON = {
  width: 150,
  height: 75,
  cycle: 20,
  visible: 8,
  firstDelay: 3,
  dodge: 22,
  avoid: 120,
  catch: 28,
};
const NIBBLE_RANGE = 160;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const fmt = (n: number) => n.toFixed(2);

const SMALL = "(max-width: 1023px)";
const subscribeSmall = (cb: () => void) => {
  const mql = window.matchMedia?.(SMALL);
  mql?.addEventListener("change", cb);
  return () => mql?.removeEventListener("change", cb);
};
/** Below 1024 px the whole lake shows as a panorama under the text instead of filling the screen. */
const useSmallScreen = () =>
  useSyncExternalStore(
    subscribeSmall,
    () => window.matchMedia?.(SMALL).matches ?? false,
    () => false,
  );

function readIntroPlayed() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage unavailable: the intro may replay, which is harmless */
  }
}

/** Line from rod tip to lure eye, sagging more when it has slack. */
function linePath(tip: { x: number; y: number }, lure: { x: number; y: number }, slack: number) {
  const mx = (tip.x + lure.x) / 2;
  const my = (tip.y + lure.y) / 2 + slack;
  return `M${fmt(tip.x)} ${fmt(tip.y)} Q${fmt(mx)} ${fmt(my)} ${fmt(lure.x)} ${fmt(lure.y)}`;
}

export function Hero() {
  const reduced = useReducedMotion();
  const small = useSmallScreen();
  const svgRef = useRef<SVGSVGElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [introDone, setIntroDone] = useState(false);
  const [pose, setPose] = useState<KingfisherPose>("perched");
  const [bend, setBend] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  const tip = rodTip(bend, HERO_ROD);
  const perch = rodPoint(HERO_PERCH_T, 0, HERO_ROD);
  const kfScale = HERO_KINGFISHER.width / 240;
  const kfAt = { x: perch.x - 96 * kfScale, y: perch.y - 124 * kfScale };

  // Live simulation state (mutated every frame, never rendered by React).
  const sim = useRef({
    active: false,
    lure: { x: LURE_REST.x as number, y: LURE_REST.y as number, vx: 0, vy: 0 },
    target: { x: LURE_REST.x as number, y: LURE_REST.y as number },
    fish: FISH.map((f, i) => ({
      ...f,
      mode: "cruise" as "cruise" | "approach" | "nibble" | "flee",
      t: 0,
      cool: 0,
      angle: 0,
      face: f.dir as number,
      bob: i * 1.7,
    })),
    dickson: { s: 0, offset: 0, clock: 0, caught: false },
    tip: rodTip(0, HERO_ROD),
  });

  const openDialog = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.showModal();
    setDialogOpen(true);
  }, []);

  const onCatch = useCallback(() => {
    window.dispatchEvent(new CustomEvent(CAUGHT_EVENT));
    const state = { bend: 0 };
    gsap
      .timeline()
      .to(state, {
        bend: 1,
        duration: 0.18,
        ease: "power2.out",
        onUpdate: () => setBend(state.bend),
      })
      .to(state, {
        bend: 0,
        duration: 0.9,
        ease: "elastic.out(1, 0.4)",
        onUpdate: () => setBend(state.bend),
      });
    openDialog();
  }, [openDialog]);

  // ── Intro: the kingfisher's dive (6.2), ≤ 4 s, once per session, skippable ──────────────
  useGSAP(
    () => {
      const svg = svgRef.current;
      const root = rootRef.current;
      if (!svg || !root) return;
      const q = <T extends Element>(sel: string) => root.querySelector<T>(sel);
      const qa = (sel: string) => [...root.querySelectorAll(sel)];
      const kf = q<SVGGElement>("[data-hero=kingfisher]");
      const lure = q<SVGGElement>("[data-hero=lure]");
      const line = q<SVGPathElement>("[data-hero=line]");
      const tipNow = rodTip(0, HERO_ROD);

      const finish = () => {
        sim.current.active = true;
        markIntroPlayed();
        setIntroDone(true);
      };

      const small = window.matchMedia?.("(max-width: 1023px)").matches ?? false;
      if (reduced || readIntroPlayed()) {
        finish();
        return;
      }

      const placeLure = (x: number, y: number) => {
        lure?.setAttribute(
          "transform",
          `translate(${fmt(x - LURE_EYE_OFFSET.x)} ${fmt(y - LURE_EYE_OFFSET.y)})`,
        );
        line?.setAttribute("d", linePath(tipNow, { x, y }, 6));
      };
      const entry = { x: kfAt.x + 250, y: BANDS.skyEnd };
      const arc = { t: 0 };
      const drop = { y: BANDS.skyEnd };
      const flashed = new Set<string>();

      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;
      tl.set(qa("[data-intro]"), { opacity: 0 })
        .set(qa("[data-letter]"), { opacity: 0, y: 14 })
        .set(lure, { opacity: 0 })
        .set(line, { opacity: 0 })
        .call(() => placeLure(tipNow.x, BANDS.skyEnd))
        .to(q("[data-intro=scene]"), { opacity: 1, duration: 0.6, ease: "power2.out" }, 0)
        .to(
          qa("[data-letter]"),
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.07 },
          0.4,
        )
        .to(q("[data-intro=facts]"), { opacity: 1, duration: 0.5 }, 1.1)
        .to(q("[data-intro=ctas]"), { opacity: 1, duration: 0.4 }, 1.2);

      if (!small && kf) {
        // 1.8–2.2 s: alert, then the dive along an arc into the water.
        tl.call(() => setPose("alert"), [], 1.8)
          .call(() => setPose("dive"), [], 1.95)
          .to(
            arc,
            {
              t: 1,
              duration: 0.3,
              ease: "power3.in",
              onUpdate: () => {
                const t = arc.t;
                const x = kfAt.x + (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 90 + t * t * 230;
                const y = kfAt.y + 2 * (1 - t) * t * -50 + t * t * 160;
                kf.setAttribute("transform", `translate(${fmt(x)} ${fmt(y)})`);
              },
            },
            1.95,
          )
          .to(kf, { opacity: 0, duration: 0.12 }, 2.18)
          // 2.2–2.5 s: splash and rings.
          .fromTo(
            qa("[data-splash-ring]"),
            { attr: { rx: 4, ry: 1 }, opacity: 0.9 },
            {
              attr: { rx: 90, ry: 12 },
              opacity: 0,
              duration: 0.9,
              ease: "sine.out",
              stagger: 0.12,
            },
            2.2,
          )
          .fromTo(
            qa("[data-splash-drop]"),
            { attr: { cy: entry.y }, opacity: 1 },
            {
              attr: { cy: entry.y - 34 },
              opacity: 0,
              duration: 0.45,
              ease: "power2.out",
              stagger: 0.02,
            },
            2.2,
          )
          // 3.6–4.0 s: back on the rod.
          .call(() => setPose("perched"), [], 3.5)
          .set(kf, { attr: { transform: `translate(${fmt(kfAt.x)} ${fmt(kfAt.y)})` } }, 3.55)
          .to(kf, { opacity: 1, duration: 0.4 }, 3.6);
      }

      // 2.4–3.6 s: the line drops through the layers; labels flash as it crosses each boundary.
      tl.to([lure, line], { opacity: 1, duration: 0.15 }, 2.4).to(
        drop,
        {
          y: LURE_REST.y,
          duration: 1.2,
          ease: "power1.inOut",
          onUpdate: () => {
            placeLure(tipNow.x, drop.y);
            for (const layer of LAYER_LABELS) {
              if (drop.y >= layer.y && !flashed.has(layer.id)) {
                flashed.add(layer.id);
                const label = q(`[data-layer-label=${layer.id}]`);
                if (label)
                  gsap.fromTo(
                    label,
                    { attr: { "fill-opacity": 1 } },
                    { attr: { "fill-opacity": 0.75 }, duration: 0.8 },
                  );
              }
            }
          },
        },
        2.4,
      );
      // 3.6–4.0 s: the golden fish glows in front of the line; the tagline appears.
      tl.to(q("[data-intro=golden]"), { opacity: 1, duration: 0.5 }, 3.4).to(
        qa("[data-intro=tagline]"),
        { opacity: 1, duration: 0.4 },
        3.6,
      );

      // Scrolling, Esc or any page key skips straight to the final frame.
      const skip = () => tl.progress(1);
      const onKey = (e: KeyboardEvent) => {
        if (["Escape", "PageDown", "ArrowDown", " ", "End"].includes(e.key)) skip();
      };
      window.addEventListener("wheel", skip, { passive: true, once: true });
      window.addEventListener("touchmove", skip, { passive: true, once: true });
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("wheel", skip);
        window.removeEventListener("touchmove", skip);
        window.removeEventListener("keydown", onKey);
        tlRef.current = null;
      };
    },
    { dependencies: [reduced], scope: rootRef },
  );

  // ── Interaction: lure, fish, Dickson fish (6.3, 8.8) ───────────────────────────────────
  useGSAP(
    () => {
      const svg = svgRef.current;
      const root = rootRef.current;
      if (!svg || !root || !introDone) return;
      const s = sim.current;
      const lureEl = root.querySelector<SVGGElement>("[data-hero=lure]");
      const lineEl = root.querySelector<SVGPathElement>("[data-hero=line]");
      const fishEls = [...root.querySelectorAll<SVGGElement>("[data-hero-fish]")];
      const golden = root.querySelector<SVGGElement>("[data-intro=golden]");
      const dk = root.querySelector<SVGGElement>("[data-hero=dickson]");
      const hint = root.querySelector<SVGGElement>("[data-hero=formula]");

      const draw = () => {
        const { lure, tip: t } = s;
        lureEl?.setAttribute(
          "transform",
          `translate(${fmt(lure.x - LURE_EYE_OFFSET.x)} ${fmt(lure.y - LURE_EYE_OFFSET.y)})`,
        );
        const dist = Math.hypot(lure.x - t.x, lure.y - t.y);
        const slack = clamp(60 - dist * 0.05 + Math.abs(lure.vx) * 0.02, 6, 60);
        lineEl?.setAttribute("d", linePath(t, lure, slack));
        s.fish.forEach((f, i) => {
          const flip = f.face < 0 ? -1 : 1;
          fishEls[i]?.setAttribute(
            "transform",
            `translate(${fmt(f.x)} ${fmt(f.y + Math.sin(f.bob) * 3)}) rotate(${fmt(f.angle)}) scale(${flip} 1) translate(${fmt(-f.w / 2)} ${fmt(-f.w / 4)})`,
          );
        });
      };

      // Pointer → lure target, in scene units (the SVG is sliced to cover the viewport).
      const toScene = (e: PointerEvent) => {
        const m = svg.getScreenCTM();
        if (!m) return null;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        return { x: p.x, y: p.y };
      };
      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch" && e.buttons === 0) return;
        const p = toScene(e);
        if (!p) return;
        s.target.x = clamp(p.x, LURE_BOUNDS.minX, LURE_BOUNDS.maxX);
        s.target.y = clamp(p.y, LURE_BOUNDS.minY, LURE_BOUNDS.maxY);
        // Formula hint near the constellation.
        const nearStars =
          p.x > ROOT_POINTS[0].x - 60 &&
          p.x < ROOT_POINTS[3].x + 60 &&
          Math.abs(p.y - CONSTELLATION.axisY) < 80;
        hint?.setAttribute("opacity", nearStars ? "1" : "0");
      };

      if (reduced) {
        draw();
        hint?.setAttribute("opacity", "0");
        return;
      }

      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerdown", onMove);

      const tick = (_time: number, deltaMs: number) => {
        const dt = Math.min(deltaMs, 50) / 1000;
        const { lure, target } = s;
        // Spring with slight lag (6.3).
        const k = 40;
        const damp = 9;
        lure.vx += ((target.x - lure.x) * k - lure.vx * damp) * dt;
        lure.vy += ((target.y - lure.y) * k - lure.vy * damp) * dt;
        lure.x += lure.vx * dt;
        lure.y += lure.vy * dt;

        // Ordinary fish: cruise, turn to the lure within ~160, nibble, swim off.
        for (const f of s.fish) {
          f.bob += dt * 2;
          f.cool = Math.max(0, f.cool - dt);
          const head = { x: f.x + f.face * f.w * 0.42, y: f.y };
          const dx = lure.x - head.x;
          const dy = lure.y - head.y;
          const d = Math.hypot(dx, dy);
          if (f.mode === "cruise") {
            f.x += f.dir * f.speed * dt;
            f.face = f.dir;
            f.angle *= 0.92;
            if (f.x > LAKE.width + f.w) f.x = -f.w;
            if (f.x < -f.w) f.x = LAKE.width + f.w;
            if (d < NIBBLE_RANGE && f.cool === 0) f.mode = "approach";
          } else if (f.mode === "approach") {
            f.face = dx >= 0 ? 1 : -1;
            const sp = f.speed * 2.2 * dt;
            f.x += (dx / (d || 1)) * sp;
            f.y += (dy / (d || 1)) * sp;
            f.angle = clamp((Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI, -24, 24) * f.face;
            if (d < 18) {
              f.mode = "nibble";
              f.t = 0.9;
            } else if (d > NIBBLE_RANGE * 1.4) f.mode = "cruise";
          } else if (f.mode === "nibble") {
            f.t -= dt;
            f.x += Math.sin(f.t * 40) * 0.6;
            if (f.t <= 0) {
              f.mode = "flee";
              f.t = 1.2;
              f.dir = dx >= 0 ? -1 : 1;
              f.face = f.dir;
            }
          } else {
            f.t -= dt;
            f.x += f.dir * f.speed * 3 * dt;
            f.angle *= 0.9;
            if (f.t <= 0) {
              f.mode = "cruise";
              f.cool = 4;
            }
          }
          f.y = clamp(f.y, BANDS.surfaceEnd + 30, BANDS.silverEnd - 20);
        }

        // Golden fish: a slow idle bob in place.
        const gt = performance.now() / 1000;
        golden?.setAttribute("transform", `translate(0 ${fmt(Math.sin(gt * 1.3) * 4)})`);

        // Dickson fish: rare, dodges sideways, cannot leave its path; caught at 28 units.
        const dks = s.dickson;
        dks.clock += dt;
        const c = dks.clock - DICKSON.firstDelay;
        const phase = c < 0 ? -1 : c % DICKSON.cycle;
        const visible = phase >= 0 && phase < DICKSON.visible;
        if (!visible) {
          dks.caught = false;
          dks.s = 0;
          dk?.setAttribute("opacity", "0");
        } else if (dk && !dks.caught) {
          const fade = Math.min(phase / 0.6, (DICKSON.visible - phase) / 0.6, 1);
          const p0 = pathAt(dks.s);
          const dLure = Math.hypot(lure.x - p0.x, lure.y - p0.y);
          const near = dLure < DICKSON.avoid;
          dks.s += (PATH_LENGTH / DICKSON.visible) * (near ? 1.3 : 1) * dt;
          const p = pathAt(dks.s);
          const a = (p.angle * Math.PI) / 180;
          const n = { x: -Math.sin(a), y: Math.cos(a) };
          const side = (lure.x - p.x) * n.x + (lure.y - p.y) * n.y;
          const want = near
            ? -Math.sign(side || 1) * DICKSON.dodge * (1 - dLure / DICKSON.avoid)
            : 0;
          dks.offset += (want - dks.offset) * Math.min(1, dt * 6);
          const cx = p.x + n.x * dks.offset;
          const cy = p.y + n.y * dks.offset;
          const head = {
            x: cx + Math.cos(a) * DICKSON.width * 0.36,
            y: cy + Math.sin(a) * DICKSON.width * 0.36,
          };
          const upright = Math.abs(p.angle) > 90 ? -1 : 1;
          dk.setAttribute(
            "transform",
            `translate(${fmt(cx)} ${fmt(cy)}) rotate(${fmt(p.angle)}) scale(1 ${upright}) translate(${-DICKSON.width / 2} ${-DICKSON.height / 2})`,
          );
          dk.setAttribute("opacity", fmt(fade));
          if (fade > 0.5 && Math.hypot(lure.x - head.x, lure.y - head.y) < DICKSON.catch) {
            dks.caught = true;
            dk.setAttribute("opacity", "0");
            onCatch();
          }
        }
        draw();
      };

      let running = true;
      const loop = {
        paused(value: boolean) {
          if (value && running) gsap.ticker.remove(tick);
          if (!value && !running) gsap.ticker.add(tick);
          running = !value;
        },
      };
      gsap.ticker.add(tick);
      const stopVisibility = runWhileVisible(svg, [loop]);
      return () => {
        stopVisibility();
        gsap.ticker.remove(tick);
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerdown", onMove);
      };
    },
    { dependencies: [introDone, reduced, onCatch], scope: rootRef },
  );

  // Keep the line attached when the rod bends.
  useEffect(() => {
    sim.current.tip = rodTip(bend, HERO_ROD);
  }, [bend]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setDialogOpen(false);
      returnFocus.current?.focus();
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const name = site.person.displayName;
  const slides = site.projects.find((p) => p.id === "dickson")?.links[0];
  const { links, hero, dickson } = site;

  return (
    <div ref={rootRef} className="relative h-svh min-h-[640px] w-full overflow-hidden bg-sky-top">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${LAKE.width} ${LAKE.height}`}
        preserveAspectRatio={small ? "xMidYMax meet" : "xMidYMid slice"}
        className="absolute inset-0 h-full w-full touch-pan-y"
        role="img"
        aria-label={heroUi.sceneLabel}
      >
        <g data-intro="scene">
          <LakeScene />

          {/* Hover hint for the constellation (8.8). */}
          <g
            data-hero="formula"
            opacity="0"
            style={{ transition: "opacity 200ms" }}
            pointerEvents="none"
          >
            <text
              x={CONSTELLATION.cx}
              y={CONSTELLATION.axisY - CONSTELLATION.arc - 30}
              textAnchor="middle"
              className="font-mono"
              fontSize="15"
              fill="#FFE7A6"
            >
              {heroUi.formula}
            </text>
          </g>

          {/* Ordinary fish in Bronze and Silver. */}
          {FISH.map((f, i) => (
            <g
              key={i}
              data-hero-fish
              transform={`translate(${f.x} ${f.y}) scale(${f.dir} 1) translate(${-f.w / 2} ${-f.w / 4})`}
            >
              <Fish species={f.species} swimming={!reduced} width={f.w} height={f.w / 2} />
            </g>
          ))}

          <g data-intro="golden">
            <g
              transform={`translate(${GOLDEN_FISH_REST.x + GOLDEN_FISH_REST.width} ${GOLDEN_FISH_REST.y}) scale(-1 1)`}
            >
              <GoldenFish
                species="round"
                width={GOLDEN_FISH_REST.width}
                height={GOLDEN_FISH_REST.width / 2}
              />
            </g>
          </g>

          <g data-hero="dickson" opacity={reduced ? 1 : 0}>
            {reduced ? (
              <g
                transform={`translate(${(ROOT_POINTS[2].x + ROOT_POINTS[3].x) / 2 - DICKSON.width / 2} ${CONSTELLATION.axisY - CONSTELLATION.arc * 0.55 - DICKSON.height / 2})`}
              >
                <DicksonFish swimming={false} width={DICKSON.width} height={DICKSON.height} />
              </g>
            ) : (
              <DicksonFish width={DICKSON.width} height={DICKSON.height} />
            )}
          </g>

          <text
            data-intro="tagline"
            x={LURE_REST.x - 30}
            y={LURE_REST.y - 46}
            textAnchor="end"
            className="font-display max-lg:hidden"
            fontSize="26"
            fontWeight="700"
            fill="#FFE7A6"
          >
            {hero.tagline}
          </text>

          {/* Line and lure. */}
          <path
            data-hero="line"
            d={linePath(tip, LURE_REST, 10)}
            fill="none"
            stroke="#C7D1DB"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
          <g
            data-hero="lure"
            transform={`translate(${LURE_REST.x - LURE_EYE_OFFSET.x} ${LURE_REST.y - LURE_EYE_OFFSET.y})`}
          >
            <Lure idle={!reduced} width={LURE_SIZE} height={LURE_SIZE} />
          </g>

          {/* Splash where the kingfisher enters the water. */}
          <g pointerEvents="none">
            {[0, 1, 2].map((i) => (
              <ellipse
                key={i}
                data-splash-ring
                cx={kfAt.x + 250}
                cy={BANDS.skyEnd}
                rx="4"
                ry="1"
                fill="none"
                stroke="#BDEBF6"
                strokeWidth="1.4"
                opacity="0"
              />
            ))}
            {[-14, -7, 0, 6, 13].map((dx) => (
              <circle
                key={dx}
                data-splash-drop
                cx={kfAt.x + 250 + dx}
                cy={BANDS.skyEnd}
                r="2"
                fill="#CFF3FF"
                opacity="0"
              />
            ))}
          </g>

          <RodArt bend={bend} shape={HERO_ROD} />
          <g data-hero="kingfisher" transform={`translate(${kfAt.x} ${kfAt.y})`}>
            <Kingfisher pose={pose} width={HERO_KINGFISHER.width} height={HERO_KINGFISHER.height} />
          </g>
        </g>
      </svg>

      {/* Soft hand-off from the hero's lake bed to the page water behind About. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-b from-transparent to-[color-mix(in_srgb,var(--surface)_80%,var(--water-bronze))]"
      />

      {/* Text block, centred-left in the sky (8.1). */}
      <div className="relative z-10 mx-auto max-w-(--container-content) px-5 pt-[9vh] lg:px-12">
        <h1 className="font-display text-[clamp(56px,7.5vw,112px)] leading-[0.95] font-extrabold tracking-tight text-ink">
          <span className="sr-only">{name}</span>
          <span aria-hidden>
            {[...name].map((ch, i) => (
              <span key={i} data-letter className="inline-block whitespace-pre">
                {ch}
              </span>
            ))}
          </span>
        </h1>
        <div data-intro="facts">
          <RotatingFacts facts={hero.rotatingFacts} reduced={reduced} />
        </div>
        <div data-intro="ctas" className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={links.resume}
            download
            className="rounded-full bg-kf-orange px-6 py-3 font-semibold text-sky-top shadow-[0_8px_30px_-8px_rgba(255,122,31,0.6)] transition-transform hover:-translate-y-0.5"
          >
            {hero.ctas.resume}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-kf-blue px-6 py-3 font-semibold text-ink transition-colors hover:bg-kf-blue/10"
          >
            {hero.ctas.contact}
          </a>
          <ul className="ml-2 flex items-center gap-1">
            {(
              [
                ["github", links.github, GITHUB_ICON],
                ["linkedin", links.linkedin, LINKEDIN_ICON],
                ["email", links.email, EMAIL_ICON],
              ] as const
            ).map(([key, href, icon]) => (
              <li key={key}>
                <a
                  href={href}
                  aria-label={heroUi.social[key]}
                  className="grid h-11 w-11 place-items-center rounded-full text-ink-muted transition-colors hover:text-kf-blue"
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* On small screens the tagline sits under the CTAs instead of in the cropped scene. */}
        <p
          data-intro="tagline"
          className="mt-5 font-display text-xl font-bold text-gold-glow lg:hidden"
        >
          {hero.tagline}
        </p>
      </div>

      {!introDone && !reduced && (
        <button
          type="button"
          onClick={() => tlRef.current?.progress(1)}
          className="absolute bottom-6 left-6 z-20 rounded-full border border-card-border bg-card px-4 py-2 font-mono text-sm tracking-(--tracking-tag) text-ink-muted uppercase backdrop-blur-md hover:text-ink"
        >
          {heroUi.skip}
        </button>
      )}
      {introDone && (
        <button
          type="button"
          onClick={openDialog}
          className={
            reduced
              ? "absolute bottom-6 left-6 z-20 rounded-full border border-gold-glow/40 bg-card px-4 py-2 font-mono text-sm text-gold-glow backdrop-blur-md"
              : "sr-only focus:not-sr-only focus:absolute focus:bottom-6 focus:left-6 focus:z-20 focus:rounded-full focus:border focus:border-gold-glow/40 focus:bg-card focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-gold-glow"
          }
        >
          {dickson.revealLabel}
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="dickson-caught"
        className="m-auto max-w-[640px] rounded-(--radius-card) outline-none focus-visible:outline-none border border-gold-glow/30 bg-[#0B1A2E] p-0 text-ink backdrop:bg-sky-top/70 backdrop:backdrop-blur-sm"
      >
        {dialogOpen && (
          <div className="p-8">
            <p className="font-mono text-sm text-gold-glow">{heroUi.formula}</p>
            <h2 id="dickson-caught" className="mt-3 text-[34px] leading-tight text-ink">
              {dickson.caughtTitle}
            </h2>
            <ol className="mt-6 space-y-5">
              {dickson.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-mono text-sm text-gold-glow tabular">0{i + 1}</span>
                  <div>
                    <h3 className="text-lg text-ink">{step.title}</h3>
                    <p className="mt-1 text-ink-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex gap-3">
              {slides && (
                <a
                  href={slides.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-gold-glow px-5 py-2.5 font-semibold text-sky-top"
                >
                  {heroUi.viewSlides}
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-full border border-card-border px-5 py-2.5 text-ink-muted hover:text-ink"
              >
                {heroUi.close}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

/** Rotating fact line: typed with a cursor, every 3.5 s, paused on hover/focus (8.1). */
function RotatingFacts({ facts, reduced }: { facts: string[]; reduced: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const fact = facts[index];

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % facts.length), FACT_INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, facts.length]);

  return (
    <p
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="mt-5 min-h-[3.2em] font-mono xl:min-h-[1.6em] text-[15px] text-kf-blue lg:text-[17px]"
    >
      <span aria-hidden>
        {reduced ? fact : <Typed key={index} text={fact} />}
        <span className="ml-0.5 inline-block w-[0.6ch] animate-pulse bg-kf-blue/80 motion-reduce:animate-none">
          &nbsp;
        </span>
      </span>
      {/* Announced once per change, not per keystroke. */}
      <span className="sr-only" aria-live="polite">
        {fact}
      </span>
    </p>
  );
}

/** Types `text` out once; remount (via key) to type the next one. */
function Typed({ text }: { text: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c + 1 >= text.length) window.clearInterval(id);
        return c + 1;
      });
    }, TYPE_MS);
    return () => window.clearInterval(id);
  }, [text]);
  return <>{text.slice(0, count)}</>;
}

const GITHUB_ICON = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LINKEDIN_ICON = (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
    <rect x="2" y="2" width="20" height="20" rx="4.5" fill="currentColor" />
    <rect x="6" y="10" width="2.6" height="8" rx="0.6" fill="#070D1C" />
    <circle cx="7.3" cy="6.9" r="1.55" fill="#070D1C" />
    <path
      d="M10.8 10h2.5v1.2c.5-.8 1.5-1.4 2.8-1.4 2.2 0 3.1 1.4 3.1 3.6V18h-2.6v-4.1c0-1.1-.4-1.8-1.4-1.8s-1.8.8-1.8 2V18h-2.6z"
      fill="#070D1C"
    />
  </svg>
);

const EMAIL_ICON = (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden
  >
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
