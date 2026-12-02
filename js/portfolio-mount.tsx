/**
 * React mount point for the Full-Frame Brand Vision section.
 * Combines:
 * 1. Background: Interactive WebGL Dither Reveal using Michelangelo's "The Creation of Adam"
 * 2. Foreground: Minimalist editorial headline ("Every Dimension, Brought into Focus.") and brand quote
 */
import React from "react";
import { createRoot } from "react-dom/client";
import DitherReveal from "@/components/ui/dither-reveal";
import "../styles/tailwind.css";

export function FeaturedProjectsSection() {
  return (
    <div
      className="relative w-full overflow-hidden bg-black select-none"
      style={{ width: "100%", margin: 0, padding: 0, height: "100vh" }}
      data-cursor="Focus"
    >
      {/* Background: Interactive WebGL Dither Reveal using Michelangelo's "The Creation of Adam" */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-85">
        <DitherReveal
          image="/images/creation-of-adam.png"
          ditherStyle="bayer8"
          dotSize={4}
          revealRadius={280}
          revealSoftness={65}
          wave={true}
          waveSpeed={42}
          waveDensity={18}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        />
        {/* Subtle top & bottom edge gradient fades */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />
      </div>

      {/* Foreground: Minimalist Editorial Headline & Brand Quote */}
      <div className="relative z-10 flex h-full flex-col items-center justify-start pt-28 md:pt-32 px-6 text-center pointer-events-none">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white font-heading drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            Every Dimension,<br />
            <span className="italic font-serif font-normal text-white/90">Brought into Focus.</span>
          </h2>

          <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base md:text-lg text-white/75 font-normal leading-relaxed tracking-wide drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]">
            &ldquo;Precision in form, depth in motion — we shape digital brands that feel timeless at first touch.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

const rootEl = document.getElementById("react-portfolio-root");
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <FeaturedProjectsSection />
    </React.StrictMode>,
  );
}
