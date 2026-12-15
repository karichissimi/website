import type { LavoroId } from "./lavori";

const T = {
  stroke: "var(--k-contorno)",
  strokeWidth: 4.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
} as const;
const f = (c: string) => ({ fill: `var(--k-${c})` });

const FINESTRE = [
  [172, 176],
  [320, 176],
  [172, 252],
] as const;

export default function Casa({ attivi, descrizione }: { attivi: LavoroId[]; descrizione: string }) {
  const on = (id: LavoroId) => `st-pezzo${attivi.includes(id) ? " is-on" : ""}`;
  const gas = !attivi.includes("pdc");
  return (
    <svg className="st-casa" viewBox="0 0 600 370" role="img" aria-label={descrizione}>
      <path d="M36 214C22 108 130 34 290 34c170-2 290 70 276 180-10 88-120 124-276 124S46 296 36 214Z" style={{ fill: "var(--st-cielo)" }} />
      <g {...T}>
        <path d="M18 330c150-5 380-4 564 0" />
        {/* chimney: it smokes until the heat pump replaces the boiler */}
        <path d="M356 112l1-46c10-2 20-2 30 0l0 66" style={f("crema")} />
        <g className={`st-pezzo${gas ? " is-on" : ""}`}>
          <path d="M366 52c-8-8 6-14 0-24M382 50c-7-9 7-16 1-28" />
        </g>
        {/* walls, garage, roof */}
        <path d="M142 150c86-3 174-3 262 0l1 179c-88 2-176 2-264 0Z" style={f("bianco")} />
        <path d="M404 224l104 2 1 103-105 1z" style={f("crema")} />
        <path d="M396 224l12-19 98 1 12 20z" style={f("navy")} />
        <path d="M422 258l68-1 1 72-69 0zM422 276l68 0M422 294l68 0M422 312l68 0" />
        <path d="M118 154L166 84c70-3 142-3 212 0l50 70c-104-3-206-3-310 0Z" style={f("blu")} />
        <path d="M250 329l0-72c14-3 30-3 45 0l1 72" style={f("magenta")} />
        <path d="M284 295v2" strokeWidth="7" />
        {/* today's windows: thin frames */}
        {FINESTRE.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}l54-1 1 46-54 1z M${x + 27} ${y}v45`} strokeWidth="3" style={f("crema")} />
        ))}
        <g className={on("serr")}>
          {FINESTRE.map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <path d={`M${x - 3} ${y - 3}l60-1 1 52-61 1z`} strokeWidth="7" style={f("verde")} />
              <path d={`M${x + 27} ${y}v45M${x + 10} ${y + 22}l9-10M${x + 38} ${y + 22}l9-10`} strokeWidth="3.5" />
            </g>
          ))}
        </g>
        <g className={on("fv")}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${176 + i * 60} 140l12-40 50 0-5 40zM${205 + i * 60} 140l7-40M${182 + i * 60} 120l53 0`}
              style={f("verde")}
              strokeWidth="3.5"
            />
          ))}
          <path d="M92 50c13-1 23 9 23 21s-10 22-23 22-22-9-22-21 9-22 22-22ZM92 34v-12M55 72H42M66 46l-9-9M118 46l9-9" style={f("giallo")} />
        </g>
        <g className={on("pdc")}>
          <path d="M64 262l70-1 1 66-71 1z" style={f("verde")} />
          <path d="M92 274c12 0 20 8 20 20s-8 21-20 21-20-9-20-21 8-20 20-20Z" style={f("bianco")} />
          <path className="st-ventola" d="M92 294l-1-13M92 294l11 8M92 294l-11 7" />
          <path d="M122 276v34" />
        </g>
        <g className={on("acs")}>
          <path d="M74 246c0-12 8-16 20-16s20 4 20 16c2 26 2 54 0 80-13 3-27 3-40 0-2-26-2-54 0-80Z" style={f("verde")} />
          <path d="M84 262c6-7 13 7 20 0M84 280c6-7 13 7 20 0" />
          <path d="M114 300c10 0 16-2 27 0" />
        </g>
        <g className={on("acc")}>
          <path d="M356 250l36-1 1 58-37 1z" style={f("verde")} />
          <path d="M377 260l-10 18 11 1-8 18" />
        </g>
        <g className={on("col")}>
          <path d="M530 256c8-2 16-2 24 0 2 24 2 48 1 73h-26c-1-25-1-49 1-73Z" style={f("verde")} />
          <path d="M537 268l11 0 0 10-11 0z" style={f("bianco")} />
          <path d="M555 292c22 2 22 34 6 36" />
        </g>
      </g>
    </svg>
  );
}
