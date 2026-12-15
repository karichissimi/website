"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Sorriso } from "./Segni";

type Stato = "fermo" | "invio" | "fatto" | "non-valida" | "errore";

const MESSAGGI: Partial<Record<Stato, string>> = {
  invio: "Invio in corso…",
  "non-valida": "Controlla l'indirizzo email.",
  errore: "Non siamo riusciti a salvarla. Riprova tra poco.",
};

export default function ModuloCodice() {
  const [stato, setStato] = useState<Stato>("fermo");
  const campo = useRef<HTMLInputElement>(null);

  async function invia(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (stato === "invio") return;
    const email = campo.current?.value.trim() ?? "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStato("non-valida");
      campo.current?.focus();
      return;
    }
    setStato("invio");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "codice" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStato("fatto");
    } catch {
      setStato("errore");
    }
  }

  const fatto = stato === "fatto";
  const sbagliata = stato === "non-valida";

  return (
    <div className="st-modulo">
      {!fatto && (
        <form onSubmit={invia} noValidate>
          <label htmlFor="codice-email">La tua email</label>
          <div className="st-modulo-riga">
            <input
              ref={campo}
              id="codice-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              aria-invalid={sbagliata}
              aria-describedby="codice-esito codice-consenso"
              onChange={() => stato !== "invio" && setStato("fermo")}
            />
            <button type="submit" className="st-btn" aria-disabled={stato === "invio"}>
              RICHIEDI IL CODICE
            </button>
          </div>
        </form>
      )}
      {/* Always in the page, so that screen readers announce every change. */}
      <div id="codice-esito" role="status" className={fatto ? "st-fatto" : "st-esito"}>
        {fatto ? (
          <>
            <Sorriso className="st-fatto-segno" />
            Fatto. Ti scriviamo noi.
          </>
        ) : (
          MESSAGGI[stato]
        )}
      </div>
      {!fatto && (
        <p id="codice-consenso" className="st-consenso">
          Lasciando l&apos;email accetti la <Link href="/privacy-policy">privacy policy</Link>.
        </p>
      )}
    </div>
  );
}
