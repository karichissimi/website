"use client";

import { useEffect, useRef, useState } from "react";
import Cacatua, { type PosaCacatua } from "./Cacatua";

/*
  The one and only mascot of the home page (client feedback, December 2026).
  Every <Posatoio> is an empty, reserved spot in the layout; the bird lives in a
  single layer and travels between them following the scroll, both ways.

  The layer sits between the section backgrounds and their content, so while it
  travels the bird passes BEHIND texts, buttons and pictures. It comes to the
  front only on perches marked `davanti`. Only transform and opacity change.
*/

type Tono = "giallo" | "magenta" | "verde";

type PosatoioProps = {
  className: string;
  posa?: PosaCacatua;
  guarda?: "dx" | "sx";
  tono?: Tono;
  /** In front of the content instead of behind it. */
  davanti?: boolean;
  /** Taller stroke, behind the whole bird: on green and navy it would get lost. */
  piena?: boolean;
};

export function Posatoio({ className, posa = "fermo", guarda = "dx", tono = "giallo", davanti, piena }: PosatoioProps) {
  return (
    <span
      className={`st-posatoio ${className}`}
      aria-hidden="true"
      data-posa={posa}
      data-guarda={guarda}
      data-tono={tono}
      data-davanti={davanti ? "" : undefined}
      data-piena={piena ? "" : undefined}
    />
  );
}

const ANNUISCI = "karica:annuisci";

/** The bird nods, wherever it is: used when a choice changes the house. */
export function faiAnnuire() {
  window.dispatchEvent(new Event(ANNUISCI));
}

const BASE = 256; // px, width at which the bird is drawn: only ever scaled down
const RAPPORTO = 252 / 120;
const TESTATA = 64; // px covered by the sticky header
const PASSI = 24;

type Punto = { x: number; y: number; s: number };
type Meta = Punto & { el: HTMLElement; alto: number; lettura: number };
type Volo = { da: Punto; a: Punto; salti: number; alzata: number; slancio: boolean; anim: Animation };
type Aspetto = { posa: PosaCacatua; guarda: "dx" | "sx"; tono: Tono; davanti: boolean; piena: boolean; posato: boolean };

function puntoDelVolo({ da, a, salti, alzata, slancio }: Omit<Volo, "anim">, t: number): Punto {
  // Already flying: no slow start, or a long scroll would leave the bird behind.
  const e = slancio ? 1 - (1 - t) ** 3 : t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  return {
    x: da.x + (a.x - da.x) * e,
    y: da.y + (a.y - da.y) * e - alzata * Math.abs(Math.sin(Math.PI * salti * e)),
    s: da.s + (a.s - da.s) * e,
  };
}

const trasforma = (p: Punto) => `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) scale(${p.s.toFixed(4)})`;

function aspettoDi(el: HTMLElement): Aspetto {
  const d = el.dataset;
  return {
    posa: d.posa as PosaCacatua,
    guarda: d.guarda as "dx" | "sx",
    tono: d.tono as Tono,
    davanti: d.davanti !== undefined,
    piena: d.piena !== undefined,
    posato: true,
  };
}

