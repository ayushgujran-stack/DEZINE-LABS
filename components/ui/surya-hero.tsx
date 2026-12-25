"use client";

import * as React from "react";

export interface SuryaHeroProject {
  src: string;
  alt: string;
}

export interface SuryaHeroProps {
  headline?: string;
  portrait?: string;
  portraitAlt?: string;
  projects?: SuryaHeroProject[];
  infoText?: string;
  copyright?: string;
  navLinks?: { label: string; href: string }[];
  bioLeft?: string[];
  bioRight?: string[];
  bioBottom?: string;
  accent?: string;
  className?: string;
}

const DEFAULT_PROJECTS: SuryaHeroProject[] = [
  { src: "/images/projects/client-01-golden-marine.jpg", alt: "Client 1 — Golden Marine Supplies" },
  { src: "/images/projects/client-02-marhaba-suites.jpg", alt: "Client 2 — Marhaba Suites" },
  { src: "/images/projects/client-03-swasti-business.jpg", alt: "Client 3 — Swasti Business Solutions" },
  { src: "/images/projects/client-04-anchan-finance.jpg", alt: "Client 4 — Anchan Finance" },
  { src: "/images/projects/client-05-mpc.jpg", alt: "Client 5 — Mangalore Productivity Council" },
  { src: "/images/projects/client-06-ultra-solutions.jpg", alt: "Client 6 — Ultra Solutions" },
];

const DEFAULT_NAV = [
  { label: "HOME", href: "#hero" },
  { label: "PROJECTS (6)", href: "#about-helix" },
  { label: "ABOUT", href: "#expertise" },
  { label: "CONTACT", href: "#contact" },
];

