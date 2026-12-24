"use client";

import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import contours from "../lib/contours.json";
import { drawJoint, K, prepare, type Bins, type Joint } from "../lib/joint";
import Posterior, { type Contour } from "./Posterior";

const c = contours as unknown as Record<string, Contour>;

/** Two redshift bins, the plane of their pixel values, and the constraints next to a network's. */
export default function JointFigure() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const mapA = useRef<HTMLDivElement>(null);
  const mapB = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const joint = useRef<Joint | null>(null);
  const selected = useRef(6 * K + 6);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    let stopped = false, raf = 0;
    const cleanups: (() => void)[] = [];
    fetch("/research/joint-bins.json").then((r) => r.json() as Promise<Bins>).then((bins) => {
      if (stopped || !canvas.current) return;
      joint.current = prepare(bins);
      let t = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0;

      const draw = () => {
        const el = canvas.current;
        if (!el || !joint.current || !mapA.current || !mapB.current || !plane.current) return;
        const o = el.getBoundingClientRect();
        const rect = (n: HTMLElement) => {
          const r = n.getBoundingClientRect();
          return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
        };
        const css = getComputedStyle(el);
        const token = (name: string) => css.getPropertyValue(name).trim();
        drawJoint(el, {
          joint: joint.current, t, selected: selected.current,
          mapA: rect(mapA.current), mapB: rect(mapB.current), plane: rect(plane.current),
          ink: token("--ink"), color: token("--figure-color"), mark: token("--figure-mark"), hairline: token("--hairline"),
        });
      };
      redraw.current = draw;

      const resize = new ResizeObserver(draw);
      resize.observe(canvas.current);
      const theme = new MutationObserver(draw);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      cleanups.push(() => resize.disconnect(), () => theme.disconnect());

      if (t === 0 && stage.current) {
        const seen = new IntersectionObserver((entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          seen.disconnect();
          const start = performance.now();
          raf = requestAnimationFrame(function step(now) {
            t = Math.min(1, Math.max(0, (now - start) / 2200));
            draw();
            if (t < 1) raf = requestAnimationFrame(step);
          });
        }, { threshold: 0.4 });
        seen.observe(stage.current);
        cleanups.push(() => seen.disconnect());
      }
    }).catch(() => {});
    return () => { stopped = true; cancelAnimationFrame(raf); cleanups.forEach((f) => f()); };
  }, []);

  const select = (cell: number) => {
    if (cell === selected.current) return;
    selected.current = cell;
    redraw.current();
  };

  const point = (e: PointerEvent<HTMLDivElement>) => {
    const j = joint.current;
    if (!j) return;
    const inside = (n: HTMLElement | null, size: number) => {
      const r = n!.getBoundingClientRect();
      const x = Math.floor((size * (e.clientX - r.left)) / r.width), y = Math.floor((size * (e.clientY - r.top)) / r.height);
      return x >= 0 && y >= 0 && x < size && y < size ? [x, y] : null;
    };
    const p = inside(plane.current, K);
    if (p) return select((K - 1 - p[1]) * K + p[0]);
    const m = inside(mapA.current, j.n) ?? inside(mapB.current, j.n);
    if (m) select(j.cell[m[1] * j.n + m[0]]);
  };

  const key = (e: KeyboardEvent) => {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!step) return;
    e.preventDefault();
    const x = (selected.current % K) + step[0], y = Math.floor(selected.current / K) + step[1];
    if (x >= 0 && y >= 0 && x < K && y < K) select(y * K + x);
  };

  return (
    <div className="panels joint">
      <div className="joint-stage" ref={stage} onPointerMove={point} onPointerDown={point}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className="panel">
          <h4>Two redshift bins</h4>
          <div className="joint-maps">
            <div className="square" ref={mapA}><span className="lensing-tag observed">Nearer</span></div>
            <div className="square" ref={mapB}><span className="lensing-tag observed">Farther</span></div>
          </div>
        </div>
        <div className="panel">
          <h4>Their pixels, sorted by both values</h4>
          <div
            className="square plane" ref={plane} tabIndex={0} role="group" onKeyDown={key}
            aria-label="Plane of the pixel values in the two bins, divided into 10 by 10 cells. Use the arrow keys to select a cell and mark its pixels in both maps."
          >
            <span className="axis-y">Value in the farther bin</span>
          </div>
          <span className="axis-x">Value in the nearer bin</span>
        </div>
      </div>
      <div className="panel">
        <h4>The same constraints as a neural network</h4>
        <Posterior
          label="Constraints from the joint wavelet statistic and from the neural network, almost on top of each other"
          x={{ min: 0.12, max: 0.48, ticks: [0.2, 0.3, 0.4], label: <>Amount of matter, Ω<sub>m</sub></> }}
          y={{ min: 0.58, max: 1.12, ticks: [0.7, 0.8, 0.9, 1], label: <>Clumpiness of matter, σ<sub>8</sub></> }}
          truth={[0.26, 0.84]}
          layers={[
            { name: "ℓ1-norm, bins separate", contour: c.separateL1, look: "faint" },
            { name: "Joint ℓ1-norm", contour: c.jointL1, look: "filled" },
            { name: "Neural network", contour: c.network, look: "dashed" },
          ]}
        />
      </div>
    </div>
  );
}
