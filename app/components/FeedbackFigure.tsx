"use client";

import { useEffect, useRef, useState } from "react";
import contours from "../lib/contours.json";
import Posterior, { blend, type Contour } from "./Posterior";

const c = contours as unknown as Record<string, Contour>;
const SCALES = ["10′", "20′", "40′", "80′"];

/**
 * A mass map, its four wavelet scales, and the constraint they give. Feedback affects the finest
 * scale; dropping it moves the constraint back onto the true cosmology.
 */
export default function FeedbackFigure() {
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [dropped, setDropped] = useState(false);
  /** 0: all scales, 1: finest scale dropped */
  const [t, setT] = useState(0);
  const at = useRef(0);

  // Drop the scale once, shortly after the figure comes on screen.
  useEffect(() => {
    if (!root.current) return;
    let timer = 0;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      timer = window.setTimeout(() => { if (!touched.current) setDropped(true); }, 1400);
    }, { threshold: 0.5 });
    seen.observe(root.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const from = at.current, to = dropped ? 1 : 0;
    if (from === to) return;
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900;
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const s = ms ? Math.min(1, Math.max(0, (now - start) / ms)) : 1;
      at.current = from + (to - from) * (s < 0.5 ? 2 * s * s : 1 - 2 * (1 - s) ** 2);
      setT(at.current);
      if (s < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
  }, [dropped]);

  return (
    <div className={dropped ? "panels feedback dropped" : "panels feedback"} ref={root}>
      <div className="panel">
        <h4>Mass map</h4>
        <div className="square">
          <img src="/research/mass-map.jpg" alt="Simulated map of the mass in a patch of sky" loading="lazy" />
          <img className="over" src="/research/mass-map-safe.jpg" alt="" loading="lazy" />
        </div>
      </div>
      <div className="panel">
        <h4>Its wavelet scales</h4>
        <div className="square scales">
          {SCALES.map((s, i) => (
            <div className="scale" key={s}>
              <img src={`/research/scale-${i + 1}.jpg`} alt={`The map at a scale of about ${s.replace("′", " arcminutes")}`} loading="lazy" />
              <span className="lensing-tag observed">{s}</span>
            </div>
          ))}
          <button
            type="button" className="scale-switch"
            onClick={() => { touched.current = true; setDropped(!dropped); }}
          >
            <span>{dropped ? "Put it back" : "Drop this scale"}</span>
          </button>
        </div>
      </div>
      <div className="panel">
        <h4 aria-live="polite">{t > 0.5 ? "ℓ1-norm: within 0.3σ of the truth" : "ℓ1-norm: 3.6σ from the truth"}</h4>
        <Posterior
          label={t > 0.5
            ? "Constraints without the finest scale: the contours contain the true value"
            : "Constraints with all scales: the contours miss the true value"}
          x={{ min: 0.735, max: 0.935, ticks: [0.8, 0.9], label: <>Clumpiness of matter, σ<sub>8</sub></> }}
          y={{ min: -1.5, max: -0.53, ticks: [-1.2, -1, -0.8], label: <>Dark energy, w<sub>0</sub></> }}
          truth={[0.84, -1]}
          layers={[
            { name: "Power spectrum", contour: blend(c.psAllScales, c.psSafe, t), look: "faint" },
            { name: "Wavelet ℓ1-norm", contour: blend(c.l1AllScales, c.l1Safe, t), look: "filled" },
          ]}
        />
      </div>
    </div>
  );
}
