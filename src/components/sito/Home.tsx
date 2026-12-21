import type { ReactNode } from "react";
import Link from "next/link";
import Bollette from "./Bollette";
import Cacatua from "./Cacatua";
import Configuratore from "./Configuratore";
import Foto from "./Foto";
import {
  Bordo,
  IlloCantiere,
  IlloCarte,
  IlloIncentivi,
  IlloLavori,
  IlloPrezzo,
  IlloRata,
} from "./Illustrazioni";
import ModuloCodice from "./ModuloCodice";
import { Cerchio, Cifra, Cuore, Freccia, Raggi } from "./Segni";
import Uccellino, { Posatoio } from "./Uccellino";

// Texts: option A of the client's document «scelte sezione per sezione»
// (15 December 2026), then the client's corrections of the same day. The only
// figure allowed is the opening date.

const STRISCIA = [
  "Dal preventivo al cantiere, tutto in un'app",
  "Basta una bolletta per iniziare",
  "Alle pratiche pensiamo noi",
  "Incentivi e finanziamento in app",
  "Ogni consiglio parte da casa tua",
  "Partner certificati",
  "Persone vere, non un call center",
];

const CHIAVI = [
  {
    titolo: "I lavori",
    testo:
      "Ti diciamo cosa conviene, guardando tutta la casa. I lavori li coordiniamo e li controlliamo noi.",
    illo: <IlloLavori />,
  },
  {
    titolo: "Gli incentivi",
    testo: "Troviamo quelli giusti per te. La pratica la facciamo noi.",
    illo: <IlloIncentivi />,
  },
  {
    titolo: "Il finanziamento",
    testo: 
      "Puoi richiedere in app il finanziamento dei lavori, insieme a incentivi e cantiere. Tutto chiavi in mano.",
    illo: <IlloRata />,
  },
];

const PASSI = [
  {
    titolo: "Scopri",
    testo:
      "Carica le bollette o dicci quanto spendi. Karica ti fa poche domande e ti dice dove puoi spendere meno.",
  },
  { titolo: "Decidi", testo: "Nel configuratore scegli i lavori e vedi cosa ti conviene." },
  { titolo: "Agisci", testo: "Incentivi, finanziamento e cantiere: ti seguiamo noi fino alla fine." },
];

const AIUTI = [
  {
    titolo: "Il prezzo vero",
    testo: "Una chiamata con il tecnico e qualche foto. Poi decidi tu.",
    illo: <IlloPrezzo />,
  },
  {
    titolo: "Le carte",
    testo: "Incentivi e finanziamento: prepariamo noi le pratiche, tu firmi.",
    illo: <IlloCarte />,
  },
  {
    titolo: "Il cantiere",
    testo: "Lo fanno partner certificati. Noi coordiniamo e controlliamo.",
    illo: <IlloCantiere />,
  },
];

function Fase({ n, colore, children }: { n: 1 | 2 | 3; colore?: string; children: ReactNode }) {
  return (
    <p className="st-fase">
      <Cifra n={n} className="st-fase-cifra" tratto={colore ? 14 : 9} colore={colore} />
      {children}
      {n === 1 && <Posatoio className="st-p-fase" guarda="sx" tono="giallo" piena />}
    </p>
  );
}

/** Highlighter stroke behind a key word. The text stays dark on a light colour. */
function Evidenzia({ tono = "giallo", children }: { tono?: "giallo" | "verde"; children: ReactNode }) {
  return <span className={`st-evidenzia st-evidenzia--${tono}`}>{children}</span>;
}

function Carte({ voci, tono }: { voci: typeof CHIAVI; tono: "giallo" | "magenta" }) {
  return (
    <ul className="st-tre">
      {voci.map((c) => (
        <li key={c.titolo}>
          <div className="st-carta-figura">
            {c.illo}
            <Posatoio className="st-p-carta" posa="indica" guarda="sx" tono={tono} />
          </div>
          <h3>{c.titolo}</h3>
          <p>{c.testo}</p>
        </li>
      ))}
    </ul>
  );
}

