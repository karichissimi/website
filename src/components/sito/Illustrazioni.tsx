// Flat palette colours, dark-blue hand-drawn outline (Brand Manual 1.B, 1.C).
// No digits anywhere, on purpose: the site shows no figures.
const T = {
  stroke: "var(--k-contorno)",
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  fill: "none",
} as const;

const f = (c: string) => ({ fill: `var(--k-${c})` });

export function IlloLavori() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M22 108C16 52 70 20 128 24c62 4 98 42 92 92-6 48-54 70-108 68C62 182 28 156 22 108Z" style={{ fill: "var(--st-cielo)" }} />
      <g {...T}>
        <path d="M66 98l1 70 108 1-1-72" style={f("bianco")} />
        <path d="M50 104l70-56 72 55" style={f("blu")} />
        <path d="M50 104c46-2 96-1 142-1" />
        <path d="M107 168l1-42c9-2 18-2 27 0l-1 42" style={f("magenta")} />
        <path d="M80 118l18-1v18l-18 1zM146 117l18 1v18l-18-1z" style={f("verde")} />
        <path d="M196 170l-14-46" strokeWidth="11" />
        <path d="M164 122c2-10 12-17 24-18 8 0 14 3 18 7-8 1-10 5-10 10l-25 8z" style={f("crema")} />
      </g>
    </svg>
  );
}

export function IlloIncentivi() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M20 96C22 44 78 22 134 26c58 4 92 44 84 94-8 46-56 66-110 62C56 178 18 148 20 96Z" style={f("verde")} />
      <g {...T}>
        <path d="M74 36l70-2 26 28-1 108-96 1z" style={f("bianco")} />
        <path d="M144 34l1 28 25 0" style={f("crema")} />
        <path d="M91 82c18-3 36 2 60-1M91 101c20 3 40-2 60 0M91 120c12-2 22 1 34 0" />
        <path d="M176 112c19-2 33 11 34 28 1 18-13 31-31 31s-31-13-31-30c0-16 12-28 28-29Z" style={f("magenta")} />
        <path d="M164 142l11 12 20-25" strokeWidth="7" style={{ stroke: "var(--k-bianco)" }} />
      </g>
    </svg>
  );
}

export function IlloRata() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M24 92C30 40 88 18 140 26c56 8 86 48 76 98-10 44-58 62-108 58C54 178 18 144 24 92Z" style={f("blu")} />
      <g {...T}>
        <path d="M86 22c22-2 44-2 66 0 7 1 11 5 11 12l1 130c0 8-4 12-12 12-21 2-43 2-65 0-8 0-12-4-12-12l0-130c0-7 4-11 11-12Z" style={f("bianco")} />
        <path d="M109 34c8-1 13-1 21 0" />
        <path d="M91 62l57-1 1 50-58 1z" style={f("giallo")} />
        <path d="M91 77c20-2 38 1 57-1M106 54v13M134 54v13" />
        <path d="M108 95l9 8 17-18" />
        <path d="M93 132c18-2 36-2 53 0 4 6 4 14 0 20-18 2-36 2-53 0-4-6-4-14 0-20Z" style={f("verde")} />
        <path d="M108 142c8-1 16 1 24 0" />
      </g>
    </svg>
  );
}

export function IlloPrezzo() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M22 100C20 48 74 22 132 26c58 4 94 42 88 92-6 46-54 68-110 64C58 178 24 150 22 100Z" style={f("bianco")} />
      <g {...T}>
        <path d="M64 48c8-8 18-10 24-4l14 18c4 7 1 13-6 18-5 4-4 8-1 13 7 12 15 20 27 26 6 3 9 3 13-2 5-7 11-9 18-5l18 13c7 6 5 15-3 24-13 13-33 12-56-2-26-16-45-38-54-61-6-17-4-29 6-38Z" style={f("verde")} />
        <path d="M140 62l10-13c9-1 19-1 28 0l9 13 17 1 1 48-63 1-18-1-1-48z" style={f("blu")} />
        <path d="M164 72c9 0 16 7 16 15s-7 15-16 15-16-6-16-14 7-16 16-16Z" style={f("giallo")} />
      </g>
    </svg>
  );
}

