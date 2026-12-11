"use client";

import { useState } from "react";

const LAYERS = [
  {
    key: "interfaces",
    name: "Interfaces",
    what: "What your customers and team touch: a website, a mobile app and an admin dashboard.",
    parts: ["Web app", "Mobile app", "Admin dashboard"],
  },
  {
    key: "api",
    name: "APIs",
    what: "One doorway between every screen and the system, so nothing keeps its own private copy of the truth.",
    parts: ["One secure API", "Integrations"],
  },
  {
    key: "backend",
    name: "Backend",
    what: "The rules of your business: who can do what, what happens next, and what gets sent to whom.",
    parts: ["Sign-in & roles", "Business logic", "Notifications"],
  },
  {
    key: "data",
    name: "Database",
    what: "Every order, customer and record in one place, backed up and ready to report on.",
    parts: ["Customers", "Orders", "Reports"],
  },
] as const;

/**
 * Graphic 2 — a connected software ecosystem, drawn as the layers it really has, stacked and wired together,
 * with data pulsing down the connections. Select a layer (tap, click, hover or keyboard) to read what it does.
 */
export function EcosystemGraphic() {
  const [on, setOn] = useState(0);
  return (
    <div className="geco">
      <div className="geco-stack">
        {LAYERS.map((l, i) => (
          <div key={l.key} className="geco-slot" style={{ "--d": `${i * 0.12}s` } as React.CSSProperties}>
            {i > 0 && (
              <span className="geco-link" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
            <button type="button" className="geco-layer" data-layer={l.key} aria-pressed={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
              <span className="geco-name">{l.name}</span>
              <span className="geco-parts">
                {l.parts.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </span>
            </button>
          </div>
        ))}
      </div>
      <p className="geco-what" aria-live="polite" key={on}>
        <b>{LAYERS[on].name}.</b> {LAYERS[on].what}
      </p>
    </div>
  );
}
