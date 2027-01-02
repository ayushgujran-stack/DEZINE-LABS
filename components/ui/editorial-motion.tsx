"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASE_EDITORIAL = [0.2, 0.8, 0.2, 1] as const;

/**
 * Masked line-by-line reveal inspired by vivianrosenthal.com [data-lines].
 * Uses useInView on the un-transformed outer mask so the intersection observer
 * always triggers reliably (even when the inner span starts at y: 108%).
 */
export function MaskedLineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const maskRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(maskRef, { once: true, amount: "some" });

  return (
    <span
      ref={maskRef}
      className={`block overflow-hidden -my-[0.14em] py-[0.14em] ${className}`}
    >
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0 }}
        animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
        transition={{
          duration: 0.95,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Directional bottom-up curtain fill + dual-scale vertical label roll button
 * inspired by vivianrosenthal.com (.btn-fill + .roll-in).
 */
interface RollCurtainButtonProps {
  label: string;
  arrow?: string;
  variant?: "primary" | "outline";
  size?: "sm" | "lg";
  type?: "button" | "submit";
  href?: string;
  target?: string;
  rel?: string;
  cursor?: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

export function RollCurtainButton({
  label,
  arrow = "→",
  variant = "primary",
  size = "sm",
  type = "button",
  href,
  target,
  rel,
  cursor,
  className = "",
  onClick,
}: RollCurtainButtonProps) {
  const inner = (
    <>
      <span className="vr-btn__fill" aria-hidden="true" />
      <span className="vr-btn__roll">
        <span className="vr-btn__roll-track">
          <span className="vr-btn__line vr-btn__line--out">
            <span>{label}</span>
            {arrow && <span aria-hidden="true">{arrow}</span>}
          </span>
          <span className="vr-btn__line vr-btn__line--in" aria-hidden="true">
            <span>{label}</span>
            {arrow && <span>{arrow}</span>}
          </span>
        </span>
      </span>
    </>
  );

  const classes = `vr-btn vr-btn--${variant} ${size === "lg" ? "vr-btn--lg" : ""} ${className}`.trim();

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        data-cursor={cursor}
        onClick={onClick}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      data-cursor={cursor}
      onClick={onClick}
      className={classes}
    >
      {inner}
    </button>
  );
}

/**
 * Low-opacity harmonic cymatic interference wave canvas inspired by
 * vivianrosenthal.com's closing banner. Pauses strictly offscreen and
 * when tab is hidden; respects prefers-reduced-motion.
 */
export function CymaticWaveCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let visible = false;
    let raf = 0;
    let pointerY = 0.5;
    let targetPointerY = 0.5;
    let start = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.max(1, wrap.clientWidth);
      H = Math.max(1, wrap.clientHeight);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const waves = [
      { amp: 0.085, freq: 1.8, speed: 0.28, color: "rgba(237, 234, 228, 0.075)", phase: 0.0, yOff: 0.42 },
      { amp: 0.11, freq: 2.35, speed: -0.22, color: "rgba(127, 168, 255, 0.11)", phase: 1.4, yOff: 0.48 },
      { amp: 0.07, freq: 3.1, speed: 0.34, color: "rgba(0, 223, 254, 0.065)", phase: 2.7, yOff: 0.54 },
      { amp: 0.095, freq: 1.45, speed: -0.19, color: "rgba(237, 234, 228, 0.055)", phase: 4.1, yOff: 0.58 },
      { amp: 0.06, freq: 2.8, speed: 0.25, color: "rgba(127, 168, 255, 0.075)", phase: 5.2, yOff: 0.46 },
    ];

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      pointerY += (targetPointerY - pointerY) * 0.04;
      const influence = (pointerY - 0.5) * 28;
      const steps = Math.max(48, Math.min(110, Math.round(W / 14)));

      ctx.lineWidth = 1;
      for (let w = 0; w < waves.length; w++) {
        const wave = waves[w];
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        const baseY = H * wave.yOff + influence * (w % 2 === 0 ? 0.55 : -0.45);
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * W;
          const env = Math.sin(u * Math.PI);
          const y =
            baseY +
            Math.sin(u * Math.PI * 2 * wave.freq + t * wave.speed + wave.phase) *
              H *
              wave.amp *
              (0.35 + 0.65 * env) +
            Math.cos(u * Math.PI * 4 - t * wave.speed * 0.7 + wave.phase) *
              H *
              0.018 *
              env;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!reduced && visible && !document.hidden && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.height > 0) {
        targetPointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      },
      { rootMargin: "120px" }
    );
    io.observe(wrap);

    const onVis = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    if (reduced) draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
