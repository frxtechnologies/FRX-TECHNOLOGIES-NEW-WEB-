import type { ServiceSlug } from "@/lib/services";

/**
 * A tiny visual for each service: one 64×44 drawing that says what the service is at a glance, with one
 * small motion (a packet moving, bars growing, a cursor sliding). The same drawing is used small in the
 * selector and large in the preview cards. Motion is CSS only and runs only while its holder is "live"
 * (selected or hovered) — see service-mini.css — so nine of them cost nothing at rest.
 */
const BLUE = "#2f6beb";
const NAVY = "#14213d";
const SOFT = "#c9d8fb";
const PALE = "#e8effd";

const Frame = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 64 44" className="smini" aria-hidden="true" focusable="false">
    <rect x="0.5" y="0.5" width="63" height="43" rx="7" fill="#fff" stroke={SOFT} />
    {children}
  </svg>
);

const DRAWINGS: Record<ServiceSlug, React.ReactNode> = {
  // interconnected modules
  "software-development": (
    <Frame>
      <path d="M22 14h20M20 18l9 12M44 18l-9 12" fill="none" stroke={SOFT} strokeWidth="1.6" />
      <path className="sm-flow" d="M22 14h20M20 18l9 12M44 18l-9 12" fill="none" stroke={BLUE} strokeWidth="1.6" strokeDasharray="3 14" strokeLinecap="round" />
      <rect x="9" y="8" width="13" height="12" rx="3" fill={BLUE} />
      <rect className="sm-pop" x="42" y="8" width="13" height="12" rx="3" fill={NAVY} />
      <rect x="25.500" y="28" width="13" height="11" rx="3" fill={PALE} stroke={BLUE} strokeWidth="1.4" />
      <path d="M13 12.500h5M13 15.500h3M46 12.500h5M46 15.500h3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    </Frame>
  ),
  // a workflow with nodes and an intelligent step
  "ai-automation": (
    <Frame>
      <path d="M13 22h12M39 22h12" fill="none" stroke={SOFT} strokeWidth="2" />
      <path className="sm-flow" d="M13 22h12M39 22h12" fill="none" stroke={BLUE} strokeWidth="2.4" strokeDasharray="3 9" strokeLinecap="round" />
      <circle cx="11" cy="22" r="4.500" fill={PALE} stroke={BLUE} strokeWidth="1.5" />
      <rect x="25" y="15" width="14" height="14" rx="4.500" fill={BLUE} />
      <path className="sm-spark" d="M32 17.500l1.300 3.200 3.200 1.300-3.200 1.300-1.300 3.200-1.300-3.200-3.200-1.300 3.200-1.300z" fill="#fff" />
      <circle cx="53" cy="22" r="4.500" fill={NAVY} />
      <path d="M51 22l1.500 1.500 2.700-3" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
    </Frame>
  ),
  // a browser window
  "web-development": (
    <Frame>
      <path d="M1 12h62" stroke={SOFT} />
      <circle cx="7" cy="7" r="1.700" fill={BLUE} />
      <circle cx="13" cy="7" r="1.700" fill={SOFT} />
      <circle cx="19" cy="7" r="1.700" fill={SOFT} />
      <rect x="26" y="4.800" width="30" height="4.400" rx="2.200" fill={PALE} />
      <g className="sm-rise">
        <rect x="7" y="17" width="28" height="4" rx="2" fill={NAVY} />
        <rect x="7" y="24" width="22" height="2.600" rx="1.300" fill={SOFT} />
        <rect x="7" y="31" width="14" height="6" rx="3" fill={BLUE} />
      </g>
      <rect className="sm-pop" x="40" y="17" width="17" height="20" rx="4" fill={PALE} stroke={BLUE} strokeWidth="1.2" />
    </Frame>
  ),
  // a phone with rows sliding in
  "mobile-app-development": (
    <Frame>
      <rect x="22" y="4" width="20" height="36" rx="5" fill={NAVY} />
      <rect x="24" y="7" width="16" height="30" rx="2.500" fill="#fff" />
      <rect x="28.500" y="5" width="7" height="1.600" rx="0.800" fill={SOFT} />
      <g className="sm-rise">
        <rect x="26" y="10" width="12" height="6" rx="2" fill={BLUE} />
        <rect x="26" y="19" width="12" height="3.500" rx="1.700" fill={SOFT} />
        <rect x="26" y="24.500" width="12" height="3.500" rx="1.700" fill={SOFT} />
        <rect x="26" y="30" width="8" height="3.500" rx="1.700" fill={PALE} />
      </g>
      <circle className="sm-pop" cx="48" cy="13" r="5" fill={BLUE} />
      <path d="M46 13l1.500 1.500 2.600-2.800" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
    </Frame>
  ),
  // a SaaS app: sidebar and growing bars
  "web-applications-saas": (
    <Frame>
      <rect x="5" y="6" width="13" height="32" rx="3" fill={NAVY} />
      <path d="M8.500 12h6M8.500 17h6M8.500 22h4" stroke={SOFT} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="22" y="6" width="37" height="8" rx="3" fill={PALE} />
      <circle cx="53" cy="10" r="2.200" fill={BLUE} />
      <rect className="sm-bar" x="24" y="27" width="7" height="11" rx="2" fill={SOFT} />
      <rect className="sm-bar" x="35" y="22" width="7" height="16" rx="2" fill={BLUE} />
      <rect className="sm-bar" x="46" y="18" width="7" height="20" rx="2" fill={NAVY} />
    </Frame>
  ),
  // organised data cards (a pipeline board)
  "business-systems-crm": (
    <Frame>
      {[6, 24.500, 43].map((x) => (
        <g key={x}>
          <rect x={x} y="6" width="15" height="32" rx="3" fill={PALE} />
          <rect x={x + 2.500} y="9" width="7" height="2" rx="1" fill={BLUE} />
        </g>
      ))}
      <rect x="8" y="14" width="11" height="8" rx="2" fill="#fff" stroke={SOFT} />
      <rect x="8" y="25" width="11" height="8" rx="2" fill="#fff" stroke={SOFT} />
      <rect x="45" y="14" width="11" height="8" rx="2" fill={NAVY} />
      <rect className="sm-move" x="26.500" y="14" width="11" height="8" rx="2" fill={BLUE} />
    </Frame>
  ),
  // a conversation with typing dots
  "ai-assistants-chatbots": (
    <Frame>
      <path d="M7 8h30a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H13l-6 4z" fill={PALE} />
      <path d="M13 13h20M13 17h12" stroke={NAVY} strokeWidth="1.700" strokeLinecap="round" />
      <path d="M57 23H30a4 4 0 0 0-4 4v5a4 4 0 0 0 4 4h21l6 4z" fill={BLUE} />
      {[35, 41.500, 48].map((x, i) => (
        <circle key={x} className="sm-dot" style={{ animationDelay: `${i * 0.18}s` }} cx={x} cy="29.500" r="1.900" fill="#fff" />
      ))}
    </Frame>
  ),
  // design canvas with a selection and a cursor
  "ui-ux": (
    <Frame>
      <rect x="7" y="7" width="26" height="14" rx="3" fill={PALE} />
      <rect x="7" y="25" width="12" height="12" rx="6" fill={BLUE} />
      <rect x="23" y="27" width="18" height="8" rx="4" fill={NAVY} />
      <rect x="37" y="7" width="20" height="14" rx="3" fill="none" stroke={BLUE} strokeWidth="1.300" strokeDasharray="3 2.500" />
      {[
        [37, 7],
        [57, 7],
        [37, 21],
        [57, 21],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 1.600} y={y - 1.600} width="3.200" height="3.200" fill="#fff" stroke={BLUE} strokeWidth="1" />
      ))}
      <path className="sm-cursor" d="M47 24l9 7-4.500.5 2.300 4.800-2.600 1.200-2.200-4.800-3 3z" fill={NAVY} stroke="#fff" strokeWidth="1" />
    </Frame>
  ),
  // a trend line drawing itself
  "data-analytics-bi": (
    <Frame>
      <path d="M7 36h50M7 27h50M7 18h50" stroke={PALE} strokeWidth="1.200" />
      <path className="sm-draw" pathLength="1" d="M8 33l10-7 8 4 11-13 8 6 11-13" fill="none" stroke={BLUE} strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="sm-pop" cx="56" cy="10" r="3.600" fill={NAVY} />
      <rect x="8" y="6" width="15" height="4" rx="2" fill={SOFT} />
    </Frame>
  ),
};

export function ServiceMini({ slug }: { slug: ServiceSlug }) {
  return <>{DRAWINGS[slug]}</>;
}
