import type { Metadata } from "next";
import NidoShell from "@/components/nido/NidoShell";
import LegalLangNotice from "@/components/LegalLangNotice";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR).",
};

export default function PrivacyPolicyPage() {
  return (
    <NidoShell>

      <main id="main" className="pt-14 pb-20 px-4 sm:px-6">
        <article className="max-w-3xl mx-auto prose-legal">
          <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-2">
            Privacy Policy
          </h1>
          <p className="text-text-muted text-sm mb-10">
            Informativa sul trattamento dei dati personali ai sensi dell&apos;art. 13
            del Regolamento UE 2016/679 (GDPR)
          </p>

          <LegalLangNotice />

          <section className="legal-section">
            <p>
              Con la presente informativa, resa ai sensi e per gli effetti dell’art. 13 del Regolamento UE 2016/679 del Parlamento europeo e del Consiglio, del 27 aprile 2016, relativo alla protezione delle persone fisiche con riguardo al trattamento dei dati personali, nonché alla libera circolazione di tali dati (di seguito &quot;Regolamento&quot;), si intendono fornire dovute informazioni in ordine alle finalità e modalità del trattamento dei suoi dati personali.
            </p>
          </section>

          <section className="legal-section">
            <h2>1. Titolare del trattamento</h2>
            <p>
              Karica SRL (P.IVA 14470800963), con sede legale in Milano (MI), Via Vallarsa 11, PEC <a href="mailto:karicasrl@pecdotcom.it" className="text-cyan-accent hover:underline">karicasrl@pecdotcom.it</a>.
            </p>
          </section>

          <section className="legal-section">
            <h2>Art. 2. Dati trattati</h2>
            <p>
              I dati trattati si suddividono nelle seguenti tipologia:
            </p>
            <ul>
              <li>Dati di registrazione e profilo (email, nome, recapiti, ruolo).</li>
              <li>Dati delle bollette energetiche caricate (intestatario, indirizzo di fornitura, codici POD/PDR, consumi, importi) ed eventuali documenti.</li>
              <li>Dati di utilizzo della piattaforma e log tecnici di sicurezza.</li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>Art. 3. Finalità del trattamento</h2>
            <p>
              I dati sono trattati per erogare il servizio (analisi energetica, stima e gestione pratiche), per obblighi di legge e per la sicurezza della piattaforma. Le basi giuridiche sono l’esecuzione del contratto (art. 6.1.b), il consenso ove richiesto (art. 6.1.a) e il legittimo interesse (art. 6.1.f).
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Natura del conferimento</h2>
            <p>
              Il conferimento dei dati da parte del Cliente è necessario per l’instaurazione e l’esecuzione del rapporto: il mancato conferimento impedisce la conclusione del contratto o la sua prosecuzione.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Destinatari</h2>
            <p>
              I dati possono essere comunicati a: intermediari, mandanti, procacciatori, imprese e Partner commerciali, per le finalità di cui al punto 3; consulenti fiscali, del lavoro e legali della Società; fornitori di servizi informatici e di conservazione, nominati titolari o responsabili del trattamento; istituti di credito per l’esecuzione dei pagamenti; autorità e pubbliche amministrazioni nei casi previsti dalla legge.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Trasferimenti extra UE</h2>
            <p>
              I dati sono trattati all’interno dello Spazio economico europeo. Qualora si renda necessario un trasferimento verso Paesi terzi, esso avviene esclusivamente in presenza di una decisione di adeguatezza o di garanzie adeguate ai sensi degli artt. 44 e seguenti del Regolamento.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Conservazione</h2>
            <p>
              I dati relativi al rapporto sono conservati per la durata dello stesso e, successivamente, per il tempo previsto dagli obblighi fiscali e contabili applicabili. I dati necessari alla difesa in giudizio sono conservati per i termini di prescrizione dei relativi diritti. I dati di accesso ai sistemi sono conservati per il tempo indicato nelle procedure di sicurezza della Società.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Diritti dell’interessato</h2>
            <p>
              L’interessato può chiedere l’accesso ai propri dati, la rettifica, la cancellazione, la limitazione del trattamento e la portabilità, e può opporsi al trattamento fondato sul legittimo interesse. Le richieste sono indirizzate alla Società agli indirizzi indicati al punto 1.
            </p>
            <p>
              È inoltre riconosciuto il diritto di proporre reclamo al Garante per la protezione dei dati personali.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Processi decisionali automatizzati</h2>
            <p>
              Non sono adottate decisioni basate unicamente su trattamenti automatizzati che producano effetti giuridici o incidano in modo analogo sul Cliente. Il sistema informativo impiega elaborazioni automatiche a fini di calcolo e reportistica, ma ogni determinazione che incida sulla posizione contrattuale o economica è assunta con intervento umano.
            </p>
            <p className="text-text-muted text-sm mt-6">
              Ultimo aggiornamento: dicembre 2026
            </p>
          </section>
        </article>
      </main>
    </NidoShell>
  );
}
