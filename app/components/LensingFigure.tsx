"use client";

import { useEffect, useRef, useState } from "react";
import { drawLensing, makeGalaxies, type Field } from "../lib/lensing";

/** Galaxy shapes on one side, the mass behind their distortion on the other, with a movable divider. */
export default function LensingFigure() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redraw = useRef<() => void>(() => {});
  const splitRef = useRef(0.5);
  const [split, setSplit] = useState(0.5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stopped = false;
    let raf = 0;
    const cleanups: (() => void)[] = [];

    const map = new Image();
    map.src = "/research/lensing-map.jpg";
    Promise.all([
      fetch("/research/lensing-field.json").then((r) => r.json() as Promise<Field>),
      map.decode(),
    ]).then(([field]) => {
      if (stopped) return;
      const galaxies = makeGalaxies(1900);
      let strength = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0;

      const draw = () => {
        const css = getComputedStyle(canvas);
        const token = (name: string) => css.getPropertyValue(name).trim();
        drawLensing(canvas, {
          field, map, galaxies, strength, split: splitRef.current,
          paper: token("--figure-paper"), ink: token("--figure-ink"), lines: token("--figure-lines"),
        });
      };
      redraw.current = draw;

      const resize = new ResizeObserver(draw);
      resize.observe(canvas);
      const theme = new MutationObserver(draw);
      theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      cleanups.push(() => resize.disconnect(), () => theme.disconnect());

      // Bend the sky once, the first time the figure is on screen.
      if (strength === 0) {
        const seen = new IntersectionObserver((entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          seen.disconnect();
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, Math.max(0, (now - start) / 1500));
            strength = 1 - (1 - t) ** 3;
            draw();
            if (t < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        }, { threshold: 0.25 });
        seen.observe(canvas);
        cleanups.push(() => seen.disconnect());
      }
    }).catch(() => {});

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((f) => f());
    };
  }, []);

  return (
    <div className="lensing">
      <canvas ref={canvasRef} aria-hidden="true" />
      <input
        type="range" min={0} max={1000} value={Math.round(split * 1000)}
        aria-label="Move the divider between the observed galaxy shapes and the inferred dark matter map"
        onChange={(e) => {
          splitRef.current = Number(e.target.value) / 1000;
          setSplit(splitRef.current);
          redraw.current();
        }}
      />
      <span className="lensing-bar" style={{ left: `${split * 100}%` }} />
      <span className="lensing-tag observed"><span className="long">What we observe: galaxy shapes</span><span className="short">Galaxy shapes</span></span>
      <span className="lensing-tag inferred"><span className="long">What we infer: dark matter</span><span className="short">Dark matter</span></span>
    </div>
  );
}
