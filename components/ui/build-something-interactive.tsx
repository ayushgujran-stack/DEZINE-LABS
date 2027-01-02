"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CymaticWaveCanvas,
  MaskedLineReveal,
  RollCurtainButton,
} from "@/components/ui/editorial-motion";

// Ayush's WhatsApp number in international format (digits only)
const WHATSAPP_NUMBER = "916360477416";
const WHATSAPP_DISPLAY = "+91 63604 77416";

const MIN_BUDGET = 10000;
const MAX_BUDGET = 100000;

const SERVICE_OPTIONS = [
  "Brand Identity",
  "3D Motion & VFX",
  "Web Experiences",
  "Headless Commerce",
];

function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}${amount >= MAX_BUDGET ? "+" : ""}`;
}

export function BuildSomethingInteractive() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Web Experiences",
  ]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brief: "",
    budget: 25000,
  });

  // Listen for "Start with this →" clicks from #services & nav links targeting #contact
  useEffect(() => {
    const onSelectService = (e: Event) => {
      const service = (e as CustomEvent<string>).detail;
      if (!service) return;
      setSubmitted(false);
      setIsExpanded(true);
      setSelectedServices((prev) =>
        prev.includes(service) ? prev : [...prev, service]
      );
    };

    const openFromLink = () => setIsExpanded(true);
    const contactLinks = document.querySelectorAll('a[href="#contact"]');
    contactLinks.forEach((link) => link.addEventListener("click", openFromLink));

    if (window.location.hash === "#contact") {
      setIsExpanded(true);
    }

    window.addEventListener("dezine:select-service", onSelectService);
    return () => {
      window.removeEventListener("dezine:select-service", onSelectService);
      contactLinks.forEach((link) => link.removeEventListener("click", openFromLink));
    };
  }, []);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const buildWhatsAppUrl = () => {
    const servicesLine =
      selectedServices.length > 0 ? selectedServices.join(", ") : "General Inquiry";

    const message = [
      "Hi Ayush, I'd like to start a project with DEZINE LABS.",
      "",
      `Name / Company: ${formData.name}`,
      `Email: ${formData.email}`,
      `Services: ${servicesLine}`,
      `Estimated Budget: ${formatRupees(formData.budget)}`,
      `Project Brief: ${formData.brief}`,
    ].join("\n");

    const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const budgetPercent =
    ((formData.budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  return (
    <div className="relative w-full overflow-hidden">
      {/* Subtle animated cymatic interference wave lines behind the open terminal */}
      <CymaticWaveCanvas className="absolute inset-0 z-0" />

      <div
        className="relative z-10 w-full py-10 md:py-16"
        style={{
          paddingLeft: "var(--spacing-gutter)",
          paddingRight: "var(--spacing-gutter)",
        }}
      >
        {/* Top Editorial Hairline Header — Clickable Dropdown Trigger */}
        <div
          role="button"
          tabIndex={0}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsExpanded((prev) => !prev);
            }
          }}
          data-cursor={isExpanded ? "Close" : "Open"}
          className="group flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[rgba(237,234,228,0.14)] cursor-pointer select-none"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6fdc8c]" />
              <span>Direct WhatsApp Brief</span>
            </div>

            <h2
              className="font-heading uppercase font-extrabold text-[#edeae4] leading-[0.9] tracking-[-0.03em] group-hover:text-white transition-colors"
              style={{
                fontSize: "clamp(42px, 8.2vw, 128px)",
                fontVariationSettings: '"wdth" 74, "wght" 850',
              }}
            >
              <MaskedLineReveal>START A BRIEF</MaskedLineReveal>
            </h2>

            <p className="font-serif italic text-xl md:text-2xl text-[#edeae4]/75">
              <MaskedLineReveal delay={0.12}>
                Let&apos;s build something sharp.
              </MaskedLineReveal>
            </p>
          </div>

          <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4 font-mono text-xs uppercase tracking-[0.08em]">
            <div className="flex flex-col md:items-end gap-1">
              <span className="text-[#8f8a82]">WhatsApp Direct</span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                onClick={(e) => e.stopPropagation()}
                className="text-[#edeae4] hover:text-[#7fa8ff] transition-colors text-sm md:text-base tracking-[0.04em]"
              >
                {WHATSAPP_DISPLAY} ↗
              </a>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[rgba(237,234,228,0.24)] text-[#edeae4] group-hover:border-[#7fa8ff] group-hover:text-[#7fa8ff] transition-colors whitespace-nowrap">
              <span className="text-[11px] tracking-[0.1em]">
                {isExpanded ? "Close Brief" : "Open Brief"}
              </span>
              <motion.svg
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </motion.svg>
            </div>
          </div>
        </div>

        {/* Collapsible Full-Width Open Terminal */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="brief-dropdown"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden"
            >
              {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            className="py-16 md:py-24 flex flex-col items-start gap-6 border-b border-[rgba(237,234,228,0.14)]"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#6fdc8c]">
              <span>✓</span>
              <span>WhatsApp Chat Ready</span>
            </div>

            <h3
              className="font-serif text-[#edeae4] leading-tight tracking-[-0.02em]"
              style={{ fontSize: "clamp(32px, 4.8vw, 64px)" }}
            >
              Thank you, {formData.name || "Partner"}.
            </h3>

            <p className="text-base md:text-lg text-[#b9b4ac] max-w-2xl leading-relaxed">
              Your brief for{" "}
              <span className="text-[#edeae4]">
                {selectedServices.join(", ") || "your project"}
              </span>{" "}
              ({formatRupees(formData.budget)}) is pre-filled and ready in WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <RollCurtainButton
                label="Open WhatsApp Again"
                variant="primary"
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                cursor="WhatsApp"
              />
              <RollCurtainButton
                label="Edit Brief"
                arrow=""
                variant="outline"
                onClick={() => setSubmitted(false)}
              />
            </div>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="pt-10 md:pt-14 space-y-10 md:space-y-12"
          >
            {/* Row 1: Selectable Service Chips */}
            <div className="space-y-4">
              <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]">
                01 / What are we building?
              </span>
              <div className="flex flex-wrap gap-2.5 md:gap-3">
                {SERVICE_OPTIONS.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      aria-pressed={active}
                      className={`px-4 md:px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-[0.08em] border transition-all duration-300 cursor-pointer ${
                        active
                          ? "bg-[#7fa8ff] border-[#7fa8ff] text-[#111010] font-semibold"
                          : "bg-transparent border-[rgba(237,234,228,0.2)] text-[#edeae4]/75 hover:border-[#edeae4] hover:text-[#edeae4]"
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2: Full-Width Minimal Underline Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-2">
                <label
                  htmlFor="brief-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]"
                >
                  02 / Your Name or Company *
                </label>
                <input
                  id="brief-name"
                  type="text"
                  required
                  placeholder="Rohan Mehta / Studio Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-[rgba(237,234,228,0.22)] focus:border-[#7fa8ff] focus:outline-none py-3.5 text-lg md:text-xl text-[#edeae4] placeholder-[#8f8a82]/55 transition-colors rounded-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="brief-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]"
                >
                  03 / Email Address *
                </label>
                <input
                  id="brief-email"
                  type="email"
                  required
                  placeholder="rohan@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-[rgba(237,234,228,0.22)] focus:border-[#7fa8ff] focus:outline-none py-3.5 text-lg md:text-xl text-[#edeae4] placeholder-[#8f8a82]/55 transition-colors rounded-none"
                />
              </div>
            </div>

            {/* Row 3: Monumental Serif INR Budget Slider */}
            <div className="space-y-5 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <label
                  htmlFor="budget-slider"
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]"
                >
                  04 / Estimated Budget (INR)
                </label>
                <span
                  className="font-serif italic text-[#edeae4] tabular-nums leading-none tracking-[-0.02em]"
                  style={{ fontSize: "clamp(42px, 6.4vw, 84px)" }}
                >
                  {formatRupees(formData.budget)}
                </span>
              </div>

              <input
                id="budget-slider"
                type="range"
                min={MIN_BUDGET}
                max={MAX_BUDGET}
                step={1000}
                value={formData.budget}
                onChange={(e) =>
                  setFormData({ ...formData, budget: Number(e.target.value) })
                }
                style={{
                  background: `linear-gradient(to right, #7fa8ff 0%, #00dffe ${budgetPercent}%, rgba(237,234,228,0.16) ${budgetPercent}%)`,
                }}
                className="studio-range w-full h-[2px] appearance-none cursor-pointer focus:outline-none"
              />

              <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.06em] text-[#8f8a82]">
                <span>₹10,000</span>
                <span className="hidden sm:inline">₹35,000</span>
                <span className="hidden sm:inline">₹65,000</span>
                <span>₹1,00,000+</span>
              </div>
            </div>

            {/* Row 4: Full-Width Underline Project Brief */}
            <div className="space-y-2">
              <label
                htmlFor="brief-details"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#8f8a82]"
              >
                05 / Project Brief & Timeline *
              </label>
              <textarea
                id="brief-details"
                required
                rows={3}
                placeholder="Tell us what you're launching, target timeline, and any references you love..."
                value={formData.brief}
                onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                className="w-full bg-transparent border-0 border-b border-[rgba(237,234,228,0.22)] focus:border-[#7fa8ff] focus:outline-none py-3.5 text-base md:text-lg text-[#edeae4] placeholder-[#8f8a82]/55 transition-colors resize-none rounded-none leading-relaxed"
              />
            </div>

            {/* Row 5: Sharp Action Bar with Directional Curtain + Text Roll CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8f8a82]">
                Opens pre-filled on WhatsApp · No forms lost in spam
              </p>

              <RollCurtainButton
                type="submit"
                label="Send Brief on WhatsApp"
                variant="primary"
                size="lg"
                cursor="Send"
              />
            </div>
          </motion.form>
        )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
