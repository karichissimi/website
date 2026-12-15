import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Home from "@/components/sito/Home";
import "@/components/sito/colori.css";
import "./sito.css";

const poppins = Poppins({
  weight: ["400", "600", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const TITLE = "Karica — Il tuo consulente energetico digitale";
const DESCRIPTION =
  "Ti dice cosa conviene fare in casa tua, poi ti aiuta a farlo. Lavori, incentivi e finanziamento: dal preventivo al cantiere, tutto in un'app.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Preview only: remove this line when the page becomes the home (the share
  // address then becomes karica.ai by itself).
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "./",
    type: "website",
    locale: "it_IT",
    siteName: "Karica",
    images: [{ url: "/og-karica-testata.png", width: 1200, height: 630, alt: "Karica" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-karica-testata.png"] },
};

export default function PreviewPage() {
  return (
    <div className={`sito ${poppins.variable}`} lang="it">
      {/* Countdown parked for now: see components/sito/Countdown.tsx */}
      <Home />
    </div>
  );
}
