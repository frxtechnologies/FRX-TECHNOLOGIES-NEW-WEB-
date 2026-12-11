"use client";

import { useState } from "react";

/** Illustrative shapes only (no figures): the point is what the view tells you, not a number we made up. */
const VIEWS = {
  Week: {
    bars: [46, 58, 52, 88, 70, 38, 28],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    line: "M0 52 20 46 40 49 60 20 80 31 100 40",
    insight: "Thursday is your busiest day. Add cover before it, not during it.",
  },
  Year: {
    bars: [32, 40, 46, 55, 66, 74, 90],
    labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    line: "M0 58 20 52 40 42 60 36 80 22 100 10",
    insight: "Demand is climbing steadily. Plan stock and staff for the next quarter now.",
  },
} as const;
type View = keyof typeof VIEWS;

const TILES = [
  { label: "Sales", spark: "M0 18 12 14 24 16 36 9 48 11 60 3", note: "trending up" },
  { label: "Response time", spark: "M0 4 12 8 24 7 36 12 48 14 60 17", note: "getting faster" },
  { label: "Stock", spark: "M0 10 12 9 24 13 36 8 48 11 60 9", note: "steady" },
];

/**
 * Graphic 3 — business intelligence: a small dashboard with live-looking panels, a chart that switches
 * between two time ranges, and the plain-language insight that is the real product of all that data.
 */
export function InsightsGraphic() {
  const [view, setView] = useState<View>("Week");
  const v = VIEWS[view];
  return (
    <figure className="gbi">
      <div className="gbi-window">
        <div className="gbi-bar">
          <span className="gbi-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <b>Operations overview</b>
          <span className="gbi-toggle" role="group" aria-label="Time range">
            {(Object.keys(VIEWS) as View[]).map((k) => (
              <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>
                {k}
              </button>
            ))}
          </span>
        </div>

        <div className="gbi-tiles">
          {TILES.map((t, i) => (
            <div key={t.label} className="gbi-tile" style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}>
              <span>{t.label}</span>
              <svg viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d={t.spark} />
              </svg>
              <small>{t.note}</small>
            </div>
          ))}
        </div>

        <div className="gbi-main">
          <div className="gbi-chart">
            <p>Orders</p>
            <div className="gbi-bars" aria-hidden="true">
              {v.bars.map((h, i) => (
                <span key={i} className="gbi-col">
                  <i style={{ "--h": h / 100, "--d": `${0.25 + i * 0.05}s` } as React.CSSProperties} data-peak={h === Math.max(...v.bars)} />
                  <small>{v.labels[i]}</small>
                </span>
              ))}
            </div>
          </div>
          <div className="gbi-side">
            <div className="gbi-trend">
              <p>Demand</p>
              <svg viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">
                <path key={view} pathLength="1" d={v.line} />
              </svg>
            </div>
            <div className="gbi-insight" aria-live="polite" key={view}>
              <span aria-hidden="true">✦</span>
              <p>{v.insight}</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Illustrative example of a dashboard view.</figcaption>
    </figure>
  );
}
