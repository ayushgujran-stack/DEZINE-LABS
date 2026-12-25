import React from "react";
import { createRoot } from "react-dom/client";
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
import "../styles/tailwind.css";

const CLIENT_PROJECTS: HelixProject[] = [
  {
    src: "/images/projects/client-01-golden-marine.jpg",
    title: "Client 1",
    href: "https://www.goldenmarinesupplies.com/",
  },
  {
    src: "/images/projects/client-02-marhaba-suites.jpg",
    title: "Client 2",
    href: "https://marabha-suites.vercel.app",
  },
  {
    src: "/images/projects/client-03-swasti-business.jpg",
    title: "Client 3",
    href: "https://www.swastibusiness.com/",
  },
  {
    src: "/images/projects/client-04-anchan-finance.jpg",
    title: "Client 4",
    href: "https://www.anchanfinance.com/",
  },
  {
    src: "/images/projects/client-05-mpc.jpg",
    title: "Client 5",
    href: "https://mangalore-productivity-council.vercel.app/",
  },
  {
    src: "/images/projects/client-06-ultra-solutions.jpg",
    title: "Client 6",
    href: "https://ultrasolutions.vercel.app",
  },
];

function HelixHeroSection() {
  return (
    <HelixRibbonHero
      height="100svh"
      screens={4}
      greeting="I am"
      name="Ayush"
      portrait="/images/ayush-portrait.jpg"
      portraitAlt="Portrait of Ayush"
      projects={CLIENT_PROJECTS}
      count={`( ${CLIENT_PROJECTS.length} projects )`}
      bio="DEZINE LABS exists to experiment — turning bold ideas into interactive websites, brand identities, and digital craft that refuses to blend in."
      scrollHint="Scroll down"
      background="#111010"
      foreground="#edeae4"
      showNav={false}
      topOffset={72}
      autoPlay={false}
    />
  );
}

const rootEl = document.getElementById("react-helix-hero-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <HelixHeroSection />
    </React.StrictMode>,
  );
}
