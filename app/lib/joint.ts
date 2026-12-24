/**
 * The joint plane of two redshift bins, for the figure on the home page.
 *
 * `joint-bins.json` holds one wavelet scale (about 40 arcmin) of bins 3 and 4 of the patch shown in
 * Tersenov et al. 2026b (arXiv:2611.38212), read back from the colours of that figure and given in
 * units of each map's standard deviation, times 50.
 */
export type Bins = { n: number; a: number[]; b: number[] };
export type Rect = { x: number; y: number; w: number; h: number };

export const K = 10;
const MIN = -3.2, MAX = 4.3;

/** Inferno, evenly spaced in lightness; the images in public/research use the same colours. */
const RAMP = [
  [7, 5, 26], [40, 9, 75], [85, 22, 103], [140, 39, 103], [193, 60, 79],
  [228, 103, 54], [249, 153, 31], [250, 208, 71], [252, 253, 168],
];
const unit = (v: number) => (v / 50 - MIN) / (MAX - MIN);
const cellOf = (v: number) => Math.min(K - 1, Math.max(0, Math.floor(unit(v) * K)));

export type Joint = Bins & { cell: Uint8Array; weight: number[]; maps: HTMLCanvasElement[] };

function paint(n: number, values: number[]) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!;
  const d = g.createImageData(n, n);
  const top = RAMP.length - 1;
  values.forEach((v, i) => {
    const t = Math.min(top - 0.001, Math.max(0, (0.36 + (0.15 * v) / 50) * top));
    const k = Math.floor(t);
    for (let j = 0; j < 3; j++) d.data[4 * i + j] = RAMP[k][j] + (t - k) * (RAMP[k + 1][j] - RAMP[k][j]);
    d.data[4 * i + 3] = 255;
  });
  g.putImageData(d, 0, 0);
  return c;
}

/** Sort the pixels into cells and add up their l1 weights, (|a| + |b|) / 2, as in the paper. */
export function prepare(bins: Bins): Joint {
  const cell = new Uint8Array(bins.n * bins.n);
  const weight = new Array<number>(K * K).fill(0);
  bins.a.forEach((a, i) => {
    const b = bins.b[i];
    cell[i] = cellOf(b) * K + cellOf(a);
    weight[cell[i]] += (Math.abs(a) + Math.abs(b)) / 2;
  });
  const top = Math.max(...weight);
  return { ...bins, cell, weight: weight.map((w) => w / top), maps: [paint(bins.n, bins.a), paint(bins.n, bins.b)] };
}

type Options = {
  joint: Joint; mapA: Rect; mapB: Rect; plane: Rect;
  selected: number;
  /** 0: every pixel sits on the first map, 1: every pixel is in the plane */
  t: number;
  ink: string; color: string; mark: string; hairline: string;
};

export function drawJoint(canvas: HTMLCanvasElement, o: Options) {
  const g = canvas.getContext("2d");
  const { width: w, height: h } = canvas.getBoundingClientRect();
  if (!g || !w || !h) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const { joint: j, plane: p } = o;
  const side = p.w / K;
  const shown = Math.max(0, (o.t - 0.75) / 0.25);

  // cells of the plane, shaded by the weight they hold
  g.fillStyle = o.color;
  j.weight.forEach((q, k) => {
    if (!q) return;
    g.globalAlpha = shown * (0.06 + 0.94 * q ** 0.7);
    g.fillRect(p.x + (k % K) * side, p.y + p.h - (Math.floor(k / K) + 1) * side, side, side);
  });
  g.globalAlpha = 1;
  g.strokeStyle = o.hairline;
  g.lineWidth = 1;
  g.beginPath();
  for (let k = 0; k <= K; k++) {
    g.moveTo(p.x + k * side, p.y); g.lineTo(p.x + k * side, p.y + p.h);
    g.moveTo(p.x, p.y + k * side); g.lineTo(p.x + p.w, p.y + k * side);
  }
  g.stroke();

  // the two maps, with the pixels of the selected cell marked
  [o.mapA, o.mapB].forEach((r, m) => {
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = "high";
    g.drawImage(j.maps[m], r.x, r.y, r.w, r.h);
    if (shown < 1) return;
    const s = r.w / j.n;
    g.fillStyle = o.mark;
    j.cell.forEach((c, i) => {
      if (c === o.selected) g.fillRect(r.x + (i % j.n) * s, r.y + Math.floor(i / j.n) * s, s + 0.4, s + 0.4);
    });
  });

  // pixels on their way from the first map to the plane
  if (o.t > 0 && o.t < 1) {
    g.fillStyle = o.ink;
    const s = o.mapA.w / j.n;
    for (let i = 0; i < j.a.length; i += 3) {
      const u = Math.min(1, Math.max(0, o.t * 1.5 - 0.35 * (i / j.a.length)));
      const e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2;
      const x0 = o.mapA.x + ((i % j.n) + 0.5) * s, y0 = o.mapA.y + (Math.floor(i / j.n) + 0.5) * s;
      const x1 = p.x + unit(j.a[i]) * p.w, y1 = p.y + (1 - unit(j.b[i])) * p.h;
      g.globalAlpha = 0.55 * (1 - shown);
      g.fillRect(x0 + e * (x1 - x0) - 1, y0 + e * (y1 - y0) - 1, 2, 2);
    }
    g.globalAlpha = 1;
  }

  if (shown === 1) {
    g.strokeStyle = o.mark;
    g.lineWidth = 3;
    const cx = o.selected % K, cy = Math.floor(o.selected / K);
    g.strokeRect(p.x + cx * side + 1, p.y + p.h - (cy + 1) * side + 1, side - 2, side - 2);
  }
}
