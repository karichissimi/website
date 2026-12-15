"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Cacatua, { type PosaCacatua } from "./Cacatua";
import { Cifra } from "./Segni";
import "./countdown.css";

/** 15 gennaio 2027, 11:00 in Italia (CET, UTC+1). */
export const SCADENZA = Date.UTC(2027, 0, 15, 10, 0, 0);

const ID = "countdown";
const USCITA_MS = 1350;
const GIORNO = 86_400_000;

/*
  Gira subito dopo il pannello, prima che il browser disegni la pagina: così il
  sito non lampeggia sotto e senza JavaScript il countdown non compare mai.
  Qui l'orologio del dispositivo serve solo da primo filtro: i numeri e la
  scadenza vera arrivano dal server (vedi `oraServer`). Il clic funziona già
  prima che React sia pronto.
*/
const SCRIPT = `(function(){var p=document.getElementById("${ID}");if(!p||p.hasAttribute("data-aperto")||Date.now()>=${SCADENZA}||matchMedia("(prefers-reduced-motion: reduce)").matches)return;p.setAttribute("data-aperto","");p.onclick=function(){p.removeAttribute("data-aperto")}})()`;

export function ScriptCountdown() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}

/** Scarto fra l'ora del server e `performance.now()`, o null se il server non risponde. */
async function oraServer(): Promise<number | null> {
  const prova = async (url: string, metodo: "GET" | "HEAD") => {
    const prima = performance.now();
    const r = await fetch(url, { method: metodo, cache: "no-store", signal: AbortSignal.timeout(4000) });
    const meta = (prima + performance.now()) / 2;
    const ora =
      metodo === "GET" && r.ok
        ? Number((await r.json()).ora)
        : Date.parse(metodo === "HEAD" ? (r.headers.get("date") ?? "") : "");
    if (!Number.isFinite(ora)) throw new Error("ora non valida");
    return ora - meta;
  };
  try {
    return await prova("/api/ora", "GET");
  } catch {
    try {
      return await prova(window.location.pathname, "HEAD");
    } catch {
      return null;
    }
  }
}

