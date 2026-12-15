import { useId } from "react";
import "./cacatua.css";

/*
  Cacatua "fit" del Brand Manual 01: tracciati e colori letti dai vettori del PDF
  (pag. "2._Il Cacatua", ultima figura; ala che indica e occhio chiuso dalle
  pagine 2.C e 2.D). Qui la sagoma è divisa in pezzi per poterla animare in CSS.
*/

export type PosaCacatua = "fermo" | "indica" | "vola" | "becca" | "annuisce";

type CacatuaProps = {
  posa?: PosaCacatua;
  /** Solo testa e collo, tagliati netti come nel manuale. */
  soloVolto?: boolean;
  guarda?: "dx" | "sx";
  className?: string;
};

/* Piume della cresta, da dietro (1) a davanti (5). `b` chiude la base nella testa. */
const PIUME = [
  { c: "p1", d: "M909.4 387.15C894.6 389.4 877.8 376 877.24 375.57L905.38 379.58", b: "L916 384Z" },
  { c: "p2", d: "M905.38 379.58C889.34 368.29 889.24 341.06 889.24 341.06L916.06 378.31", b: "L918 388L908 388Z" },
  { c: "p3", d: "M916.06 378.31C900.6 345.44 910.9 312.09 910.9 312.09L926.72 378.67", b: "L927 390L916 388Z" },
  { c: "p4", d: "M926.72 378.67C926.72 378.67 914.75 318.95 938.08 294.95L938.2 375.76", b: "L938 392L927 390Z" },
  { c: "p5", d: "M938.2 375.76C938.2 375.76 942.68 304.07 971.19 287.09C971 288.09 958.08 356.67 946.59 402.43", b: "L938 404L934 388Z" },
] as const;

const TESTA =
  "M887.69 425.41C885.61 399.58 901.63 388.09 909.38 387.15L905.38 379.58L916.06 378.31L926.72 378.67L938.2 375.76L947 392L946.59 402.43L939.69 420.32C934 440 897 446 887.69 425.41Z";
const NUCA = "M887.69 425.41C885.61 399.58 901.63 388.09 909.38 387.15";
const CORPO =
  "M887.69 425.41C888.79 439.09 891.81 449.43 891.81 459.91C891.81 459.91 891.98 497.63 908.8 508.32C914.24 511.78 922.33 512.22 929.72 507.36C944.29 497.77 950.44 469.84 950.44 469.84C961.24 432.16 939.69 420.32 939.69 420.32";
const BECCO =
  "M948.82 418.92C948.82 418.92 945.81 416 942.21 413.79L942.26 413.65C947.83 416.69 952.53 421.42 952.53 421.42C952.53 421.42 953.87 419.44 954.13 415.29C954.69 406.33 946.59 402.43 946.59 402.43C937.96 404.57 935.29 410.86 935.88 415.29C936.35 418.87 939.45 420.94 939.45 420.94C939.45 420.94 946.55 422.63 948.82 418.92";
const OMBRA_CORPO =
  "M887.61 417.72C887.12 422.69 883.67 447.23 883.67 453.31C883.67 453.31 881.4 502.87 908.25 513.59C916.67 516.95 922.5 513.14 929.89 508.28C944.46 498.69 950.61 470.75 950.61 470.75L920 440Z";
const ALA =
  "M880.51 464.25C875.53 481.82 873.14 484.35 867.83 490.51C865.58 493.13 903.3 506.25 912.91 460.72C920.46 424.96 897.71 420.54 888.91 429.61C885.08 433.55 883.79 440.2 883.3 447.89C882.88 454.46 882.52 457.17 880.51 464.25Z";
const OMBRA_ALA =
  "M879.21 469.29C872.52 486.24 869.95 488.52 864.18 494.1C861.73 496.48 896.53 513.34 910.71 469.06C921.85 434.28 900.49 427.59 891.05 435.71C886.95 439.24 884.98 445.71 883.67 453.31C882.56 459.79 881.91 462.45 879.21 469.29";
/* coordinate della pag. 2.C, riportate sulla stessa scala dal transform qui sotto */
const ALA_INDICA =
  "M923.51 575.23C935.57 582.02 938.21 582.12 944.36 582.6C946.97 582.8 933.67 610.01 904.18 590.63C881.02 575.4 890.91 560.88 900.49 561.06C904.66 561.14 908.9 564.03 913.27 567.91C917.01 571.22 918.65 572.49 923.51 575.23Z";

