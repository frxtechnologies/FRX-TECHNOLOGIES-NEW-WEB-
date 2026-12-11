/**
 * Illustrations for the five "How we build" stages: product-style interface drawings in one consistent
 * system (white surfaces, hairline borders, FRX blue, navy), so the section reads as one process rather
 * than five unrelated pictures. Original SVG, 480×320.
 *
 * Motion classes (see how-we-build.css) — all CSS, started when the stage scrolls into view:
 *   hw-pop   rises into place      hw-draw  a line draws itself     (both once, staggered with --d)
 *   hw-flow  data travels a line   hw-beat  a soft pulse            (loop, only while on screen)
 */
const BLUE = "#2f6beb";
const NAVY = "#14213d";
const LINE = "#d5e0f7";
const PALE = "#eef3fe";
const SOFT = "#b9ccf8";
const MUTE = "#8b99b5";

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
const FONT: React.CSSProperties = { fontFamily: "var(--fx-font-body)" };

function Art({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 480 320" className="fxhw-svg" role="img" aria-label={label} focusable="false">
      {children}
    </svg>
  );
}

function Card({ x, y, w, h, fill = "#fff", stroke = LINE, r = 12 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; r?: number }) {
  return (
    <>
      <rect x={x} y={y + 5} width={w} height={h} rx={r} fill={NAVY} opacity="0.06" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
    </>
  );
}

const Text = ({ x, y, children, size = 13, weight = 600, fill = NAVY, anchor }: { x: number; y: number; children: React.ReactNode; size?: number; weight?: number; fill?: string; anchor?: "middle" | "end" }) => (
  <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} style={FONT}>
    {children}
  </text>
);