const CSS = `
.sh-root {
  position: relative;
  width: 100%;
  height: 100svh;
  background: #000000;
  color: #ffffff;
  font-family: 'Archivo', -apple-system, BlinkMacSystemFont, sans-serif;
  z-index: 1;
}

.sh-stage {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100svh;
  overflow: hidden;
  background: #000000;
  --sh-g: clamp(14px, 1.4vw, 24px);
  --sh-accent: #7fa8ff;
  z-index: 1;
}

/* Subtle dark veil fading in as #about-helix slides over the pinned hero */
.sh-exit-veil {
  position: absolute;
  inset: 0;
  background: #000000;
  opacity: 0;
  pointer-events: none;
  z-index: 40;
  will-change: opacity;
}

/* Intro expanding center white hairline */
.sh-intro-dot-line {
  position: absolute;
  left: 50%;
  top: 50%;
  height: 2px;
  background: #ffffff;
  transform: translate(-50%, -50%) scaleX(0);
  transform-origin: center center;
  z-index: 30;
  pointer-events: none;
  opacity: 0;
  width: clamp(92px, 8vw, 130px);
}

.sh-root[data-phase="line"] .sh-intro-dot-line {
  opacity: 1;
  animation: sh-line-expand 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.sh-root[data-phase="monogram"] .sh-intro-dot-line,
.sh-root[data-phase="fan"] .sh-intro-dot-line,
.sh-root[data-phase="settle"] .sh-intro-dot-line,
.sh-root[data-phase="done"] .sh-intro-dot-line {
  opacity: 0;
  transition: opacity 0.25s ease;
}

/* Giant top headline */
.sh-title-wrap {
  position: absolute;
  top: var(--sh-g);
  left: var(--sh-g);
  right: var(--sh-g);
  z-index: 10;
  overflow: hidden;
  pointer-events: none;
  will-change: transform, opacity;
}

.sh-title {
  margin: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
  font-weight: 400;
  font-size: clamp(56px, 20.6vw, 315px);
  line-height: 0.82;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: #ffffff;
  white-space: nowrap;
  user-select: none;
}

.sh-title-ch {
  display: inline-block;
  transform: translateY(-115%);
  opacity: 0;
}

.sh-title-sp {
  display: inline-block;
  width: 0.22em;
}

.sh-root[data-phase="settle"] .sh-title-ch,
.sh-root[data-phase="done"] .sh-title-ch {
  transform: translateY(0);
  opacity: 1;
  transition: transform 0.85s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.55s ease;
}

/* Upper sub-header bar: INFO / NAV / ©2026 */
.sh-meta {
  position: absolute;
  left: var(--sh-g);
  right: var(--sh-g);
  top: calc(var(--sh-g) + clamp(54px, 17.6vw, 266px));
  z-index: 15;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto;
  gap: 16px clamp(16px, 3vw, 48px);
  align-items: start;
  font-size: clamp(10px, 0.78vw, 12px);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: #ffffff;
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.65s ease 0.25s, transform 0.75s cubic-bezier(0.19, 1, 0.22, 1) 0.25s;
  will-change: transform, opacity;
}

.sh-root[data-phase="settle"] .sh-meta,
.sh-root[data-phase="done"] .sh-meta {
  opacity: 1;
  transform: translateY(0);
}

.sh-meta-info {
  display: flex;
  gap: 10px;
  max-width: 440px;
}

.sh-meta-lbl {
  opacity: 0.58;
  font-size: 0.88em;
  flex-shrink: 0;
}

.sh-meta-nav {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.sh-meta-links {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.2vw, 18px);
  flex-wrap: wrap;
}

.sh-meta-links a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.sh-meta-links a:hover,
.sh-meta-links a:focus-visible {
  color: var(--sh-accent);
}

.sh-meta-copy {
  text-align: right;
  white-space: nowrap;
}

/* Intro Fan Arc of 6 Client Thumbnails */
.sh-fan {
  position: absolute;
  inset: 0;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  perspective: 1100px;
}

.sh-fan-card {
  position: absolute;
  width: clamp(110px, 11.5vw, 180px);
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #141414;
  opacity: 0;
  transform: translate3d(0, 0, 0) scale(0.5);
  transition:
    transform 0.85s cubic-bezier(0.19, 1, 0.22, 1),
    opacity 0.55s ease;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65);
}

.sh-fan-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: contrast(1.05) saturate(0.88);
}

/* Center Monogram Anchor */
.sh-hero-core {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  z-index: 20;
  pointer-events: none;
  will-change: transform;
}

.sh-monogram-wrap {
  position: absolute;
  left: 0;
  top: 0;
  width: clamp(86px, 6.8vw, 116px);
  transform: translate(-50%, -50%) scaleY(0);
  opacity: 0;
  transition:
    transform 0.8s cubic-bezier(0.19, 1, 0.22, 1),
    opacity 0.45s ease;
  will-change: transform, opacity;
}

.sh-monogram-svg {
  display: block;
  width: 100%;
  height: auto;
  color: #ffffff;
}

/* Portrait Stage Container */
.sh-portrait-stage {
  position: absolute;
  inset: 0;
  z-index: 16;
  pointer-events: none;
  overflow: hidden;
}

.sh-portrait-box {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  height: 100%;
  overflow: hidden;
  transform-origin: center center;
  opacity: 0;
  will-change: transform, opacity;
  background: #ffffff;
}

.sh-portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 44%;
  display: block;
  user-select: none;
}

.sh-portrait-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.05;
  mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");
}

/* Settled Bottom Flanking Bio around Portrait */
.sh-bio {
  position: absolute;
  left: 50%;
  bottom: clamp(16px, 2.4vh, 30px);
  transform: translateX(-50%);
  width: min(960px, calc(100% - var(--sh-g) * 2));
  z-index: 22;
  display: grid;
  grid-template-columns: 1fr clamp(92px, 7.6vw, 122px) 1fr;
  grid-template-areas:
    "tl im tr"
    "tb tb tb";
  align-items: end;
  gap: 8px clamp(14px, 1.8vw, 24px);
  font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
  font-size: clamp(13px, 1.45vw, 22px);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: 0.005em;
  text-transform: uppercase;
  color: #ffffff;
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
  transition: opacity 0.65s ease 0.35s, transform 0.75s cubic-bezier(0.19, 1, 0.22, 1) 0.35s;
}

.sh-root[data-phase="settle"] .sh-bio,
.sh-root[data-phase="done"] .sh-bio {
  opacity: 1;
}

.sh-bio-left {
  grid-area: tl;
  text-align: right;
}

.sh-bio-spacer {
  grid-area: im;
  height: clamp(104px, 9.2vw, 146px);
}

.sh-bio-right {
  grid-area: tr;
  text-align: left;
}

.sh-bio-bottom {
  grid-area: tb;
  text-align: center;
}

.sh-bio-line {
  display: block;
}

@keyframes sh-line-expand {
  0% {
    transform: translate(-50%, -50%) scaleX(0.03);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scaleX(1);
    opacity: 1;
  }
}

/* Responsive */
@media (max-width: 900px) {
  .sh-meta {
    top: calc(var(--sh-g) + clamp(52px, 18.8vw, 180px));
    grid-template-columns: 1fr auto;
  }
  .sh-meta-info {
    display: none;
  }
}

@media (max-width: 640px) {
  .sh-title {
    font-size: clamp(46px, 19.6vw, 130px);
  }
  .sh-meta {
    top: calc(var(--sh-g) + clamp(48px, 18vw, 118px));
    font-size: 10px;
  }
  .sh-bio {
    grid-template-columns: 1fr;
    grid-template-areas:
      "im"
      "tl"
      "tr"
      "tb";
    text-align: center;
    gap: 4px;
    font-size: 14px;
    bottom: 20px;
  }
  .sh-bio-left,
  .sh-bio-right {
    text-align: center;
  }
  .sh-bio-spacer {
    height: 118px;
  }
  .sh-fan-card {
    width: 82px;
  }
}
`;

function DLMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 38"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="DL monogram"
    >
      <path d="M0 0H36C51 0 60 7.5 60 19C60 30.5 51 38 36 38H0V0ZM18 11V27H33C39 27 42 24.2 42 19C42 13.8 39 11 33 11H18Z" />
      <path d="M68 0H86V26H120V38H68V0Z" />
    </svg>
  );
}

const safeClamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function SuryaHero({
  headline = "DEZINE LABS",
  portrait = "/images/ayush-silhouette.jpg",
  portraitAlt = "Solid black silhouette sketch of Ayush",
  projects = DEFAULT_PROJECTS,
  infoText = "CRAFTING BRAND IDENTITIES, INTERACTIVE WEBSITES, AND 3D MOTION SYSTEMS BUILT TO STAND OUT.",
  copyright = "©2026",
  navLinks = DEFAULT_NAV,
  bioLeft = ["AYUSH IS THE FOUNDER", "OF DEZINE LABS,"],
  bioRight = ["BUILDING DIGITAL BRANDS", "AND WEB EXPERIENCES"],
  bioBottom = "FOR AMBITIOUS TEAMS WORLDWIDE.",
  accent = "#7fa8ff",
  className,
}: SuryaHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const titleRef = React.useRef<HTMLDivElement | null>(null);
  const metaRef = React.useRef<HTMLDivElement | null>(null);
  const bioRef = React.useRef<HTMLDivElement | null>(null);
  const monogramRef = React.useRef<HTMLDivElement | null>(null);
  const portraitBoxRef = React.useRef<HTMLDivElement | null>(null);
  const veilRef = React.useRef<HTMLDivElement | null>(null);
  const fanRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const [phase, setPhase] = React.useState<"line" | "monogram" | "fan" | "settle" | "done">("line");
  const phaseRef = React.useRef<"line" | "monogram" | "fan" | "settle" | "done">("line");
  phaseRef.current = phase;

  const setPhaseSafe = (p: "line" | "monogram" | "fan" | "settle" | "done") => {
    phaseRef.current = p;
    setPhase(p);
  };

  // Intro choreography (~3.6s), or instant settled under prefers-reduced-motion
  React.useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setPhaseSafe("done");
      return;
    }

    const timers = [
      window.setTimeout(() => setPhaseSafe("monogram"), 680),
      window.setTimeout(() => setPhaseSafe("fan"), 1320),
      window.setTimeout(() => setPhaseSafe("settle"), 2380),
      window.setTimeout(() => setPhaseSafe("done"), 3600),
    ];

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  // Multi-speed parallax exit as #about-helix slides smoothly over the fixed 100svh hero
  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const titleEl = titleRef.current;
    const metaEl = metaRef.current;
    const bioEl = bioRef.current;
    const monoEl = monogramRef.current;
    const portEl = portraitBoxRef.current;
    const veilEl = veilRef.current;
    if (!root || !stage || !titleEl || !metaEl || !bioEl || !monoEl || !portEl || !veilEl) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let cur = 0;
    let last = performance.now();

    const getScrollProgress = () => {
      const H = root.offsetHeight || window.innerHeight || 1;
      const y = window.scrollY || window.pageYOffset || 0;
      return safeClamp01(y / H);
    };

    const draw = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;

      const yScroll = window.scrollY || window.pageYOffset || 0;
      const covered = yScroll >= H + 8;
      stage.style.visibility = covered ? "hidden" : "visible";
      stage.style.pointerEvents = covered ? "none" : "auto";
      if (covered) return;

      const p = reduced ? 0 : cur;
      const ph = phaseRef.current;
      const mobile = W < 640;

      // Base settled portrait dimensions (matches Surya Aditya's ~0.828 framed box)
      const pw = mobile ? 96 : Math.min(122, Math.max(96, W * 0.076));
      const phBox = pw / 0.8276;
      const bottomOffset = mobile ? 104 : Math.max(38, Math.min(54, H * 0.056));
      const settledPortCenterY = H - bottomOffset - phBox / 2;
      const settledPortScaleX = pw / W;
      const settledPortScaleY = phBox / H;
      const basePortY = settledPortCenterY - H / 2;

      // Multi-speed parallax exit across headline, sub-bar, monogram, portrait, bio & dark veil
      if (ph === "done") {
        titleEl.style.transition = "none";
        metaEl.style.transition = "none";
        bioEl.style.transition = "none";
        titleEl.style.transform = `translate3d(0, ${(-p * 140).toFixed(2)}px, 0)`;
        titleEl.style.opacity = (1 - p * 0.55).toFixed(3);
        metaEl.style.transform = `translate3d(0, ${(-p * 52).toFixed(2)}px, 0)`;
        metaEl.style.opacity = (1 - p * 0.85).toFixed(3);
        bioEl.style.transform = `translate3d(-50%, ${(p * 42).toFixed(2)}px, 0)`;
        bioEl.style.opacity = (1 - p * 0.8).toFixed(3);
      } else {
        titleEl.style.transform = "";
        titleEl.style.opacity = "";
        metaEl.style.transform = "";
        metaEl.style.opacity = "";
        bioEl.style.transform = "";
        bioEl.style.opacity = "";
      }

      // Portrait placement by phase + gentle opposing parallax drift on scroll
      if (ph === "line" || ph === "monogram") {
        portEl.style.opacity = "0";
        portEl.style.transform = `translate3d(-50%, calc(-50% + 12px), 0) scale(${settledPortScaleX.toFixed(4)}, ${settledPortScaleY.toFixed(4)})`;
      } else if (ph === "fan") {
        portEl.style.opacity = "1";
        portEl.style.transition = "transform 0.85s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.45s ease";
        portEl.style.transform = `translate3d(-50%, calc(-50% + ${(phBox * 0.16).toFixed(1)}px), 0) scale(${(settledPortScaleX * 1.18).toFixed(4)}, ${(settledPortScaleY * 1.18).toFixed(4)})`;
      } else if (ph === "settle") {
        portEl.style.opacity = "1";
        portEl.style.transition = "transform 0.95s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.35s ease";
        portEl.style.transform = `translate3d(-50%, calc(-50% + ${basePortY.toFixed(2)}px), 0) scale(${settledPortScaleX.toFixed(4)}, ${settledPortScaleY.toFixed(4)})`;
      } else {
        portEl.style.transition = "none";
        portEl.style.opacity = "1";
        const driftY = basePortY + p * 54;
        const scaleMult = 1 + p * 0.06;
        portEl.style.transform = `translate3d(-50%, calc(-50% + ${driftY.toFixed(2)}px), 0) scale(${(settledPortScaleX * scaleMult).toFixed(4)}, ${(settledPortScaleY * scaleMult).toFixed(4)})`;
      }

      // Monogram placement by phase + faster upward parallax drift on scroll
      const monoSettledY = settledPortCenterY - H / 2 - phBox / 2 - (mobile ? 24 : 30);
      if (ph === "line") {
        monoEl.style.opacity = "0";
        monoEl.style.transform = `translate(-50%, -50%) scaleY(0.05)`;
      } else if (ph === "monogram") {
        monoEl.style.opacity = "1";
        monoEl.style.transform = `translate(-50%, -50%) scaleY(1)`;
      } else if (ph === "fan") {
        monoEl.style.opacity = "1";
        monoEl.style.transform = `translate(-50%, calc(-50% - ${(phBox * 0.62).toFixed(1)}px)) scaleY(1)`;
      } else if (ph === "settle") {
        monoEl.style.opacity = "1";
        monoEl.style.transition = "transform 0.95s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.4s ease";
        monoEl.style.transform = `translate(-50%, calc(-50% + ${monoSettledY.toFixed(2)}px)) scaleY(1)`;
      } else {
        monoEl.style.transition = "none";
        const monoDriftY = monoSettledY - p * 68;
        const monoScale = 1 - p * 0.06;
        monoEl.style.opacity = (1 - p * 0.65).toFixed(3);
        monoEl.style.transform = `translate(-50%, calc(-50% + ${monoDriftY.toFixed(2)}px)) scale(${monoScale.toFixed(3)})`;
      }

      // 6-client thumbnail arc during "fan", collapse behind portrait on "settle"/"done"
      const total = projects.length;
      fanRefs.current.forEach((card, i) => {
        if (!card) return;
        const rel = i - (total - 1) / 2;
        if (ph === "fan") {
          const spreadX = mobile ? rel * 58 : rel * Math.min(205, W * 0.145);
          const arcY = -Math.pow(Math.abs(rel), 1.55) * (mobile ? 12 : 24) + (mobile ? 10 : 18);
          const rotY = -rel * 8;
          const rotZ = rel * 2.2;
          card.style.opacity = "1";
          card.style.transitionDelay = `${Math.abs(rel) * 55}ms`;
          card.style.transform = `translate3d(${spreadX.toFixed(1)}px, ${arcY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(1)`;
        } else if (ph === "settle") {
          card.style.opacity = "0";
          card.style.transitionDelay = "0ms";
          card.style.transform = `translate3d(0, ${basePortY.toFixed(1)}px, 0) scale(0.32)`;
        } else {
          card.style.opacity = "0";
          card.style.transitionDelay = "0ms";
          card.style.transform = `translate3d(0, 0, 0) scale(0.35)`;
        }
      });

      // Subtle dark veil fades in as #about-helix overlaps #hero
      veilEl.style.opacity = (p * 0.65).toFixed(3);
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const goal = getScrollProgress();
      const k = 1 - Math.exp(-dt / 85);
      cur += (goal - cur) * k;
      if (Math.abs(goal - cur) < 0.0001) cur = goal;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(() => draw());
    ro.observe(stage);

    cur = getScrollProgress();
    draw();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [projects.length]);

  // Keep fixed external .mw-header hidden while user is inside #hero
  React.useEffect(() => {
    const hero = rootRef.current;
    const header = document.querySelector(".mw-header") as HTMLElement | null;
    if (!hero || !header) return;

    const updateHeader = () => {
      const rect = hero.getBoundingClientRect();
      const pastHero = rect.bottom <= 100;
      header.classList.toggle("mw-header--hidden", !pastHero);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      header.classList.remove("mw-header--hidden");
    };
  }, []);

  const titleChars = Array.from(headline);

  return (
    <section
      ref={rootRef}
      id="hero"
      className={"sh-root" + (className ? " " + className : "")}
      data-phase={phase}
      style={{ ["--sh-accent" as string]: accent } as React.CSSProperties}
      aria-label="DEZINE LABS Hero"
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Anton&display=swap"
      />
      <style>{CSS}</style>

      <div ref={stageRef} className="sh-stage">
        <div className="sh-intro-dot-line" aria-hidden="true" />

        {/* Massive full-width top headline */}
        <div ref={titleRef} className="sh-title-wrap">
          <h1 className="sh-title" aria-label={headline}>
            {titleChars.map((ch, idx) =>
              ch === " " ? (
                <span key={idx} className="sh-title-sp" aria-hidden="true" />
              ) : (
                <span
                  key={idx}
                  className="sh-title-ch"
                  style={{ transitionDelay: `${Math.abs(idx - titleChars.length / 2) * 32}ms` }}
                  aria-hidden="true"
                >
                  {ch}
                </span>
              )
            )}
          </h1>
        </div>

        {/* Sub-header metadata / inline nav / ©2026 */}
        <div ref={metaRef} className="sh-meta">
          <div className="sh-meta-info">
            <span className="sh-meta-lbl">INFO:</span>
            <span>{infoText}</span>
          </div>

          <nav className="sh-meta-nav" aria-label="Hero Navigation">
            <span className="sh-meta-lbl">NAV:</span>
            <div className="sh-meta-links">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} data-cursor={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="sh-meta-copy">{copyright}</div>
        </div>

        {/* Intro arc of 6 client project thumbnails */}
        <div className="sh-fan" aria-hidden="true">
          {projects.slice(0, 6).map((proj, i) => (
            <div
              key={proj.src}
              ref={(el) => {
                fanRefs.current[i] = el;
              }}
              className="sh-fan-card"
            >
              <img src={proj.src} alt={proj.alt} loading="eager" draggable={false} />
            </div>
          ))}
        </div>

        {/* Framed B&W silhouette portrait */}
        <div className="sh-portrait-stage" aria-hidden="true">
          <div ref={portraitBoxRef} className="sh-portrait-box">
            <img
              src={portrait}
              alt={portraitAlt}
              className="sh-portrait-img"
              loading="eager"
              draggable={false}
            />
            <div className="sh-portrait-grain" />
          </div>
        </div>

        {/* Geometric DL monogram anchor */}
        <div className="sh-hero-core" aria-hidden="true">
          <div ref={monogramRef} className="sh-monogram-wrap">
            <DLMonogram className="sh-monogram-svg" />
          </div>
        </div>

        {/* Flanking bold intro bio around bottom-center portrait */}
        <div ref={bioRef} className="sh-bio">
          <div className="sh-bio-left">
            {bioLeft.map((line) => (
              <span key={line} className="sh-bio-line">
                {line}
              </span>
            ))}
          </div>
          <div className="sh-bio-spacer" aria-hidden="true" />
          <div className="sh-bio-right">
            {bioRight.map((line) => (
              <span key={line} className="sh-bio-line">
                {line}
              </span>
            ))}
          </div>
          <div className="sh-bio-bottom">{bioBottom}</div>
        </div>

        {/* Subtle dark veil fading in while next section slides over #hero */}
        <div ref={veilRef} className="sh-exit-veil" aria-hidden="true" />
      </div>
    </section>
  );
}
