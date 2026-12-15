// Works and packages of the «Analisi Smart 2.0», without any figure: the site
// must not show prices, incentives, instalments or savings.
export type LavoroId = "acs" | "col" | "pdc" | "fv" | "acc" | "serr";
export type PacchettoId = "basic" | "premium" | "elite";

export const LAVORI: Record<LavoroId, string> = {
  acs: "Pompa di calore per l'acqua calda",
  col: "Colonnina per l'auto elettrica",
  pdc: "Pompa di calore",
  fv: "Fotovoltaico",
  acc: "Batteria d'accumulo",
  serr: "Serramenti nuovi",
};

export const PACCHETTI: { id: PacchettoId; nome: string; testo: string; lavori: LavoroId[] }[] = [
  { id: "basic", nome: "Basic", testo: "Per cominciare. Il primo passo.", lavori: ["acs", "col"] },
  { id: "premium", nome: "Premium", testo: "Il pacchetto medio. Via il gas, il sole sul tetto.", lavori: ["pdc", "fv"] },
  {
    id: "elite",
    nome: "Elite",
    testo: "La casa completa. Rifatta da cima a fondo.",
    lavori: ["pdc", "fv", "acc", "serr"],
  },
];

export const SPUNTE = ["con incentivo", "a rate", "partner certificato"] as const;