/** 1 — Build around the problem: friction points are gathered and become one clear requirement. */
function Discovery() {
  const notes = [
    { y: 40, t: "Typed in three places" },
    { y: 128, t: "Enquiries get lost" },
    { y: 216, t: "Reports take days" },
  ];
  return (
    <Art label="Everyday problems in a business being traced into one clear requirement">
      {notes.map((n, i) => (
        <g key={n.t} className="hw-pop" style={d(i * 0.12)}>
          <Card x={20} y={n.y} w={168} h={60} />
          <circle cx={42} cy={n.y + 30} r="9" fill={PALE} stroke={BLUE} strokeWidth="1.5" />
          <path d={`M42 ${n.y + 25}v6M42 ${n.y + 34.5}v.5`} stroke={BLUE} strokeWidth="2" strokeLinecap="round" />
          <Text x={60} y={n.y + 28} size={12.5}>{n.t}</Text>
          <rect x={60} y={n.y + 37} width={86 - i * 12} height="5" rx="2.5" fill={LINE} />
        </g>
      ))}
      {[70, 158, 246].map((y, i) => (
        <g key={y}>
          <path className="hw-draw" style={d(0.45 + i * 0.08)} pathLength="1" d={`M188 ${y}C232 ${y} 232 160 278 160`} fill="none" stroke={SOFT} strokeWidth="2" />
          <path className="hw-flow" style={d(i * 0.35)} d={`M188 ${y}C232 ${y} 232 160 278 160`} fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <g className="hw-pop" style={d(0.8)}>
        <Card x={278} y={78} w={182} h={164} stroke={BLUE} r={14} />
        <rect x={278} y={78} width={182} height={40} rx={14} fill={BLUE} />
        <rect x={278} y={104} width={182} height={14} fill={BLUE} />
        <Text x={296} y={103} fill="#fff" size={13.5} weight={700}>The real requirement</Text>
        {["Who uses it", "What slows them", "What success is"].map((t, i) => (
          <g key={t} className="hw-pop" style={d(1.05 + i * 0.16)}>
            <circle cx={304} cy={146 + i * 32} r="9" fill={PALE} />
            <path d={`M299.5 ${146 + i * 32}l3.2 3.2 5.6-6.2`} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <Text x={322} y={150.5 + i * 32} size={12.5}>{t}</Text>
          </g>
        ))}
      </g>
    </Art>
  );
}

/** 2 — Keep systems useful: what people use is kept and strengthened; what nobody opens goes. */
function Useful() {
  const rows = [
    { t: "Orders", w: 190, keep: true },
    { t: "Customer records", w: 164, keep: true },
    { t: "Daily summary", w: 132, keep: true },
    { t: "Colour themes", w: 30, keep: false },
    { t: "Export to fax", w: 16, keep: false },
  ];
  return (
    <Art label="A feature list ranked by how much it is used; unused features are removed">
      <g className="hw-pop">
        <Card x={20} y={22} w={440} h={276} r={16} />
        <Text x={40} y={52} size={14} weight={700}>What your team actually uses</Text>
        <circle cx={420} cy={47} r="4" fill={BLUE} className="hw-beat" />
        <circle cx={434} cy={47} r="4" fill={SOFT} />
        <path d="M20 68h440" stroke={LINE} strokeWidth="1.5" />
      </g>
      {rows.map((r, i) => {
        const y = 86 + i * 42;
        return (
          <g key={r.t} className="hw-pop" style={d(0.18 + i * 0.12)} opacity={r.keep ? 1 : 0.62}>
            <Text x={40} y={y + 15} size={12.5} fill={r.keep ? NAVY : MUTE}>{r.t}</Text>
            <rect x={172} y={y + 5} width={200} height="12" rx="6" fill={PALE} />
            <rect className="hw-grow" style={d(0.45 + i * 0.12)} x={172} y={y + 5} width={r.w} height="12" rx="6" fill={r.keep ? BLUE : SOFT} />
            {r.keep ? (
              <g>
                <rect x={388} y={y} width={54} height="22" rx="11" fill={PALE} />
                <Text x={415} y={y + 15} size={11} fill={BLUE} weight={700} anchor="middle">Keep</Text>
              </g>
            ) : (
              <g>
                <rect x={388} y={y} width={54} height="22" rx="11" fill="none" stroke={SOFT} strokeDasharray="4 3" />
                <Text x={415} y={y + 15} size={11} fill={MUTE} weight={700} anchor="middle">Cut</Text>
                <path className="hw-draw" style={d(1.1 + i * 0.1)} pathLength="1" d={`M40 ${y + 11}h96`} stroke={MUTE} strokeWidth="1.6" />
              </g>
            )}
          </g>
        );
      })}
    </Art>
  );
}

/** 3 — Design intentionally: a wireframe becomes a finished interface built from a few decisions. */
function Design() {
  return (
    <Art label="A rough wireframe becoming a finished interface, using a defined set of colours and type">
      <g className="hw-pop">
        <Card x={18} y={30} w={176} h={226} />
        <g fill="none" stroke={SOFT} strokeWidth="1.8" strokeDasharray="5 5">
          <rect x="34" y="48" width="144" height="22" rx="6" />
          <rect x="34" y="82" width="144" height="70" rx="8" />
          <rect x="34" y="164" width="66" height="42" rx="8" />
          <rect x="112" y="164" width="66" height="42" rx="8" />
          <rect x="34" y="218" width="144" height="22" rx="11" />
          <path d="M34 82l144 70M178 82L34 152" />
        </g>
        <Text x={106} y={280} size={12} fill={MUTE} anchor="middle">Structure</Text>
      </g>
      <path className="hw-draw" style={d(0.45)} pathLength="1" d="M204 143h40m-10-9 10 9-10 9" fill="none" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="hw-pop" style={d(0.7)}>
        <Card x={254} y={30} w={176} h={226} stroke={BLUE} />
        <rect x="270" y="48" width="86" height="10" rx="5" fill={NAVY} />
        <circle cx="405" cy="53" r="9" fill={SOFT} />
        <rect x="270" y="76" width="144" height="76" rx="10" fill={BLUE} />
        <path className="hw-draw" style={d(1.2)} pathLength="1" d="M284 134l24-18 22 9 26-30 22 13 24-18" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {[270, 348].map((x, i) => (
          <g key={x} className="hw-pop" style={d(1.0 + i * 0.12)}>
            <rect x={x} y="164" width="66" height="42" rx="9" fill={PALE} />
            <rect x={x + 10} y="175" width="30" height="6" rx="3" fill={BLUE} />
            <rect x={x + 10} y="188" width="44" height="6" rx="3" fill={SOFT} />
          </g>
        ))}
        <rect className="hw-pop" style={d(1.3)} x="270" y="218" width="144" height="24" rx="12" fill={NAVY} />
        <Text x={342} y={234} size={11} fill="#fff" weight={700} anchor="middle">Continue</Text>
        <Text x={342} y={280} size={12} fill={BLUE} weight={700} anchor="middle">Finished interface</Text>
      </g>
      <g className="hw-pop" style={d(1.45)}>
        {[BLUE, NAVY, SOFT, PALE].map((c, i) => (
          <circle key={c} cx={452} cy={58 + i * 28} r="9" fill={c} stroke={LINE} strokeWidth="1.5" />
        ))}
        <Text x={452} y={190} size={17} weight={800} anchor="middle">Aa</Text>
      </g>
      <path className="hw-beat" d="M398 214l18 14-9 1.200 4.600 9.400-5 2.400-4.500-9.600-6 6z" fill={NAVY} stroke="#fff" strokeWidth="1.6" />
    </Art>
  );
}

/** 4 — Automate intelligently: routine work flows through on its own; judgement calls reach a person. */
function Automate() {
  const paths = ["M112 160H158", "M254 140C290 118 290 82 322 82", "M254 180C290 202 290 238 322 238"];
  return (
    <Art label="A workflow: new work arrives, AI sorts it, routine items complete automatically and the rest go to a person">
      {paths.map((p, i) => (
        <g key={p}>
          <path className="hw-draw" style={d(0.35 + i * 0.12)} pathLength="1" d={p} fill="none" stroke={SOFT} strokeWidth="2.2" />
          <path className="hw-flow" style={d(i * 0.5)} d={p} fill="none" stroke={BLUE} strokeWidth="3.4" strokeLinecap="round" />
        </g>
      ))}
      <g className="hw-pop">
        <Card x={20} y={128} w={92} h={64} />
        <path d="M54 143l-9 15h9l-4 13 15-18h-9l5-10z" fill={BLUE} />
        <Text x={66} y={184} size={11} fill={MUTE} anchor="middle">New request</Text>
      </g>
      <g className="hw-pop" style={d(0.2)}>
        <rect x="158" y="112" width="96" height="96" rx="24" fill={BLUE} />
        <rect x="158" y="112" width="96" height="96" rx="24" fill="none" stroke={BLUE} strokeWidth="8" opacity="0.18" className="hw-beat" />
        <path d="M206 134l6.5 16.500 16.500 6.500-16.500 6.500-6.500 16.500-6.500-16.500-16.500-6.500 16.500-6.500z" fill="#fff" />
        <Text x={206} y={198} size={11} fill="#fff" weight={700} anchor="middle">AI sorts it</Text>
      </g>
      <g className="hw-pop" style={d(0.75)}>
        <Card x={322} y={50} w={138} h={64} />
        <circle cx={348} cy={82} r="13" fill={BLUE} />
        <path d="M342 82l4.500 4.500 8-9" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
        <Text x={370} y={78} size={12}>Routine</Text>
        <Text x={370} y={95} size={11} fill={MUTE}>done for you</Text>
      </g>
      <g className="hw-pop" style={d(0.95)}>
        <Card x={322} y={206} w={138} h={64} stroke={BLUE} />
        <circle cx={348} cy={230} r="7.500" fill={NAVY} />
        <path d="M335 253c0-8 6-12 13-12s13 4 13 12" fill={NAVY} />
        <Text x={370} y={234} size={12}>Judgement</Text>
        <Text x={370} y={251} size={11} fill={MUTE}>your team</Text>
      </g>
    </Art>
  );
}

/** 5 — Engineer for growth: new parts plug into the same foundation as demand rises. */
function Growth() {
  const modules = [
    { x: 36, y: 150, t: "Accounts", on: 0 },
    { x: 142, y: 150, t: "Orders", on: 0.15 },
    { x: 248, y: 150, t: "Reports", on: 0.3 },
    { x: 354, y: 150, t: "Next", on: 0.75, next: true },
  ];
  return (
    <Art label="One solid foundation with modules added over time while performance keeps rising">
      <path className="hw-draw" style={d(0.5)} pathLength="1" d="M36 118C110 114 160 100 232 82S372 46 444 28" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      <circle className="hw-beat" cx={444} cy={28} r="7" fill={BLUE} />
      <Text x={36} y={40} size={12} fill={MUTE}>Demand</Text>
      {modules.map((m) => (
        <g key={m.t} className="hw-pop" style={d(0.2 + m.on)}>
          <path d={`M${m.x + 45} 216v26`} stroke={SOFT} strokeWidth="2" />
          <path className="hw-flow" style={d(m.on)} d={`M${m.x + 45} 242v-26`} stroke={BLUE} strokeWidth="3.400" strokeLinecap="round" />
          {m.next ? (
            <>
              <rect x={m.x} y={m.y} width="90" height="66" rx="12" fill={PALE} stroke={BLUE} strokeWidth="1.600" strokeDasharray="6 5" />
              <path d={`M${m.x + 45} ${m.y + 17}v18M${m.x + 36} ${m.y + 26}h18`} stroke={BLUE} strokeWidth="2.600" strokeLinecap="round" />
              <Text x={m.x + 45} y={m.y + 54} size={11.5} fill={BLUE} weight={700} anchor="middle">{m.t}</Text>
            </>
          ) : (
            <>
              <Card x={m.x} y={m.y} w={90} h={66} />
              <rect x={m.x + 14} y={m.y + 13} width="24" height="16" rx="5" fill={BLUE} />
              <rect x={m.x + 44} y={m.y + 15} width="32" height="4" rx="2" fill={LINE} />
              <rect x={m.x + 44} y={m.y + 23} width="22" height="4" rx="2" fill={LINE} />
              <Text x={m.x + 45} y={m.y + 52} size={11.5} anchor="middle">{m.t}</Text>
            </>
          )}
        </g>
      ))}
      <g className="hw-pop" style={d(0.1)}>
        <rect x="26" y="242" width="428" height="48" rx="14" fill={NAVY} />
        <Text x={240} y={271} size={13} fill="#fff" weight={700} anchor="middle">One solid foundation: data, security, deployment</Text>
      </g>
    </Art>
  );
}

export const STAGE_ART = [Discovery, Useful, Design, Automate, Growth];

/** Short labels shown with each stage (they cycle if the owner adds more principles). */
export const STAGE_META = [
  { phase: "Discover", tags: ["Your workflow", "Your users", "The bottleneck"] },
  { phase: "Prioritise", tags: ["Real usage", "Fewer features", "Clear value"] },
  { phase: "Design", tags: ["Structure first", "Every state", "One system"] },
  { phase: "Automate", tags: ["Triggers", "AI assistance", "Human review"] },
  { phase: "Scale", tags: ["Modular", "Secure", "Ready for more"] },
];
