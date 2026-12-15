// Cut-out photo over a flat, irregular, deliberately offset colour shape
// (Brand Manual 1.D: palette colours only, no outline).
const FOTO = {
  nonni: {
    src: "/sito/nonni.webp",
    alt: "Una coppia di nonni sorridenti, abbracciati",
    colore: "var(--k-navy)",
    macchia: "M28 168C18 92 96 44 214 46c120 2 214 30 222 116 8 92-70 172-206 178C104 345 40 262 28 168Z",
    ritaglio: "M44-40H486V190c0 84-78 124-196 126C158 319 62 286 46 196Z",
    x: 46, y: 22, w: 436, h: 290,
  },
  nipote: {
    src: "/sito/nonna-nipote.webp",
    alt: "Una nonna e la nipotina si abbracciano in cucina",
    colore: "var(--k-magenta)",
    macchia: "M22 138C20 60 110 30 206 40c104 10 236 44 232 128-4 92-104 180-214 176C112 340 26 226 22 138Z",
    ritaglio: "M36-40H486V150c-18 92-104 168-206 166C160 314 62 250 36 170Z",
    x: 44, y: 36, w: 436, h: 275,
  },
  coppia: {
    src: "/sito/coppia-divano.webp",
    alt: "Una coppia che ride sul divano",
    colore: "var(--k-verde)",
    macchia: "M54 150C70 56 190 34 300 42c112 8 190 66 186 160-4 96-120 148-250 144C108 342 40 246 54 150Z",
    ritaglio: "M16-40H462V190c-6 92-92 138-214 136C118 324 26 262 16 180Z",
    x: 18, y: 14, w: 430, h: 421.6,
  },
} as const;

export default function Foto({ chi, className = "" }: { chi: keyof typeof FOTO; className?: string }) {
  const f = FOTO[chi];
  return (
    <svg className={`st-foto ${className}`} viewBox="0 0 500 356" role="img" aria-label={f.alt}>
      <clipPath id={`foto-${chi}`}>
        <path d={f.ritaglio} />
      </clipPath>
      <path d={f.macchia} style={{ fill: f.colore }} />
      <image href={f.src} x={f.x} y={f.y} width={f.w} height={f.h} clipPath={`url(#foto-${chi})`} />
    </svg>
  );
}