function scomponi(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

const quanti = (n: number, uno: string, tanti: string) => `${n} ${n === 1 ? uno : tanti}`;

function etichetta(parti: number[] | null) {
  if (!parti) return "Conto alla rovescia. Entra nel sito";
  const [g, o, m] = parti;
  return `Mancano ${quanti(g, "giorno", "giorni")}, ${quanti(o, "ora", "ore")} e ${quanti(m, "minuto", "minuti")}. Entra nel sito`;
}

/* I quattro cocci in cui si crepa ogni cifra: combaciano lungo le crepe. */
const COCCI = [
  "polygon(-25% -15%, 58% -15%, 44% 22%, 60% 41%, -25% 52%)",
  "polygon(58% -15%, 125% -15%, 125% 60%, 60% 41%, 44% 22%)",
  "polygon(-25% 52%, 60% 41%, 41% 70%, 52% 115%, -25% 115%)",
  "polygon(60% 41%, 125% 60%, 125% 115%, 52% 115%, 41% 70%)",
];

const COLORI = ["var(--k-magenta)", "var(--k-blu)", "var(--k-verde)", "var(--k-bianco)"];

/* Numeri "a caso" ma sempre uguali, così server e browser disegnano lo stesso HTML. */
const caso = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

function Casella({ cifra, colore, i, rompi }: { cifra: number | null; colore: string; i: number; rompi: boolean }) {
  return (
    <span className="kc-cifra" style={{ "--i": i, rotate: `${((i * 7) % 5) - 2}deg` } as CSSProperties}>
      {cifra === null ? null : rompi ? (
        COCCI.map((taglio, k) => (
          <span
            key={k}
            className="kc-coccio"
            style={
              {
                clipPath: taglio,
                "--x": `${(k % 2 ? 1 : -1) * (12 + caso(i * 4 + k) * 70)}%`,
                "--g": `${(k % 2 ? 1 : -1) * (40 + caso(i * 9 + k) * 260)}deg`,
                "--sx": `${k % 2 ? 4 : -4}%`,
                "--sy": `${k < 2 ? -2 : 2}%`,
              } as CSSProperties
            }
          >
            <Cifra n={cifra} tratto={25} colore={colore} />
          </span>
        ))
      ) : (
        <span key={cifra} className="kc-intera">
          <Cifra n={cifra} tratto={25} colore={colore} />
        </span>
      )}
    </span>
  );
}

/* Chiuso il countdown, tastiera e lettori di schermo ripartono dal contenuto. */
function fuocoAlContenuto() {
  const main = document.querySelector<HTMLElement>("main");
  if (!main) return;
  if (!main.hasAttribute("tabindex")) {
    main.setAttribute("tabindex", "-1");
    main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
  }
  main.style.outline = "none";
  main.focus({ preventScroll: true });
}

type Fase = "chiuso" | "attesa" | "esce";

export default function Countdown() {
  const pannello = useRef<HTMLDivElement>(null);
  const bottone = useRef<HTMLButtonElement>(null);
  const scarto = useRef<number | null>(null);
  const [fase, setFase] = useState<Fase>("chiuso");
  const [resta, setResta] = useState<number | null>(null);
  const [becca, setBecca] = useState(false);
  const [vola, setVola] = useState(false);

  const esci = useCallback(() => setFase((f) => (f === "attesa" ? "esce" : f)), []);

  /* Apertura: il pannello l'ha già mostrato lo script, qui si chiede l'ora al server. */
  useEffect(() => {
    const p = pannello.current;
    if (!p) return;
    let vivo = true;
    const ridotte = window.matchMedia("(prefers-reduced-motion: reduce)");
    const aperto = p.hasAttribute("data-aperto");
    p.onclick = null;

    // Già scaduto da un pezzo, animazioni ridotte o già chiuso dall'utente: niente richieste.
    if (!aperto && (ridotte.matches || Date.now() < SCADENZA || Date.now() > SCADENZA + 2 * GIORNO)) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- lo stato vero è nel DOM, scritto dallo script
    if (aperto) setFase("attesa");

    oraServer().then((s) => {
      if (!vivo) return;
      // Server irraggiungibile: meglio l'orologio del dispositivo che nessun numero.
      scarto.current = s ?? Date.now() - performance.now();
      const manca = SCADENZA - (scarto.current + performance.now());
      if (manca <= 0) {
        p.removeAttribute("data-aperto");
        setFase("chiuso");
        return;
      }
      setResta(manca);
      if (!aperto) {
        p.setAttribute("data-aperto", "");
        setFase("attesa");
      }
    });
    return () => {
      vivo = false;
    };
  }, []);

  /* Il tempo scorre, allineato al cambio di secondo. A zero il sito si apre da solo. */
  const pronto = resta !== null;
  useEffect(() => {
    if (fase !== "attesa" || !pronto) return;
    let t: ReturnType<typeof setTimeout>;
    const giro = () => {
      const manca = SCADENZA - ((scarto.current ?? 0) + performance.now());
      setResta(Math.max(0, manca));
      if (manca <= 0) esci();
      else t = setTimeout(giro, (manca % 1000) + 15);
    };
    giro();
    return () => clearTimeout(t);
  }, [fase, pronto, esci]);

  /* Ogni tanto picchietta i numeri: è il segno che si possono toccare. */
  useEffect(() => {
    if (fase !== "attesa") return;
    let fine: ReturnType<typeof setTimeout>;
    const picchia = () => {
      setBecca(true);
      fine = setTimeout(() => setBecca(false), 1240);
    };
    const primo = setTimeout(picchia, 1600);
    const poi = setInterval(picchia, 5600);
    return () => {
      clearTimeout(primo);
      clearTimeout(fine);
      clearInterval(poi);
    };
  }, [fase]);

  /* Finché è aperto la pagina sotto è inerte; il blocco dello scorrimento è nel CSS. */
  const aperto = fase !== "chiuso";
  useEffect(() => {
    const p = pannello.current;
    if (!aperto || !p) return;
    const fermati: Element[] = [];
    for (let nodo: Element = p; nodo !== document.body && nodo.parentElement; nodo = nodo.parentElement) {
      for (const altro of nodo.parentElement.children) {
        if (altro === nodo || altro.tagName === "SCRIPT" || altro.tagName === "STYLE" || altro.hasAttribute("inert")) continue;
        altro.setAttribute("inert", "");
        fermati.push(altro);
      }
    }
    bottone.current?.focus({ preventScroll: true });
    const tasti = (e: KeyboardEvent) => {
      if (e.key === "Escape") esci();
      // Tutto lo schermo è un solo pulsante: il riquadro del fuoco serve solo a chi usa la tastiera.
      else if (e.key === "Tab") p.classList.add("kc--tastiera");
    };
    window.addEventListener("keydown", tasti);
    return () => {
      window.removeEventListener("keydown", tasti);
      fermati.forEach((n) => n.removeAttribute("inert"));
      if (!p.hasAttribute("data-aperto")) fuocoAlContenuto();
    };
  }, [aperto, esci]);

  /* Uscita: becca, crepa, coriandoli, vola via. */
  useEffect(() => {
    if (fase !== "esce") return;
    const volo = setTimeout(() => setVola(true), 480);
    const fine = setTimeout(() => {
      pannello.current?.removeAttribute("data-aperto");
      setFase("chiuso");
    }, USCITA_MS);
    return () => {
      clearTimeout(volo);
      clearTimeout(fine);
    };
  }, [fase]);

  const parti = resta === null ? null : scomponi(resta);
  const rompi = fase === "esce";
  const posa: PosaCacatua = vola ? "vola" : rompi || becca ? "becca" : "fermo";

  return (
    <>
      <div
        ref={pannello}
        id={ID}
        className={`kc ${rompi ? "kc--esce" : ""} ${becca ? "kc--becca" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Conto alla rovescia"
        suppressHydrationWarning
      >
        <div className="kc-fondo" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
            <path className="kc-macchia1" fill="var(--k-blu)" d="M-60-60H470C520 60 430 170 300 190C150 214 110 330-60 340Z" />
            <path className="kc-macchia2" fill="var(--k-blu)" d="M1500 960H840C830 840 940 770 1070 780C1220 792 1260 590 1500 600Z" />
          </svg>
        </div>

        <div className="kc-scena" aria-hidden="true">
          <div className="kc-uccello">
            <Cacatua key={rompi ? "esce" : "sta"} posa={posa} />
          </div>
          <div className="kc-numeri">
            {[0, 1, 2, 3].map((g) => {
              const n = parti?.[g];
              return (
                <span key={g} className="kc-gruppo">
                  {g > 0 && (
                    <svg className="kc-punti" viewBox="0 0 24 140" focusable="false">
                      <path d="M3 45C2 37 11 34 17 38C23 43 20 54 12 54C7 54 4 51 3 45ZM4 99C4 91 13 88 19 93C24 98 20 108 12 107C7 107 4 104 4 99Z" />
                    </svg>
                  )}
                  {[0, 1].map((k) => (
                    <Casella
                      key={k}
                      i={g * 2 + k}
                      cifra={n === undefined ? null : k === 0 ? Math.floor(n / 10) % 10 : n % 10}
                      colore={g % 2 ? "var(--k-verde)" : "var(--k-bianco)"}
                      rompi={rompi}
                    />
                  ))}
                </span>
              );
            })}
          </div>
          {rompi && (
            <div className="kc-coriandoli">
              {Array.from({ length: 44 }, (_, i) => (
                <i
                  key={i}
                  style={
                    {
                      left: `${caso(i) * 100}%`,
                      background: COLORI[i % 4],
                      "--x": `${(caso(i + 50) - 0.5) * 34}vw`,
                      "--su": `${-6 - caso(i + 90) * 26}vh`,
                      "--g": `${(caso(i + 130) - 0.5) * 1400}deg`,
                      "--r": `${caso(i + 170) * 70}ms`,
                      scale: 0.6 + caso(i + 210),
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          )}
        </div>

        <button ref={bottone} type="button" className="kc-tocco" aria-label={etichetta(parti)} onClick={esci} />
      </div>
      <ScriptCountdown />
    </>
  );
}
