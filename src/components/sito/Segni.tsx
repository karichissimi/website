import type { CSSProperties, ReactNode } from "react";

/*
  Segni a mano del Brand Manual 01 (pag. 1.C e 1._Elementi assieme).
  Cuore, Freccia "su", Raggi, Onde, Sorriso e Cerchio sono i tracciati originali
  del PDF (lo zero pure, solo allungato all'altezza delle altre cifre); le altre cifre, la spunta e le frecce "giù" e "destra"
  sono disegnate con lo stesso tratto. Il contorno è sempre blu.
*/

type SegnoProps = {
  className?: string;
  style?: CSSProperties;
  /** Colore dentro il contorno blu. Senza, il segno è un tratto blu semplice. */
  colore?: string;
  /** Spessore del tratto, in unità del disegno. */
  tratto?: number;
};

const BLU = "var(--k-contorno, #203149)";

function Segno({
  vb,
  d,
  className,
  style,
  colore,
  tratto = 4,
}: SegnoProps & { vb: string; d: string }): ReactNode {
  return (
    <svg
      viewBox={vb}
      className={className}
      style={{ overflow: "visible", ...style }}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} stroke={BLU} strokeWidth={tratto} />
      {colore && <path d={d} stroke={colore} strokeWidth={tratto * 0.62} />}
    </svg>
  );
}

/* Tutte le cifre stanno nello stesso riquadro 64×140: non cambiano larghezza. */
const CIFRE = [
  "M31 5C31 5 1 9 8 92C15 169 62 124 61 69C60 13 38 9 28 15",
  "M13 36C22 30 31 19 37 6C35 40 35 82 38 134",
  "M9 34C10 14 24 5 37 8C54 12 57 33 47 53C37 73 19 97 8 128C24 124 41 125 59 130",
  "M11 20C21 6 47 3 51 23C54 42 37 56 25 61C44 58 60 72 57 95C54 121 27 139 8 121",
  "M41 8C32 36 20 62 6 88C24 85 43 86 60 89M44 58C42 84 43 108 45 133",
  "M54 9C42 11 29 11 17 9C16 26 14 42 11 59C28 46 55 55 56 85C57 116 29 140 8 121",
  "M47 7C24 26 7 60 9 94C11 128 43 141 55 114C64 90 47 68 29 74C18 78 11 87 9 98",
  "M8 14C24 18 42 17 58 11C44 46 32 86 25 133M19 72C29 69 40 69 50 71",
  "M50 24C42 1 14 5 14 28C14 54 56 66 57 99C58 133 12 141 9 107C7 76 51 60 51 30C51 24 49 18 45 14",
  "M55 34C49 5 16 3 11 32C7 59 31 72 45 59C53 51 56 42 55 30C57 66 52 102 35 134",
] as const;

export function Cifra({ n, tratto = 6, ...p }: SegnoProps & { n: number }) {
  return <Segno vb="0 0 66 140" d={CIFRE[Math.abs(Math.trunc(n)) % 10]} tratto={tratto} {...p} />;
}

const FRECCE = {
  su: ["0 0 93 61", "M2 58C2 58 18 32 50 30C82 28 88 2 88 2L72 8.3M91 18L88 2"],
  dx: ["0 0 104 44", "M3 25C14 12 26 10 37 20C48 31 61 33 72 26C81 21 90 20 99 22M82 6C88 12 94 17 100 22C93 27 87 33 82 40"],
  giu: ["0 0 48 112", "M27 3C12 15 9 28 21 39C34 51 37 63 28 76C23 85 22 95 24 107M6 87C13 93 19 100 24 108C29 100 36 93 43 88"],
} as const;

export function Freccia({ verso = "giu", ...p }: SegnoProps & { verso?: keyof typeof FRECCE }) {
  const [vb, d] = FRECCE[verso];
  return <Segno vb={vb} d={d} {...p} />;
}

export function Cuore(p: SegnoProps) {
  return (
    <Segno
      vb="0 0 98 100"
      d="M48.2 88C48.2 88 2.2 50 12.2 26C22.2 2 48.2 11.3 48.2 26C48.2 26 58.8 12.1 68.2 11.9C99.2 11 81.1 53 17.2 98"
      {...p}
    />
  );
}

export function Raggi(p: SegnoProps) {
  return <Segno vb="0 0 62 67" d="M44 45L2 25M32 26L9.5 3.5M60 62L50.8 2" {...p} />;
}

export function Onde(p: SegnoProps) {
  return (
    <Segno
      vb="0 0 168 168"
      d="M19 161C19 161 2 139.6 26 110.8C50 82 50 91 48 61C46 31 51 14 79 4M40 163C40 163 28.3 130 50 121C71.7 112 86 98.6 81 74.8C76 51 93 15 124 2M56 165C56 165 37 147 68 134C99 121 120 104 117 82.5C114 61 122 21.7 166 2"
      {...p}
    />
  );
}

export function Spunta(p: SegnoProps) {
  return <Segno vb="0 0 54 46" d="M4 25C10 29 16 35 20 42C27 25 37 12 50 4" {...p} />;
}

export function Sorriso(p: SegnoProps) {
  return (
    <Segno
      vb="0 0 60 56"
      d="M2 34C2 34 33 66.2 58 27M8 8.8C8 8.8 7 -.2 14 2.8C21 5.8 13.9 16.4 8 12.6M35.9 7.9C35.9 7.9 41 5.4 41.4 10.4C41.8 15.4 38 15.2 35.5 15.1C33 15 30.9 8.4 32.2 7.7"
      {...p}
    />
  );
}

/** Ovale tracciato a mano, aperto, da mettere attorno a una foto o a una parola. */
export function Cerchio(p: SegnoProps) {
  return (
    <Segno
      vb="0 0 320 204"
      d="M301 63C301 63 265.8 1.9 133.3 88.1C.9 174.3 134.4 233.4 226.6 185.7C318.8 138 298.2 83.3 278.2 71.4"
      {...p}
    />
  );
}
