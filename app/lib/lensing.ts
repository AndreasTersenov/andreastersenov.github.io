/**
 * A mass map and the way it bends a background grid, for the figure on the home page.
 *
 * The mass comes from the reconstruction figure of Leterme et al. 2026 (arXiv:2603.22006), read
 * back from its colours, so this is an illustration and not the paper's data. `lensing-field.json`
 * holds the deflection computed from that map, scaled to a maximum of 1000.
 */
export type Field = { M: number; ax: number[]; ay: number[] };
type Frame = { ox: number; oy: number; side: number; amp: number };
type Galaxy = { u: number; v: number; r: number; angle: number; e: number };

const GRID_LINES = 26;

function sample(f: Field, a: number[], u: number, v: number) {
  const { M } = f;
  const x = Math.min(M - 1.001, Math.max(0, u * M - 0.5));
  const y = Math.min(M - 1.001, Math.max(0, v * M - 0.5));
  const i = Math.floor(x), j = Math.floor(y), s = x - i, t = y - j;
  const top = a[j * M + i] * (1 - s) + a[j * M + i + 1] * s;
  const bottom = a[(j + 1) * M + i] * (1 - s) + a[(j + 1) * M + i + 1] * s;
  return (top * (1 - t) + bottom * t) / 1000;
}

const deflection = (f: Field, u: number, v: number) => [sample(f, f.ax, u, v), sample(f, f.ay, u, v)];

function shear(f: Field, u: number, v: number) {
  const h = 1 / f.M;
  const [r, l, d, t] = [deflection(f, u + h, v), deflection(f, u - h, v), deflection(f, u, v + h), deflection(f, u, v - h)];
  return [(r[0] - l[0] - d[1] + t[1]) / 4, (r[1] - l[1] + d[0] - t[0]) / 4];
}

/** Randomly placed, randomly oriented galaxies; seeded, so the picture is the same every time. */
export function makeGalaxies(n: number): Galaxy[] {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => ({
    u: rnd(), v: rnd(), r: 1.5 + 2.5 * rnd() ** 2, angle: rnd() * Math.PI, e: 0.2 + 0.3 * rnd(),
  }));
}

function drawGrid(g: CanvasRenderingContext2D, f: Field, { ox, oy, side, amp }: Frame, color: string) {
  const steps = GRID_LINES * 5;
  g.strokeStyle = color;
  g.lineWidth = 1;
  g.beginPath();
  for (let k = -1; k <= GRID_LINES + 1; k++) {
    for (const horizontal of [false, true]) {
      for (let i = -4; i <= steps + 4; i++) {
        const u = horizontal ? i / steps : k / GRID_LINES;
        const v = horizontal ? k / GRID_LINES : i / steps;
        const [ax, ay] = deflection(f, u, v);
        const x = ox + (u + amp * ax) * side, y = oy + (v + amp * ay) * side;
        if (i === -4) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
    }
  }
  g.stroke();
}

function drawGalaxies(g: CanvasRenderingContext2D, f: Field, frame: Frame, galaxies: Galaxy[], strength: number, color: string) {
  const { ox, oy, side, amp } = frame;
  const scale = Math.min(1, 0.35 + side / 1500);
  g.fillStyle = color;
  for (const q of galaxies) {
    const [ax, ay] = deflection(f, q.u, q.v);
    const [s1, s2] = shear(f, q.u, q.v);
    const e1 = q.e * Math.cos(2 * q.angle) - 11 * strength * s1;
    const e2 = q.e * Math.sin(2 * q.angle) - 11 * strength * s2;
    const e = Math.min(0.78, Math.hypot(e1, e2));
    g.beginPath();
    g.ellipse(
      ox + (q.u + amp * ax) * side, oy + (q.v + amp * ay) * side,
      q.r * scale * (1 + e), q.r * scale * (1 - e), Math.atan2(e2, e1) / 2, 0, 2 * Math.PI,
    );
    g.fill();
  }
}

type Options = {
  field: Field; map: HTMLImageElement; galaxies: Galaxy[];
  /** divider position, 0 to 1 */
  split: number;
  /** 0 leaves the sky undistorted, 1 is the full (exaggerated) distortion */
  strength: number;
  paper: string; ink: string; lines: string;
};

export function drawLensing(canvas: HTMLCanvasElement, o: Options) {
  const g = canvas.getContext("2d");
  const { width: w, height: h } = canvas.getBoundingClientRect();
  if (!g || !w || !h) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Frame the two large masses, at about (0.33, 0.80) and (0.74, 0.58) in the map.
  const side = Math.max(w * 1.04, h * 1.3);
  const clamp = (x: number, size: number) => Math.min(0, Math.max(size - side, x));
  const frame = { side, ox: clamp(w / 2 - 0.535 * side, w), oy: clamp(h / 2 - 0.68 * side, h), amp: 0.062 * o.strength };
  const x = o.split * w;

  const half = (from: number, to: number, paint: () => void) => {
    g.save();
    g.beginPath();
    g.rect(from, 0, to - from, h);
    g.clip();
    paint();
    g.restore();
  };
  half(0, x, () => {
    g.fillStyle = o.paper;
    g.fillRect(0, 0, x, h);
    drawGrid(g, o.field, frame, o.lines);
    drawGalaxies(g, o.field, frame, o.galaxies, o.strength, o.ink);
  });
  half(x, w, () => {
    g.drawImage(o.map, frame.ox, frame.oy, side, side);
    drawGrid(g, o.field, frame, "rgba(255, 255, 255, 0.34)");
  });
}
