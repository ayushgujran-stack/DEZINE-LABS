"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Ayush's WhatsApp number in international format (digits only)
const WHATSAPP_NUMBER = "916360477416";
const WHATSAPP_DISPLAY = "+91 63604 77416";

const MIN_BUDGET = 10000;
const MAX_BUDGET = 100000;

function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}${amount >= MAX_BUDGET ? "+" : ""}`;
}

export function BuildSomethingInteractive() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brief: "",
    budget: 25000,
  });

  // Auto-expand form when user clicks nav links targeting #contact
  React.useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        setIsExpanded(true);
      }
    };

    if (window.location.hash === "#contact") {
      setIsExpanded(true);
    }

    const contactLinks = document.querySelectorAll('a[href="#contact"]');
    const openOnClick = () => setIsExpanded(true);
    contactLinks.forEach((link) => {
      link.addEventListener("click", openOnClick);
    });

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      contactLinks.forEach((link) => {
        link.removeEventListener("click", openOnClick);
      });
    };
  }, []);

  const buildWhatsAppUrl = () => {
    const message = [
      "Hi Ayush, I'd like to start a project with DEZINE LABS.",
      "",
      `Name / Company: ${formData.name}`,
      `Email: ${formData.email}`,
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

  const budgetPercent = ((formData.budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  return (
    <motion.div
      initial={{ y: 30, opacity: 0, scale: 0.98 }}
      whileInView={{ y: 0, opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl border border-white/10 bg-[#161514] backdrop-blur-xl shadow-2xl transition-all duration-300"
    >
      <div className="relative z-10 p-6 md:p-10">
        {/* Header Section */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="cursor-pointer group select-none text-center flex flex-col items-center justify-center space-y-4"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono font-medium uppercase tracking-widest text-neutral-300 transition-all duration-300 group-hover:border-white/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Project Inquiry</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-heading">
            START A PROJECT BRIEF
          </h2>

          <p className="text-sm md:text-base text-neutral-400 max-w-xl">
            Have an upcoming project or looking to build a new brand experience? Share your brief and connect with us directly on WhatsApp ({WHATSAPP_DISPLAY}).
          </p>

          {/* Expand pill button indicator */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-2 inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-white text-black font-semibold text-xs md:text-sm uppercase tracking-wider shadow-md transition-all duration-300 hover:bg-neutral-200"
          >
            <span>{isExpanded ? "Collapse Brief Form" : "Open Project Brief Form"}</span>
            <motion.svg
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </motion.div>
        </div>

        {/* Collapsible Input Detail Section */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: "auto", opacity: 1, marginTop: 32 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-white/10 pt-8"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-3"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center mx-auto text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-white font-heading">
                    WhatsApp Chat Ready
                  </h3>
                  <p className="text-sm text-neutral-300 max-w-md mx-auto">
                    Thank you, {formData.name || "Partner"}. Your brief ({formatRupees(formData.budget)}) is prepared in WhatsApp.
                  </p>
                  <div className="pt-2 flex items-center justify-center gap-3 flex-wrap">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full bg-white text-black text-xs font-mono font-bold uppercase hover:bg-neutral-200 transition-all"
                    >
                      Open WhatsApp Again &rarr;
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setIsExpanded(false);
                      }}
                      className="px-5 py-2 rounded-full border border-white/20 text-xs font-mono uppercase text-gray-300 hover:text-white hover:border-white transition-all"
                    >
                      Close Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left max-w-2xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">
                        Your Name / Company *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rohan Mehta"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rohan@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-all"
                      />
                    </div>
                  </div>

                  {/* Budget Slider (INR 10k - 1L+) */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="budget-slider"
                        className="block text-xs font-mono uppercase tracking-wider text-neutral-400 font-semibold"
                      >
                        Estimated Budget (INR)
                      </label>
                      <span className="text-sm font-mono font-bold text-white px-3 py-1 rounded-full bg-white/10 border border-white/15">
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
                        background: `linear-gradient(to right, #ffffff ${budgetPercent}%, rgba(255,255,255,0.18) ${budgetPercent}%)`,
                      }}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-white"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-neutral-400 mt-1.5">
                      <span>₹10,000</span>
                      <span>₹50,000</span>
                      <span>₹1,00,000+</span>
                    </div>
                  </div>

                  {/* Brief */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-1.5 font-semibold">
                      Project Brief & Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us about your project goals, timelines, and requirements..."
                      value={formData.brief}
                      onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-mono text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest font-bold bg-white text-black hover:bg-neutral-200 shadow-lg transition-all whitespace-nowrap inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Send Brief on WhatsApp</span>
                    <span aria-hidden="true">&rarr;</span>
                  </motion.button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
