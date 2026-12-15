"use client";

import { useEffect, useRef, useState } from "react";
import Cacatua from "./Cacatua";
import { FoglioBolletta, IconaVettore, type Vettore } from "./Illustrazioni";

const VETTORI: { id: Vettore; nome: string }[] = [
  { id: "luce", nome: "Luce" },
  { id: "gas", nome: "Gas" },
  { id: "pellet", nome: "Pellet" },
  { id: "gpl", nome: "GPL" },
];

// The resting state is the sorted one, so everything is readable without
// JavaScript and with reduced motion. The bills fly in each time the
// illustration enters the screen.
export default function Bollette() {
  const ref = useRef<HTMLDivElement>(null);
  const [vola, setVola] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVola(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`st-smista${vola ? " is-vola" : ""}`}>
      <div className="st-smista-uccello">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <path d="M12 104C8 46 60 8 114 14c52 6 82 48 76 98-6 50-48 80-98 76C46 184 16 152 12 104Z" />
        </svg>
        <Cacatua posa={vola ? "indica" : "fermo"} guarda="dx" />
      </div>
      <ul className="st-vaschette">
        {VETTORI.map((v) => (
          <li key={v.id} className={`st-vaschetta st-vaschetta--${v.id}`}>
            <FoglioBolletta tipo={v.id} />
            <span className="st-vaschetta-nome">
              <IconaVettore tipo={v.id} />
              {v.nome}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
