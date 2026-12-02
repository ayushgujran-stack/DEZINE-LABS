import React from "react";
import { createRoot } from "react-dom/client";
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero";
import "../styles/tailwind.css";

const CLIENT_PROJECTS: HelixProject[] = [
  {
    src: "/images/projects/anchan-finance.jpg",
    title: "Client 1",
  },
  {
    src: "/images/projects/onyx-residence.jpg",
    title: "Client 2",
  },
  {
    src: "/images/projects/arabian-sea-operations.jpg",
    title: "Client 3",
  },
  {
    src: "/images/projects/swasti-business.png",
    title: "Client 4",
  },
  {
    src: "/images/projects/mcp-council.png",
    title: "Client 5",
  },
  {
    src: "/images/projects/survey-hub.png",
    title: "Client 6",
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
      bio="Ayush is the founder of DEZINE LABS, making interfaces, identities and motion for Client 1, Client 2 and Client 3."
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
