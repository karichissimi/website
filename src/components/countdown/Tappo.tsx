import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["800", "900"], display: "swap" });

// Shown on karica.ai once the countdown reaches zero, until the new site goes live.
export default function Tappo() {
  return (
    <div className={`tp ${poppins.className}`} role="main">
      <header className="tp-head">
        <span className="tp-logo">karica</span>
      </header>
      <div className="tp-main">
        <svg className="tp-squig tp-s1" viewBox="0 0 60 24" aria-hidden="true">
          <path d="M3 14 C10 3 16 3 20 12 C24 21 30 21 34 12 C38 3 44 3 48 12 C51 18 55 19 57 15" />
        </svg>
        <svg className="tp-squig tp-s2" viewBox="0 0 46 46" aria-hidden="true">
          <path d="M8 38 C12 26 20 14 36 8 M26 6 L37 8 L33 19" />
        </svg>
        <div className="tp-stage">
          <div className="tp-blob tp-b1" />
          <div className="tp-blob tp-b2" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="tp-bird" src="/graphics/cacatua-tappo.svg" alt="Il cacatua di Karica" />
        </div>
        <h1 className="tp-title">
          <span className="tp-u">
            Wait for it
            <svg viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M4 20 C80 8 170 26 250 14 C310 6 360 10 396 16" />
            </svg>
          </span>
          <span className="tp-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </h1>
      </div>
    </div>
  );
}