export function IlloCarte() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M20 104C18 50 72 24 130 28c58 4 92 40 88 90-6 46-56 68-110 64C56 178 22 154 20 104Z" style={f("bianco")} />
      <g {...T}>
        <path d="M52 62l82-14 22 108-84 14z" style={f("blu")} />
        <path d="M72 40l84-2 2 118-86 2z" style={f("crema")} />
        <path d="M88 64c18-2 34 2 52 0M88 82c18 2 34-2 52 0" />
        <path d="M88 134c6-18 14-20 14-8s-6 16 2 8 10-12 12-4 6 6 24-2" />
        <path d="M142 128l10-28 42-62 18 12-41 62z" style={f("magenta")} />
        <path d="M182 56l18 12" />
      </g>
    </svg>
  );
}

export function IlloCantiere() {
  return (
    <svg className="st-illo" viewBox="0 0 240 200" aria-hidden="true">
      <path d="M22 98C22 46 80 22 136 28c56 6 88 44 82 92-6 46-54 66-108 62C58 178 22 150 22 98Z" style={f("bianco")} />
      <g {...T}>
        <path d="M64 128c-2-38 22-66 56-66s58 28 57 65" style={f("blu")} />
        <path d="M105 64l2-13c9-2 18-2 27 0l2 14M106 64l-4 38M135 65l4 37" style={f("verde")} />
        <path d="M46 128c48-4 100-4 148 0 5 5 4 12-1 16-48 4-98 4-146 0-5-4-5-12-1-16Z" style={f("magenta")} />
        <path d="M70 162c34 4 68 4 100 0" />
      </g>
    </svg>
  );
}

export type Vettore = "luce" | "gas" | "pellet" | "gpl";

export function IconaVettore({ tipo }: { tipo: Vettore }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g {...T}>
        {tipo === "luce" && <path d="M58 10L26 56l20 2-8 32 36-48-21-2z" style={f("giallo")} />}
        {tipo === "gas" && (
          <>
            <path d="M50 10c4 18 28 28 27 52-1 18-12 28-27 28S23 80 23 62c0-12 7-18 11-28 4 4 7 8 8 13 6-10 9-22 8-37Z" style={f("blu")} />
            <path d="M50 58c8 8 12 13 11 20-1 7-5 11-11 11s-11-4-11-11c0-7 5-11 11-20Z" style={f("verde")} />
          </>
        )}
        {tipo === "pellet" && (
          <>
            <path d="M27 24c14 4 32 4 46 0 5 20 8 42 6 64-20 3-38 3-58 0-2-22 1-44 6-64Z" style={f("magenta")} />
            <path d="M29 24c-2-5-2-9 0-13 14 3 28 3 42 0 2 4 2 8 0 13" style={f("crema")} />
            <path d="M38 54l9 5M55 50l8-6M42 73l10-3M60 66l5 9" strokeWidth="8" style={{ stroke: "var(--k-giallo)" }} />
          </>
        )}
        {tipo === "gpl" && (
          <>
            <path d="M28 40c0-12 10-17 22-17s22 5 22 17c2 14 2 30 0 44-14 4-30 4-44 0-2-14-2-30 0-44Z" style={f("verde")} />
            <path d="M42 22l-1-11c6-2 12-2 18 0l-1 11M28 54c14 3 30 3 44 0" />
          </>
        )}
      </g>
    </svg>
  );
}

export function FoglioBolletta({ tipo }: { tipo: Vettore }) {
  return (
    <svg className="st-foglio" viewBox="0 0 120 150" aria-hidden="true">
      <g {...T} strokeWidth={4}>
        <path d="M10 8l100-2 2 132-13-8-12 9-13-9-13 9-13-9-12 9-13-9-13 9z" style={f("bianco")} />
        <path d="M62 30c12-2 22 1 34-1M62 46c8 1 16-1 24 0M24 76c24-3 48 2 72-1M24 93c20 2 40-2 58 0M24 110c12-2 22 1 34 0" />
      </g>
      <svg x="18" y="18" width="38" height="44" viewBox="0 0 100 100">
        <IconaVettore tipo={tipo} />
      </svg>
    </svg>
  );
}

// Hand-drawn transition between two sections. Takes the colour of the section
// it belongs to and overlaps the one before.
export function Bordo({ colore }: { colore: string }) {
  return (
    <svg className="st-bordo" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 62C110 20 214 14 342 40s214 44 338 20S880 4 1010 22s170 48 268 40 120-30 162-36V91H0Z"
        style={{ fill: colore }}
      />
    </svg>
  );
}
