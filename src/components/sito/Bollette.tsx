"use client";

import { useEffect, useRef, useState } from "react";
import { FoglioBolletta, IconaVettore, type Vettore } from "./Illustrazioni";
import { Posatoio } from "./Uccellino";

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
      <Posatoio className="st-p-smista" posa="indica" guarda="dx" tono="magenta" piena />
      <Posatoio className="st-p-smista st-p-smista--fine" posa="indica" guarda="sx" tono="giallo" piena />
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
