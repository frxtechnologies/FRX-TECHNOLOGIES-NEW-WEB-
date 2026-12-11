"use client";

import { useState } from "react";

const ICONS = {
  form: <path d="M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4" />,
  chat: <path d="M4 5h16v11H10l-5 4v-4H4z" />,
  sheet: <path d="M5 4h14v16H5zM5 9.500h14M5 15h14M11 9.500V20" />,
  crm: <path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM5 20c0-3.600 3-5.500 7-5.500s7 1.900 7 5.500" />,
  bell: <path d="M7 16v-5a5 5 0 0 1 10 0v5l1.500 2h-13zM10.500 21h3" />,
  report: <path d="M5 20V11M12 20V4M19 20v-6" />,
} as const;

function Icon({ k }: { k: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[k]}
    </svg>
  );
}

/** Three everyday inputs and what the automation does with each. Examples of the kind of workflow, not client claims. */
const ROUTES = [
  { from: "Website enquiry", fromIcon: "form", to: "Saved to your CRM", toIcon: "crm", story: "A form is filled in. The details are read, the customer record is created, and nobody types it twice." },
  { from: "WhatsApp message", fromIcon: "chat", to: "Right person notified", toIcon: "bell", story: "A message arrives. It is understood and sorted, answered if it is routine, and passed to a person if it is not." },
  { from: "Daily spreadsheet", fromIcon: "sheet", to: "Report delivered", toIcon: "report", story: "New rows come in. The numbers are checked and combined, and the report is waiting before anyone asks for it." },
] as const;

/**
 * Graphic 1 — intelligent automation: inputs on the left, one decision core, outcomes on the right, with data
 * moving along the connections. Choosing an input (tap, click or keyboard) lights its whole route and tells
 * its story underneath. On phones the same three columns stack top to bottom.
 */
export function AutomationGraphic() {
  const [on, setOn] = useState(0);
  const y = [50, 150, 250];

  return (
    <div className="gauto">
      <div className="gauto-board">
        <ul className="gauto-col" aria-label="Where work comes from">
          {ROUTES.map((r, i) => (
            <li key={r.from} style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}>
              <button type="button" className="gauto-node" aria-pressed={on === i} onClick={() => setOn(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                <span className="gauto-ic">
                  <Icon k={r.fromIcon} />
                </span>
                {r.from}
              </button>
            </li>
          ))}
        </ul>

        <svg className="gauto-wires" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          {y.map((v, i) => (
            <g key={v} data-on={on === i}>
              <path className="gauto-wire" d={`M0 ${v}C55 ${v} 45 150 100 150`} />
              <path className="gauto-packet" pathLength="100" d={`M0 ${v}C55 ${v} 45 150 100 150`} />
            </g>
          ))}
        </svg>
        <span className="gauto-down" aria-hidden="true" />

        <div className="gauto-core">
          <span className="gauto-ring" aria-hidden="true" />
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />
            <path d="M19 3.500v3M17.500 5h3M5 17.500v3M3.500 19h3" />
          </svg>
          <b>Automation</b>
          <small>reads · decides · acts</small>
        </div>

        <span className="gauto-down" aria-hidden="true" />
        <svg className="gauto-wires" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          {y.map((v, i) => (
            <g key={v} data-on={on === i}>
              <path className="gauto-wire" d={`M0 150C55 150 45 ${v} 100 ${v}`} />
              <path className="gauto-packet" pathLength="100" d={`M0 150C55 150 45 ${v} 100 ${v}`} />
            </g>
          ))}
        </svg>

        <ul className="gauto-col" aria-label="What happens automatically">
          {ROUTES.map((r, i) => (
            <li key={r.to} style={{ "--d": `${0.45 + i * 0.1}s` } as React.CSSProperties}>
              <span className="gauto-node gauto-node--out" data-on={on === i}>
                <span className="gauto-ic">
                  <Icon k={r.toIcon} />
                </span>
                {r.to}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="gauto-story" aria-live="polite" key={on}>
        <b>{ROUTES[on].from}</b> {ROUTES[on].story}
      </p>
    </div>
  );
}
