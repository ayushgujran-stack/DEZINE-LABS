"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { MaskedLineReveal, RollCurtainButton } from "@/components/ui/editorial-motion";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cursor: string;
}

export const STUDIO_SERVICES: ServiceItem[] = [
  {
    id: "brand-identity",
    index: "01",
    title: "Brand Identity",
    description:
      "Visual systems, typography guidelines, and art direction crafted for lasting distinction and an unmistakable presence.",
    image: "/images/services/brand-identity.jpg",
    imageAlt:
      "Minimalist luxury brand identity stationery and brushed titanium swatch on dark stone",
    cursor: "Brand",
  },
  {
    id: "3d-motion-vfx",
    index: "02",
    title: "3D Motion & VFX",
    description:
      "Sculptural motion graphics, spatial animation reels, and custom WebGL shaders tuned for fluid 60fps depth and light.",
    image: "/images/services/3d-motion-vfx.jpg",
    imageAlt:
      "Sculptural smoked glass and liquid chrome ribbon in dark studio lighting",
    cursor: "Motion",
  },
  {
    id: "web-experiences",
    index: "03",
    title: "Web Experiences",
    description:
      "Cinematic scroll-driven sites and fast production builds engineered with precision code, tactile motion, and mobile polish.",
    image: "/images/services/web-experiences.jpg",
    imageAlt:
      "Anodized black display edge showing abstract electric blue light wave in dark studio",
    cursor: "Code",
  },
  {
    id: "headless-commerce",
    index: "04",
    title: "Headless Commerce",
    description:
      "Bespoke Shopify architectures, sharp checkout flows, and elevated product showcases designed for effortless conversion.",
    image: "/images/services/headless-commerce.jpg",
    imageAlt:
      "Minimalist matte black rigid packaging and smoked glass vessel on dark stone plinth",
    cursor: "Commerce",
  },
];

function ServiceRow({
  service,
  onEnterView,
  onSelect,
}: {
  service: ServiceItem;
  onEnterView: () => void;
  onSelect: (title: string) => void;
}) {
  const rowRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 92%", "center 48%"],
  });

  // Scroll-scrubbed clip-path reveal inspired by vivianrosenthal.com (.nyc / #trailer)
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(10% 10% 10% 10% round 6px)", "inset(0% 0% 0% 0% round 4px)"]
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1]);
  const contentY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.32 && v < 0.92) {
      onEnterView();
    }
  });

  return (
    <motion.article
      ref={rowRef}
      data-cursor={service.cursor}
      initial={{ opacity: 0.25 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="group border-b border-[rgba(237,234,228,0.14)] py-10 md:py-14 lg:pl-12 first:pt-2"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1fr_minmax(240px,360px)] items-center gap-8 lg:gap-10">
        {/* Text Column */}
        <motion.div
          style={{ y: contentY }}
          className="flex flex-col items-start gap-4 md:gap-5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7fa8ff]">
            {service.index}
          </span>

          <h3
            className="font-serif text-[#edeae4] leading-[1.04] tracking-[-0.02em]"
            style={{ fontSize: "clamp(30px, 3vw, 48px)" }}
          >
            <MaskedLineReveal>{service.title}</MaskedLineReveal>
          </h3>

          <p className="font-serif text-[#b9b4ac] leading-[1.45] max-w-[38ch] text-[18px] md:text-[21px]">
            <MaskedLineReveal delay={0.08}>{service.description}</MaskedLineReveal>
          </p>

          <div className="pt-2">
            <RollCurtainButton
              label="Start with this"
              variant="outline"
              cursor="Select"
              onClick={() => onSelect(service.title)}
            />
          </div>
        </motion.div>

        {/* Scroll-Scrubbed Clip-Path Studio Image */}
        <motion.div
          style={{ clipPath }}
          className="w-full aspect-[16/10] overflow-hidden bg-[#1a1918] border border-[rgba(237,234,228,0.08)] will-change-[clip-path]"
        >
          <motion.img
            style={{ scale: imgScale }}
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            draggable={false}
            className="w-full h-full object-cover will-change-transform"
          />
        </motion.div>
      </div>
    </motion.article>
  );
}

export function ServicesAccordion() {
  const [activeIndex, setActiveIndex] = useState("01");

  const handleStartWithService = (serviceTitle: string) => {
    window.dispatchEvent(
      new CustomEvent("dezine:select-service", { detail: serviceTitle })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full border-t border-[rgba(237,234,228,0.14)] pt-8 lg:pt-0">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(240px,0.34fr)_1px_1fr] gap-10 lg:gap-0">
        {/* Sticky Left Column (vivianrosenthal.com #ways pattern) */}
        <div className="lg:pr-10">
          <div className="lg:sticky lg:top-28 lg:h-[calc(100vh-11rem)] flex flex-col justify-between gap-8 lg:py-10">
            <div className="space-y-4">
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]">
                Four Core Disciplines
              </span>

              <h3
                className="font-serif text-[#edeae4] leading-[1.06] tracking-[-0.02em]"
                style={{ fontSize: "clamp(32px, 3.2vw, 48px)" }}
              >
                <MaskedLineReveal>Craft built to</MaskedLineReveal>
                <MaskedLineReveal delay={0.1}>
                  <span className="italic text-[#edeae4]/80">stand out.</span>
                </MaskedLineReveal>
              </h3>
            </div>

            {/* Bottom-anchored live scroll index readout */}
            <div className="flex lg:flex-col items-end lg:items-start justify-between gap-4 border-t border-[rgba(237,234,228,0.1)] pt-5">
              <div className="font-serif text-[#edeae4] tabular-nums leading-none">
                <span style={{ fontSize: "clamp(42px, 4.4vw, 68px)" }}>
                  {activeIndex}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-[#8f8a82] ml-2">
                  / 0{STUDIO_SERVICES.length}
                </span>
              </div>

              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8f8a82] max-w-[26ch] leading-relaxed text-right lg:text-left">
                Scroll to inspect each capability & studio render.
              </p>
            </div>
          </div>
        </div>

        {/* Crisp 1px Vertical Center Divider (desktop) */}
        <div
          aria-hidden="true"
          className="hidden lg:block w-px bg-[rgba(237,234,228,0.14)]"
        />

        {/* Scrolling Right Column */}
        <div className="flex flex-col">
          {STUDIO_SERVICES.map((service) => (
            <ServiceRow
              key={service.id}
              service={service}
              onEnterView={() => setActiveIndex(service.index)}
              onSelect={handleStartWithService}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
