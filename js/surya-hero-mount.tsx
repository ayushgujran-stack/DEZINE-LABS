import React from "react";
import { createRoot } from "react-dom/client";
import SuryaHero from "@/components/ui/surya-hero";
import "../styles/tailwind.css";

const CLIENT_PROJECTS = [
  { src: "/images/projects/client-01-golden-marine.jpg", alt: "Client 1 — Golden Marine Supplies" },
  { src: "/images/projects/client-02-marhaba-suites.jpg", alt: "Client 2 — Marhaba Suites" },
  { src: "/images/projects/client-03-swasti-business.jpg", alt: "Client 3 — Swasti Business Solutions" },
  { src: "/images/projects/client-04-anchan-finance.jpg", alt: "Client 4 — Anchan Finance" },
  { src: "/images/projects/client-05-mpc.jpg", alt: "Client 5 — Mangalore Productivity Council" },
  { src: "/images/projects/client-06-ultra-solutions.jpg", alt: "Client 6 — Ultra Solutions" },
];

const rootEl = document.getElementById("react-surya-hero-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <SuryaHero
        headline="DEZINE LABS"
        zMark="/images/dezine-z-mark.png"
        zMarkAlt="DEZINE LABS stylized cyan Z"
        projects={CLIENT_PROJECTS}
        furColor="#1B1D22"
        accent="#7fa8ff"
      />
    </React.StrictMode>,
  );
}