function Striscia() {
  const giro = (nascosto: boolean) => (
    <p className="st-striscia-giro" aria-hidden={nascosto || undefined}>
      {STRISCIA.map((v) => (
        <span key={v}>
          {v} <i aria-hidden="true">✦</i>{" "}
        </span>
      ))}
    </p>
  );
  return (
    <div className="st-striscia">
      <div className="st-striscia-fascia">
        <div className="st-striscia-nastro">
          {giro(false)}
          {giro(true)}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="st-testa">
        <a href="#main" className="st-logo" aria-label="Karica">
          <span className="st-logo-uccello" aria-hidden="true">
            <Cacatua soloVolto guarda="dx" />
          </span>
          karica
        </a>
      </header>

      <main id="main">
        <Uccellino />
        <section className="st-hero st-largo" aria-labelledby="hero-t">
          <div className="st-hero-testo">
            <h1 id="hero-t">
              Il tuo <Evidenzia>consulente</Evidenzia> energetico digitale.
              <Posatoio className="st-p-apertura" guarda="sx" tono="magenta" />
            </h1>
            <p className="st-sotto">Ti dice cosa conviene fare in casa tua. Poi ti aiuta a farlo.</p>
            <div className="st-azioni">
              <a href="#codice" className="st-btn">
                RICHIEDI IL CODICE
              </a>
              <a href="#configuratore" className="st-btn st-btn--bianco">
                Prova il configuratore
              </a>
            </div>
            <p className="st-avviso">
              <strong>Karica apre il 15 gennaio, solo su invito.</strong>
            </p>
          </div>

          <div className="st-scena">
            <Raggi className="st-scena-raggi" />
            <Cerchio className="st-scena-cerchio" />
            <Foto chi="papa" className="st-scena-nipote" />
            <Foto chi="nonni" className="st-scena-nonni" />
            <Foto chi="coppia" className="st-scena-coppia" />
            <Cuore className="st-scena-cuore" />
            <Posatoio className="st-p-scena" guarda="dx" tono="giallo" />
          </div>

          <a href="#chiavi" className="st-scorri" aria-label="Scorri: vai a «Chiavi in mano»">
            <Posatoio className="st-p-scorri" posa="indica" guarda="dx" tono="magenta" />
            <Freccia verso="giu" className="st-scorri-freccia" />
          </a>
        </section>

        <Striscia />

        <section id="chiavi" className="st-sezione st-largo" aria-labelledby="chiavi-t">
          <h2 id="chiavi-t">
            <Evidenzia tono="verde">Chiavi</Evidenzia> in mano.
            <Posatoio className="st-p-titolo" guarda="sx" tono="giallo" />
          </h2>
          <p className="st-sotto">Dal preventivo al cantiere, tutto in un&apos;app.</p>
          <Carte voci={CHIAVI} tono="magenta" />
          <div className="st-chiusa">
            <Posatoio className="st-p-chiusa" posa="indica" guarda="dx" tono="magenta" />
            <p>
              Lavori, incentivi e finanziamento: quello che oggi chiederesti a sportelli diversi, in{" "}
              <Evidenzia>un solo contratto</Evidenzia>. E una sola persona da chiamare.
            </p>
          </div>
        </section>

        <section className="st-sezione st-banda st-banda--verde" aria-labelledby="passi-t">
          <Bordo colore="var(--k-verde)" />
          <div className="st-largo">
            <h2 id="passi-t">
              Scopri, decidi, <Evidenzia>agisci.</Evidenzia>
              <Posatoio className="st-p-titolo" guarda="sx" tono="magenta" piena />
            </h2>
            <ol className="st-passi">
              {PASSI.map((p, i) => (
                <li key={p.titolo}>
                  <Cifra n={i + 1} className="st-passo-cifra" />
                  <h3>{p.titolo}</h3>
                  <p>{p.testo}</p>
                  {i < PASSI.length - 1 && <Freccia verso="dx" className="st-passo-freccia" />}
                  <Posatoio
                    className="st-p-passo"
                    guarda={i < PASSI.length - 1 ? "dx" : "sx"}
                    posa={i < PASSI.length - 1 ? "fermo" : "indica"}
                    tono={i === 1 ? "magenta" : "giallo"}
                    piena
                  />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="bollette" className="st-sezione st-banda st-banda--navy" aria-labelledby="bollette-t">
          <Bordo colore="var(--k-navy)" />
          <div className="st-largo st-bollette">
            <div className="st-bollette-testo">
              <Fase n={1} colore="var(--k-verde)">
                Scopri
              </Fase>
              <h2 id="bollette-t">
                Le bollette, <Evidenzia>lette per te.</Evidenzia>
              </h2>
              <p className="st-sotto">
                Carica luce, gas, pellet o GPL tutte insieme: Karica le riconosce e ti dice com&apos;è fatta la tua
                spesa. Non le hai sotto mano? Basta dire quanto spendi.
              </p>
              <a href="#configuratore" className="st-btn">
                Prova il configuratore
              </a>
            </div>
            <Bollette />
          </div>
        </section>

        <section id="configuratore" className="st-sezione st-banda st-banda--crema" aria-labelledby="conf-t">
          <Bordo colore="var(--k-crema)" />
          <div className="st-largo">
            <Fase n={2}>Decidi</Fase>
            <h2 id="conf-t">
              Prova il <Evidenzia tono="verde">configuratore.</Evidenzia>
              <Posatoio className="st-p-titolo" guarda="sx" tono="giallo" />
            </h2>
            <p className="st-sotto">Scegli i lavori. Guarda la casa cambiare.</p>
            <Configuratore />
          </div>
        </section>

        <section className="st-sezione st-banda st-banda--cielo" aria-labelledby="aiuto-t">
          <Bordo colore="var(--st-cielo)" />
          <div className="st-largo">
            <div className="st-aiuto-testa">
              <div>
                <Fase n={3}>Agisci</Fase>
                <h2 id="aiuto-t">
                  Poi ti aiutiamo <Evidenzia>noi.</Evidenzia>
                </h2>
                <p className="st-sotto">
                  Ti diciamo cosa fare e ti aiutiamo a farlo. L&apos;AI fa i conti, le persone ci mettono la faccia.
                </p>
              </div>
              <Posatoio className="st-p-aiuto" posa="annuisce" guarda="sx" tono="magenta" />
            </div>
            <Carte voci={AIUTI} tono="giallo" />
            <p className="st-restiamo">
              E dopo il cantiere <Evidenzia>restiamo</Evidenzia>: in app segui bollette, lavori e impianto.
              <Posatoio className="st-p-restiamo" posa="annuisce" guarda="sx" tono="verde" />
            </p>
          </div>
        </section>

        <section id="codice" className="st-sezione st-banda st-banda--blu" aria-labelledby="codice-t">
          <Bordo colore="var(--k-blu)" />
          <div className="st-largo st-codice">
            <div className="st-codice-foglio">
              <Posatoio className="st-p-foglio" guarda="sx" tono="giallo" />
              <h2 id="codice-t">
                Richiedi il <Evidenzia>codice.</Evidenzia>
              </h2>
              <p className="st-sotto">
                L&apos;app arriva a gennaio, su invito. Lasciaci la tua email e ti scriviamo noi.
              </p>
              <ModuloCodice />
            </div>
            <div className="st-codice-spalla">
              <Posatoio className="st-p-codice" posa="indica" guarda="sx" tono="giallo" />
              <Raggi className="st-codice-raggi" />
            </div>
          </div>
        </section>
      </main>

      <footer className="st-piede">
        <nav className="st-largo" aria-label="Note a piè di pagina">
          <a href="#main">Karica</a>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
          <Link href="/note-legali">Note legali</Link>
        </nav>
      </footer>
    </>
  );
}
