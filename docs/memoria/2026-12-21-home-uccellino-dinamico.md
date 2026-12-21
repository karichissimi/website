# Home: uccellino dinamico e icone in outline (21/12/2026)

Ramo `feat/home-uccellino-dinamico`, da `origin/main`. È una **proposta**: non unita a `main`, non pubblicata.

## Feedback del cliente

- Giudizio generale positivo: sito pulito, base solida.
- **Priorità, mascotte**: via la ripetizione statica dell'uccellino (non 2-3 volte insieme durante lo scroll). Un unico
  uccellino dinamico che accompagna la lettura: segue lo scroll scendendo e risalendo, salta tra punti e titoli, indica
  gli elementi, scompare e riappare in primo piano o dietro alle immagini.
- **Icone** («es. sezione delle 10 domande»): via i riempimenti colorati, che confondono e sono infantili; solo outline.
- **Approvate** le «pezzette» colorate stile evidenziatore (giallo, magenta o verde) dietro al cacatua e a supporto di
  testi ed elementi chiave.
- L'evoluzione creativa è lasciata a noi.

## Com'è fatto

- `src/components/sito/Uccellino.tsx`: un solo livello dentro `main`. `<Posatoio>` è un posto vuoto riservato nel layout;
  l'uccellino sceglie il posatoio visibile più vicino a metà schermo e ci va saltellando o volando.
- Il livello sta tra gli sfondi delle sezioni e i contenuti: in volo passa **dietro** a testi, pulsanti e immagini.
  Va davanti solo sui posatoi `davanti` (la casa del configuratore).
- `--scarto` (CSS) mette in sequenza i posatoi che stanno sulla stessa riga. Per aggiungere una tappa basta un
  `<Posatoio>` con la sua classe in `src/app/sito.css`, in un punto libero a tutte le larghezze.
- `faiAnnuire()` lo fa annuire quando si cambia qualcosa nel configuratore.
- Icone: le forme prendono il colore dello sfondo (`--st-fondo`), così sembrano vuote ma nascondono ciò che sta dietro.

## Registro decisioni

Regola: vedi [regola-feedback-cliente.md](regola-feedback-cliente.md).
«Noi» = scelta nostra in autonomia; «noi (coordinamento)» = indicazione data nel brief di lavoro, non richiesta dal cliente.

