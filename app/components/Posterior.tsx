import type { ReactNode } from "react";

type Point = [number, number];
export type Contour = { c95: Point[]; c68: Point[] };
export type Layer = { name: string; contour: Contour; look: "filled" | "dashed" | "faint" };
type Axis = { min: number; max: number; ticks: number[]; label: ReactNode };
type Props = { x: Axis; y: Axis; truth: Point; layers: Layer[]; label: string };

const SIZE = 400;

/** Closed curve through the midpoints of the sampled points, which keeps it smooth at any size. */
function path(points: Point[], x: Axis, y: Axis) {
  const p = points.map(([a, b]) => [
    (SIZE * (a - x.min)) / (x.max - x.min),
    SIZE * (1 - (b - y.min) / (y.max - y.min)),
  ]);
  const mid = (i: number) => {
    const [a, b] = [p[i % p.length], p[(i + 1) % p.length]];
    return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  };
  return `M${mid(p.length - 1)}${p.map((q, i) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${mid(i)}`).join("")}Z`;
}

/** Straight blend between two contours sampled the same way. */
export function blend(a: Contour, b: Contour, t: number): Contour {
  const mix = (p: Point[], q: Point[]) =>
    p.map(([u, v], i): Point => [u + t * (q[i][0] - u), v + t * (q[i][1] - v)]);
  return { c95: mix(a.c95, b.c95), c68: mix(a.c68, b.c68) };
}

/** 68% and 95% contours of two cosmological parameters, with the true values as a cross. */
export default function Posterior({ x, y, truth, layers, label }: Props) {
  const tx = (100 * (truth[0] - x.min)) / (x.max - x.min);
  const ty = 100 * (1 - (truth[1] - y.min) / (y.max - y.min));
  return (
    <div className="posterior">
      <div className="posterior-plot">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={label}>
          <line className="truth" x1={tx * 4} x2={tx * 4} y1={0} y2={SIZE} />
          <line className="truth" x1={0} x2={SIZE} y1={ty * 4} y2={ty * 4} />
          {layers.map((l) => (
            <g key={l.name} className={`contour ${l.look}`}>
              <path className="c95" d={path(l.contour.c95, x, y)} />
              <path className="c68" d={path(l.contour.c68, x, y)} />
            </g>
          ))}
          <circle className="truth-dot" cx={tx * 4} cy={ty * 4} r={4.5} />
        </svg>
        <ul className="posterior-key">
          {layers.map((l) => (
            <li key={l.name}><span className={`swatch ${l.look}`} />{l.name}</li>
          ))}
          <li><span className="swatch dot" />True value</li>
        </ul>
        {x.ticks.map((t) => (
          <span className="tick tick-x" key={t} style={{ left: `${(100 * (t - x.min)) / (x.max - x.min)}%` }}>{t}</span>
        ))}
        {y.ticks.map((t) => (
          <span className="tick tick-y" key={t} style={{ top: `${100 * (1 - (t - y.min) / (y.max - y.min))}%` }}>
            {t.toFixed(1).replace("-", "−")}
          </span>
        ))}
        <span className="axis-y">{y.label}</span>
      </div>
      <span className="axis-x">{x.label}</span>
    </div>
  );
}