export default function Uccellino() {
  const strato = useRef<HTMLDivElement>(null);
  const corpo = useRef<HTMLDivElement>(null);
  const [aspetto, setAspetto] = useState<Aspetto | null>(null);
  const [annuisce, setAnnuisce] = useState(false);

  useEffect(() => {
    const livello = strato.current;
    const uccello = corpo.current;
    const pagina = livello?.parentElement;
    if (!livello || !uccello || !pagina) return;

    const calmo = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mete: Meta[] = [];
    let attuale: Meta | undefined;
    let volo: Volo | undefined;
    let frame = 0;

    const doveSono = (): Punto | undefined =>
      volo
        ? puntoDelVolo(volo, volo.anim.effect?.getComputedTiming().progress ?? 1)
        : attuale;

    function ferma() {
      if (!volo) return;
      volo.anim.onfinish = null;
      volo.anim.cancel();
      volo = undefined;
    }

    function posati(m: Meta) {
      ferma();
      attuale?.el.removeAttribute("data-qui");
      attuale = m;
      m.el.setAttribute("data-qui", "");
      uccello!.style.transform = trasforma(m);
      setAspetto(aspettoDi(m.el));
    }

    function vai(m: Meta) {
      const qui = doveSono();
      if (!qui) return posati(m);
      const slancio = !!volo;
      ferma();
      attuale?.el.removeAttribute("data-qui");

      // Left far behind by a quick scroll: come back in from the nearest edge.
      const cima = window.scrollY - pagina!.offsetTop;
      const da = { ...qui };
      const alto = BASE * RAPPORTO * da.s;
      da.y = Math.min(Math.max(da.y, cima + TESTATA - alto), cima + window.innerHeight);

      const dx = m.x - da.x;
      const dy = m.y - da.y;
      const strada = Math.hypot(dx, dy);
      const saltella = Math.abs(dy) < 90 && strada < 620;
      const rotta = {
        da,
        a: { x: m.x, y: m.y, s: m.s },
        salti: saltella ? Math.min(3, Math.max(1, Math.round(strada / 170))) : 1,
        alzata: slancio ? 0 : saltella ? 34 : Math.min(70, strada * 0.2),
        slancio,
      };
      uccello!.style.transform = trasforma(m);
      const anim = uccello!.animate(
        Array.from({ length: PASSI + 1 }, (_, i) => ({ transform: trasforma(puntoDelVolo(rotta, i / PASSI)) })),
        { duration: slancio ? 520 : Math.min(900, Math.max(480, strada * 1.4)), easing: "linear" },
      );
      volo = { ...rotta, anim };
      attuale = m;
      anim.onfinish = () => posati(m);
      setAspetto((prima) => ({
        posa: saltella ? "fermo" : "vola",
        guarda: Math.abs(dx) < 8 ? (prima?.guarda ?? "dx") : dx > 0 ? "dx" : "sx",
        tono: prima?.tono ?? "giallo",
        davanti: false,
        piena: prima?.piena ?? false,
        posato: false,
      }));
    }

    function scegli(): Meta | undefined {
      if (calmo.matches) return mete[0];
      const vh = window.innerHeight;
      const cima = window.scrollY - pagina!.offsetTop;
      const fine = document.documentElement.scrollHeight - vh;
      const inVista = mete.filter((m) => m.y >= cima + TESTATA && m.y + m.alto <= cima + vh);
      if (window.scrollY < 24 && inVista.includes(mete[0])) return mete[0];
      if (fine - window.scrollY < 24 && inVista.length) return inVista[inVista.length - 1];
      const riga = cima + vh * 0.5;
      const lontano = (m: Meta) => Math.abs(m.lettura - riga);
      const migliore = inVista.reduce<Meta | undefined>(
        (a, b) => (!a || lontano(b) < lontano(a) ? b : a),
        undefined,
      );
      if (!migliore) return attuale;
      // A little stickiness, so that it does not dither between two perches.
      if (attuale && inVista.includes(attuale) && lontano(attuale) - lontano(migliore) < 20) return attuale;
      return migliore;
    }

    function segui() {
      frame = 0;
      const m = scegli();
      if (!m || m === attuale) return;
      if (calmo.matches || !attuale) posati(m);
      else vai(m);
    }

    const accoda = () => {
      frame ||= requestAnimationFrame(segui);
    };

    function misura() {
      const origine = pagina!.getBoundingClientRect();
      const largo = document.documentElement.clientWidth;
      const vecchio = attuale;
      mete = Array.from(pagina!.querySelectorAll<HTMLElement>(".st-posatoio")).flatMap((el) => {
        const r = el.getBoundingClientRect();
        // Hidden at this width, or pushed off the side by a long title.
        if (!r.width || r.left < 0 || r.right > largo) return [];
        const y = r.top - origine.top;
        const scarto = Number(getComputedStyle(el).getPropertyValue("--scarto")) || 0;
        return [
          {
            el,
            x: r.left - origine.left,
            y,
            s: r.width / BASE,
            alto: r.height,
            lettura: y + r.height / 2 + scarto * window.innerHeight,
          },
        ];
      });
      if (vecchio) {
        const stesso = mete.find((m) => m.el === vecchio.el);
        // The layout moved under its feet: stay on the same perch.
        if (stesso && (stesso.x !== vecchio.x || stesso.y !== vecchio.y || stesso.s !== vecchio.s)) posati(stesso);
        else if (stesso) attuale = stesso;
      }
      segui();
    }

    const osserva = new ResizeObserver(misura);
    osserva.observe(pagina);
    window.addEventListener("resize", misura);
    window.addEventListener("scroll", accoda, { passive: true });
    calmo.addEventListener("change", segui);

    return () => {
      osserva.disconnect();
      window.removeEventListener("resize", misura);
      window.removeEventListener("scroll", accoda);
      calmo.removeEventListener("change", segui);
      cancelAnimationFrame(frame);
      attuale?.el.removeAttribute("data-qui");
      ferma();
    };
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const annuisci = () => {
      setAnnuisce(true);
      clearTimeout(timer);
      timer = setTimeout(() => setAnnuisce(false), 1600);
    };
    window.addEventListener(ANNUISCI, annuisci);
    return () => {
      window.removeEventListener(ANNUISCI, annuisci);
      clearTimeout(timer);
    };
  }, []);

  const classi = [
    "st-uccellino",
    aspetto && "is-pronto",
    aspetto?.posato && "is-posato",
    aspetto?.davanti && "is-davanti",
    aspetto?.piena && "is-piena",
  ];

  return (
    <div ref={strato} className={classi.filter(Boolean).join(" ")} aria-hidden="true">
      <div ref={corpo} className="st-uccellino-corpo" style={{ width: BASE }}>
        <svg className={`st-pezzetta st-pezzetta--${aspetto?.tono ?? "giallo"}`} viewBox="0 0 200 200">
          <path d="M8 70C34 52 70 58 104 44c34-13 62-20 84-12 9 8 3 22-9 31 12 3 17 13 9 23-8 9-14 13-13 20 10 5 11 17 1 25-34 22-78 20-112 33-20 8-41 12-49 2-5-9 1-17 9-23-13-1-20-11-13-22 5-8 9-12 8-18C5 98-1 82 8 70Z" />
        </svg>
        <Cacatua
          posa={annuisce && aspetto?.posato ? "annuisce" : (aspetto?.posa ?? "fermo")}
          guarda={aspetto?.guarda ?? "dx"}
        />
      </div>
    </div>
  );
}