| # | Decisione | Chi | Cosa dice il feedback | Diversa / aggiuntiva | Motivo | Stato |
|---|---|---|---|---|---|---|
| 1 | Quando il cliente specifica, prevale il cliente; dove lascia libertà decidiamo noi; tutto va registrato | Utente | — | Regola di metodo | Non perdere traccia delle scelte | Confermata |
| 2 | Un solo uccellino in tutta la home, al posto dei 7 fissi | Cliente | Lo chiede | Conforme | Priorità del feedback | Confermata |
| 3 | Segue lo scroll in giù e in su, salta tra titoli e punti, indica | Cliente | Lo chiede | Conforme | Priorità del feedback | Confermata |
| 4 | Scompare e riappare dietro o davanti alle immagini | Cliente | Lo chiede | Conforme: in volo sempre dietro, davanti solo sulla casa | Davanti ai testi disturberebbe la lettura | Resa da confermare |
| 5 | Icone delle card, dei fogli e delle vaschette solo in outline, senza macchia di sfondo | Cliente | Lo chiede | Conforme, estesa a tutte le icone della home | Coerenza tra sezioni | Confermata; estensione da confermare |
| 6 | Pezzette giallo, magenta o verde dietro al cacatua e alle parole chiave | Cliente | Le approva | Conforme | — | Confermata |
| 7 | Non ridisegnare il resto e non cambiare i testi | Noi (coordinamento) | Giudizio positivo sul sito, nessun divieto esplicito | Aggiuntiva | La base è approvata | Da confermare |
| 8 | Logo in alto invariato, col suo uccellino | Noi (coordinamento) | Non ne parla | Aggiuntiva: nel logo un secondo uccellino resta visibile | È un marchio, non la mascotte | Da confermare |
| 9 | Casa del configuratore lasciata a colori | Noi (coordinamento) | Chiede icone senza riempimenti, non cita la casa | Possibile differenza | È funzionale: i colori mostrano i lavori scelti | Da confermare |
| 10 | Con «riduci movimento» l'uccellino resta fermo in apertura (accanto alle foto; su telefono accanto al titolo) | Noi (coordinamento), posizione scelta da noi | Non ne parla | Aggiuntiva | Accessibilità | Da confermare |
| 11 | Da fermo non copre testi, pulsanti o campi; non prende mai i clic; nessun salto di layout | Noi (coordinamento) | Non ne parla | Aggiuntiva | Leggibilità e uso | Da confermare |
| 12 | Percorso (PC): foto, freccia, «Chiavi in mano», 3 card, frase del contratto, «Scopri, decidi, agisci», 3 passi, bollette (2 lati), «configuratore», pacchetti, casa, «Poi ti aiutiamo noi», 3 card, «restiamo», modulo | Noi | Libertà creativa | Attuazione | Una tappa per ogni punto di lettura | Da confermare |
| 13 | Percorso (telefono): in più titolo d'apertura (circa 361-432 px), etichetta «1 Scopri», bordo sotto le vaschette e bordo alto del modulo; in meno pacchetti e «restiamo» | Noi | Libertà creativa | Attuazione | Spazio libero diverso, meno tratti senza uccellino | Da confermare |
| 14 | Pose: indica su freccia, card, bollette, passo 3, contratto e modulo; annuisce su «Poi ti aiutiamo noi», su «restiamo» e quando si cambia il configuratore; fermo altrove; vola nei tratti lunghi e saltella in quelli brevi | Noi | Chiede che salti e indichi | Attuazione | Usa le pose già nel manuale | Da confermare |
| 15 | In volo la pezzetta sparisce, all'atterraggio si apre | Noi | Libertà creativa | Aggiuntiva | Dà peso all'arrivo | Da confermare |
| 16 | Colori delle pezzette del cacatua alternati: magenta su prime card, contratto, casa; giallo su foto, seconde card, modulo; verde su «restiamo» | Noi | Ammette i tre colori | Attuazione | Stacco dallo sfondo | Da confermare |
| 17 | Pezzetta più grande sulle sezioni verde e blu notte | Noi | Non ne parla | Aggiuntiva | Lì cresta e contorno si perdevano | Da confermare |
| 18 | Tolta la macchia blu dietro al cacatua delle bollette | Noi | Cita solo giallo, magenta e verde | Conforme per deduzione | Seguire i colori indicati | Da confermare |
| 19 | Parole evidenziate: consulente, un solo contratto, agisci, lette per te, noi, restiamo, codice (giallo); Chiavi, configuratore (verde) | Noi | Approva le pezzette a supporto dei testi, non dice quali | Attuazione | Una per titolo, per non esagerare | Da confermare |
| 20 | Mai magenta dietro ai testi; testo sempre blu notte sulla pezzetta (anche «lette per te», prima crema) | Noi | Ammette il magenta | Restrizione | Contrasto dei testi | Da confermare |
| 21 | Foglio della bolletta bianco, etichette Luce/Gas/Pellet/GPL a colori | Noi | Chiede icone senza riempimenti | Possibile differenza | Sono carta ed etichette, non icone; sul blu il foglio vuoto non si vedrebbe | Da confermare |
| 22 | Macchie di colore dietro alle foto d'apertura invariate | Noi | Non ne parla | Nessuna modifica | Fanno parte della base approvata | Da confermare |
| 23 | Nessuna libreria nuova, nemmeno framer-motion: animazioni native del browser | Noi | Non ne parla | Tecnica | Pagina più leggera, basta così | Tecnica, nessuna conferma |
| 24 | Ritocchi di spazio: freccia d'apertura centrata, slot del cacatua più piccoli in due sezioni, passi più distanziati su telefono | Noi | Non ne parla | Aggiuntiva | Fare posto all'uccellino | Da confermare |
| 25 | Proposta su ramo separato, nessuna pubblicazione | Utente | — | Metodo | Prima la vede il cliente | Confermata |

## Domande aperte per il cliente

- **«Sezione delle 10 domande»**: non esiste nella home né nel resto di questo sito, e non è stata trovata nel codice o
  nelle specifiche dell'app (repo `karica`). Chiedere a quale pagina o bozza si riferisce. Non è stata inventata.
- Logo (8), casa a colori (9), fogli ed etichette delle bollette (21).

## Verifiche (build di produzione in locale)

- Scorrimento in giù e in su a 1440, 1024, 768, 412, 390 e 375 px: sempre un solo uccellino oltre al logo, nessuna
  sovrapposizione con testi o pulsanti da posato, nessuno sbordo orizzontale, nessun errore in console.
- Fluidità: 60 fotogrammi al secondo su questo PC, nessuno spostamento di layout. Non provato su telefoni veri.
- Movimento ridotto: fermo, nessuna animazione.
- Type check e lint dei file toccati puliti. `npm run lint` dà 2 errori già presenti (`LegalLangNotice.tsx`, `i18n.tsx`).
- La build richiede le variabili Supabase: in locale è stata fatta con valori finti. Il modulo non è stato inviato.

## Limiti noti

- In volo può passare per un attimo dietro a un testo (mai davanti).
- Su telefoni bassi (375×667) sparisce per un tratto mentre si scorre il modulo: lì non c'è spazio libero. Con scorrimenti
  molto veloci può restare indietro per qualche decimo di secondo.
- Senza JavaScript l'uccellino non compare; i contenuti restano tutti leggibili.
