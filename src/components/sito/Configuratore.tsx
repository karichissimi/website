"use client";

import { useState } from "react";
import Casa from "./Casa";
import { Spunta } from "./Segni";
import { LAVORI, PACCHETTI, SPUNTE, type LavoroId, type PacchettoId } from "./lavori";
import { faiAnnuire, Posatoio } from "./Uccellino";

export default function Configuratore() {
  const [scelto, setScelto] = useState<PacchettoId>("premium");
  const pacchetto = PACCHETTI.find((p) => p.id === scelto)!;
  const [attivi, setAttivi] = useState<LavoroId[]>(pacchetto.lavori);
  const [esito, setEsito] = useState("");

  function scegli(id: PacchettoId) {
    setScelto(id);
    const p = PACCHETTI.find((x) => x.id === id)!;
    setAttivi(p.lavori);
    setEsito(`La casa con il pacchetto ${p.nome}`);
    faiAnnuire();
  }

  function cambia(id: LavoroId) {
    setEsito(`${attivi.includes(id) ? "Tolto" : "Aggiunto"}: ${LAVORI[id]}`);
    setAttivi((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
    faiAnnuire();
  }

  const accesi = pacchetto.lavori.filter((id) => attivi.includes(id));
  const descrizione = accesi.length
    ? `La casa con: ${accesi.map((id) => LAVORI[id]).join(", ")}`
    : "La casa com'è oggi, senza lavori";

  return (
    <div className="st-conf">
      <Posatoio className="st-p-pacchetto" posa="indica" guarda="sx" tono="magenta" />
      <fieldset className="st-pacchetti">
        <legend className="sr-only">Scegli un pacchetto</legend>
        {PACCHETTI.map((p) => (
          <label key={p.id} className={`st-pacchetto st-pacchetto--${p.id}`}>
            <input
              type="radio"
              name="pacchetto"
              value={p.id}
              checked={scelto === p.id}
              onChange={() => scegli(p.id)}
            />
            <span className="st-pacchetto-nome">{p.nome}</span>
            <span className="st-pacchetto-testo">{p.testo}</span>
          </label>
        ))}
      </fieldset>

      <p className="st-pacchetto-scelto" aria-hidden="true">
        {pacchetto.testo}
      </p>

      <div className="st-conf-corpo">
        <div className="st-conf-casa">
          <Casa attivi={accesi} descrizione={descrizione} />
          <Posatoio className="st-p-casa" guarda="dx" tono="magenta" davanti />
          <p className="st-conf-esito" role="status">
            {esito || `La casa con il pacchetto ${pacchetto.nome}`}
          </p>
        </div>

        <ul className="st-lavori" aria-label={`Lavori del pacchetto ${pacchetto.nome}`}>
          {pacchetto.lavori.map((id) => {
            const acceso = attivi.includes(id);
            return (
              <li key={id} className={`st-lavoro${acceso ? " is-on" : ""}`}>
                <button type="button" role="switch" aria-checked={acceso} onClick={() => cambia(id)}>
                  <span>{LAVORI[id]}</span>
                  <span className="st-leva" aria-hidden="true" />
                </button>
                <ul className="st-spunte">
                  {SPUNTE.map((s) => (
                    <li key={s}>
                      <Spunta className="st-spunta" />
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
      {/* Phone: the ticks are the same for every work, shown once so that
          house and switches fit in one screen. */}
      <ul className="st-spunte st-spunte--tutti">
        {SPUNTE.map((s) => (
          <li key={s}>
            <Spunta className="st-spunta" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