/* La sfumatura del manuale non è lineare: i passaggi intermedi vengono dal PDF. */
function Sfumatura({ vibra = false }: { vibra?: boolean }) {
  return (
    <>
      <stop offset="0" stopColor="#0c86c7" />
      <stop offset=".25" stopColor="#1395b8" className={vibra ? "kk-s1" : undefined} />
      <stop offset=".5" stopColor="#20b09b" className={vibra ? "kk-s2" : undefined} />
      <stop offset=".75" stopColor="#31d576" className={vibra ? "kk-s3" : undefined} />
      <stop offset="1" stopColor="#45ff4a" />
    </>
  );
}

export default function Cacatua({
  posa = "fermo",
  soloVolto = false,
  guarda = "dx",
  className = "",
}: CacatuaProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const corpo = `kkc${id}`;
  const ala = `kka${id}`;
  const ala2 = `kkb${id}`;
  const taglio = `kkt${id}`;
  const x = soloVolto ? 870 : 856;
  const w = soloVolto ? 106 : 120;

  return (
    <svg
      viewBox={soloVolto ? "870 284 106 172" : "856 284 120 252"}
      className={`kk kk--${posa} ${soloVolto ? "kk--volto" : ""} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={corpo} gradientUnits="userSpaceOnUse" x1="854.48" y1="518.05" x2="940.74" y2="375.35">
          <Sfumatura vibra />
        </linearGradient>
        <linearGradient id={ala} gradientUnits="userSpaceOnUse" x1="869.46" y1="458.85" x2="913.75" y2="461.25">
          <Sfumatura />
        </linearGradient>
        <linearGradient id={ala2} gradientUnits="userSpaceOnUse" x1="941" y1="579" x2="902" y2="593">
          <Sfumatura />
        </linearGradient>
        {soloVolto && (
          <clipPath id={taglio}>
            <rect x="700" y="100" width="460" height="355" />
          </clipPath>
        )}
      </defs>

      <g transform={guarda === "sx" ? `translate(${2 * x + w} 0) scale(-1 1)` : undefined}>
        <g clipPath={soloVolto ? `url(#${taglio})` : undefined}>
          <g className="kk-tutto">
            {!soloVolto && (
              <g className="kk-zampe" fill="none" stroke="#203149" strokeWidth="2.53" strokeLinecap="round" strokeLinejoin="round">
                <path d="M924.62 505L924.52 527.1L913.74 532.82M924.52 527.1L934.69 532.15" />
                <path d="M912.51 505L912.42 527.1L901.63 532.82M912.42 527.1L922.59 532.15" />
              </g>
            )}

            <g className="kk-busto" stroke="#203149" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              {!soloVolto && (
                <g transform="translate(-251.9 -310.6) scale(1.3196)">
                  <path className="kk-ala2" d={ALA_INDICA} fill={`url(#${ala2})`} strokeWidth=".91" />
                </g>
              )}

              <g className="kk-corpo">
                {!soloVolto && <path d={OMBRA_CORPO} fill="#203149" stroke="none" />}
                <path d={`${CORPO}L938 404L896 404Z`} fill={`url(#${corpo})`} stroke="none" />
                <path d={`${CORPO}L938 412`} fill="none" />
              </g>

              <g className="kk-testa">
                <g className="kk-cresta">
                  {PIUME.map((p) => (
                    <g key={p.c} className={`kk-piuma kk-${p.c}`}>
                      <path d={p.d + p.b} fill={`url(#${corpo})`} stroke="none" />
                      <path d={p.d} fill="none" />
                    </g>
                  ))}
                </g>
                <path d={TESTA} fill={`url(#${corpo})`} stroke="none" />
                <path d={NUCA} fill="none" />
                <g className="kk-aperto" stroke="none">
                  <ellipse cx="928.2" cy="404.7" rx="5.6" ry="6.3" transform="rotate(-13 928.2 404.7)" fill="#203149" />
                  <circle cx="929.72" cy="405.37" r="3.27" fill="#fff" />
                  <circle cx="924.89" cy="402.83" r="1.16" fill="#fff" />
                </g>
                <path
                  className="kk-chiuso"
                  fill="#203149"
                  stroke="none"
                  d="M934.26 407.4C934.03 406.44 933.66 405.35 933.03 404.37C932.15 403.01 929.65 401.74 927.81 401.87C926.7 401.95 925.64 402.26 925.11 403.04C925.11 403.04 930.25 403.44 934.26 407.4Z"
                />
                <path className="kk-becco" d={BECCO} fill="#203149" stroke="none" />
              </g>

              {!soloVolto && (
                <g className="kk-ala">
                  <path d={OMBRA_ALA} fill="#203149" stroke="none" />
                  <path d={ALA} fill={`url(#${ala})`} />
                </g>
              )}
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
