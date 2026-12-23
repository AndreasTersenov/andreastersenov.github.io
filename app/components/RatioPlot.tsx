type Row = { label: string; value: number; err: number };

type Props = {
  rows: Row[];
  /** what a ratio of 1 stands for */
  reference: string;
  /** ends of the scale */
  min: number;
  max: number;
};

/** Dots with their uncertainty, against a reference line at 1. Every value is also printed. */
export default function RatioPlot({ rows, reference, min, max }: Props) {
  const pct = (v: number) => `${(100 * (v - min)) / (max - min)}%`;
  return (
    <div className="ratio-plot">
      <div className="ratio-row ratio-ref" aria-hidden="true">
        <span />
        <span className="ratio-track">
          <span className="ratio-ref-label" style={{ left: pct(1) }}>{reference} = 1</span>
        </span>
        <span />
      </div>
      {rows.map((r) => (
        <div className="ratio-row" key={r.label}>
          <span className="ratio-label">{r.label}</span>
          <span className="ratio-track" aria-hidden="true">
            <span className="ratio-line" style={{ left: pct(1) }} />
            <span className="ratio-err" style={{ left: pct(r.value - r.err), width: `${(200 * r.err) / (max - min)}%` }} />
            <span className="ratio-dot" style={{ left: pct(r.value) }} />
          </span>
          <span className="ratio-value">
            {r.value.toFixed(2)} <span className="ratio-pm">± {r.err.toFixed(2)}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
