"use client";

import * as React from "react";
import PlushTile from "@/components/originkit/ui/plush-tile";
import CursorRingField from "@/components/originkit/ui/cursor-ring-field";

export interface SuryaHeroProject {
  src: string;
  alt: string;
}

export interface SuryaHeroProps {
  headline?: string;
  zMark?: string;
  zMarkAlt?: string;
  projects?: SuryaHeroProject[];
  infoText?: string;
  copyright?: string;
  navLinks?: { label: string; href: string }[];
  bioLines?: string[];
  accent?: string;
  furColor?: string;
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

/* Interactive atmospheric CursorRingField background */
.sh-ring-bg {
  position: absolute;
  inset: 0;
  z-index: 2;
  opacity: 0;
  pointer-events: none;
  transition: opacity 1.1s ease 0.2s;
  will-change: opacity;
}

.sh-root[data-phase="fan"] .sh-ring-bg,
.sh-root[data-phase="settle"] .sh-ring-bg,
.sh-root[data-phase="done"] .sh-ring-bg {
  opacity: 0.62;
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
  top: 52%;
  height: 2px;
  background: #00dffe;
  transform: translate(-50%, -50%) scaleX(0);
  transform-origin: center center;
  z-index: 30;
  pointer-events: none;
  opacity: 0;
  width: clamp(110px, 11vw, 180px);
}

.sh-root[data-phase="line"] .sh-intro-dot-line {
  opacity: 1;
  animation: sh-line-expand 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.sh-root[data-phase="plush"] .sh-intro-dot-line,
.sh-root[data-phase="fan"] .sh-intro-dot-line,
.sh-root[data-phase="settle"] .sh-intro-dot-line,
.sh-root[data-phase="done"] .sh-intro-dot-line {
  opacity: 0;
  transition: opacity 0.3s ease;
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
  z-index: 25;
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

/* Center Interactive PlushTile fur "Z" showcase */
.sh-plush-wrap {
  position: absolute;
  left: 50%;
  top: 58%;
  width: clamp(240px, 34vmin, 430px);
  height: clamp(240px, 34vmin, 430px);
  transform: translate(-50%, -50%) scale(0.88);
  z-index: 18;
  opacity: 0;
  pointer-events: auto;
  will-change: transform, opacity;
  transition: opacity 0.65s ease, transform 0.85s cubic-bezier(0.19, 1, 0.22, 1);
  /* Feather outer square corners so CursorRingField glows seamlessly right around the fuzzy cushion */
  mask-image: radial-gradient(circle at center, #000 54%, rgba(0, 0, 0, 0.85) 68%, transparent 94%);
  -webkit-mask-image: radial-gradient(circle at center, #000 54%, rgba(0, 0, 0, 0.85) 68%, transparent 94%);
}

.sh-root[data-phase="plush"] .sh-plush-wrap,
.sh-root[data-phase="fan"] .sh-plush-wrap {
  opacity: 1;
  transform: translate(-50%, -54%) scale(1.04);
}

.sh-root[data-phase="settle"] .sh-plush-wrap {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.sh-root[data-phase="done"] .sh-plush-wrap {
  opacity: 1;
}

/* Agency bio anchored cleanly below the fur Z tile */
.sh-bio {
  position: absolute;
  left: 50%;
  bottom: clamp(18px, 2.8vh, 34px);
  transform: translateX(-50%);
  width: min(920px, calc(100% - var(--sh-g) * 2));
  z-index: 22;
  text-align: center;
  font-family: 'Anton', Impact, 'Arial Narrow', sans-serif;
  font-size: clamp(14px, 1.5vw, 22px);
  font-weight: 400;
  line-height: 1.12;
  letter-spacing: 0.01em;
  text-transform: uppercase;
  color: #edeae4;
  pointer-events: none;
  opacity: 0;
  will-change: transform, opacity;
  transition: opacity 0.65s ease 0.35s, transform 0.75s cubic-bezier(0.19, 1, 0.22, 1) 0.35s;
}

.sh-root[data-phase="settle"] .sh-bio,
.sh-root[data-phase="done"] .sh-bio {
  opacity: 1;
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
  .sh-plush-wrap {
    top: 56%;
    width: clamp(230px, 46vw, 340px);
    height: clamp(230px, 46vw, 340px);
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
  .sh-plush-wrap {
    top: 54%;
    width: clamp(240px, 68vw, 310px);
    height: clamp(240px, 68vw, 310px);
  }
  .sh-bio {
    font-size: 13px;
    line-height: 1.2;
    bottom: 24px;
  }
  .sh-fan-card {
    width: 82px;
  }
}
`;

const safeClamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function SuryaHero({
  headline = "DEZINE LABS",
  zMark = "/images/dezine-z-mark.png",
  zMarkAlt = "DEZINE LABS stylized cyan Z",
  projects = DEFAULT_PROJECTS,
  infoText = "CRAFTING BRAND IDENTITIES, INTERACTIVE WEBSITES, AND 3D MOTION SYSTEMS BUILT TO STAND OUT.",
  copyright = "©2026",
  navLinks = DEFAULT_NAV,
  bioLines = [
    "DEZINE LABS — AN INDEPENDENT CREATIVE STUDIO",
    "BUILDING DIGITAL BRANDS & WEB EXPERIENCES WORLDWIDE.",
  ],
  accent = "#7fa8ff",
  furColor = "#1B1D22",
  className,
}: SuryaHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const titleRef = React.useRef<HTMLDivElement | null>(null);
  const metaRef = React.useRef<HTMLDivElement | null>(null);
  const plushRef = React.useRef<HTMLDivElement | null>(null);
  const bioRef = React.useRef<HTMLDivElement | null>(null);
  const veilRef = React.useRef<HTMLDivElement | null>(null);
  const fanRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const [phase, setPhase] = React.useState<"line" | "plush" | "fan" | "settle" | "done">("line");
  const phaseRef = React.useRef<"line" | "plush" | "fan" | "settle" | "done">("line");
  phaseRef.current = phase;

  const setPhaseSafe = (p: "line" | "plush" | "fan" | "settle" | "done") => {
    phaseRef.current = p;
    setPhase(p);
  };

  // Intro choreography (~3.4s), or instant settled under prefers-reduced-motion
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
      window.setTimeout(() => setPhaseSafe("plush"), 600),
      window.setTimeout(() => setPhaseSafe("fan"), 1220),
      window.setTimeout(() => setPhaseSafe("settle"), 2250),
      window.setTimeout(() => setPhaseSafe("done"), 3400),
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
    const plushEl = plushRef.current;
    const bioEl = bioRef.current;
    const veilEl = veilRef.current;
    if (!root || !stage || !titleEl || !metaEl || !plushEl || !bioEl || !veilEl) return;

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

      // Multi-speed parallax exit
      if (ph === "done") {
        titleEl.style.transition = "none";
        metaEl.style.transition = "none";
        plushEl.style.transition = "none";
        bioEl.style.transition = "none";
        titleEl.style.transform = `translate3d(0, ${(-p * 140).toFixed(2)}px, 0)`;
        titleEl.style.opacity = (1 - p * 0.55).toFixed(3);
        metaEl.style.transform = `translate3d(0, ${(-p * 52).toFixed(2)}px, 0)`;
        metaEl.style.opacity = (1 - p * 0.85).toFixed(3);
        plushEl.style.transform = `translate3d(-50%, calc(-50% + ${(p * 62).toFixed(2)}px), 0) scale(${(1 - p * 0.06).toFixed(3)})`;
        plushEl.style.opacity = (1 - p * 0.5).toFixed(3);
        bioEl.style.transform = `translate3d(-50%, ${(p * 36).toFixed(2)}px, 0)`;
        bioEl.style.opacity = (1 - p * 0.8).toFixed(3);
      } else {
        titleEl.style.transform = "";
        titleEl.style.opacity = "";
        metaEl.style.transform = "";
        metaEl.style.opacity = "";
        plushEl.style.transform = "";
        plushEl.style.opacity = "";
        bioEl.style.transform = "";
        bioEl.style.opacity = "";
      }

      // 6-client thumbnail arc during "fan", collapse cleanly behind the fur Z tile
      const total = projects.length;
      fanRefs.current.forEach((card, i) => {
        if (!card) return;
        const rel = i - (total - 1) / 2;
        if (ph === "fan") {
          const spreadX = mobile ? rel * 58 : rel * Math.min(220, W * 0.16);
          const arcY = -Math.pow(Math.abs(rel), 1.5) * (mobile ? 12 : 24) + (mobile ? 28 : 44);
          const rotY = -rel * 8;
          const rotZ = rel * 2.2;
          card.style.opacity = "0.96";
          card.style.transitionDelay = `${Math.abs(rel) * 55}ms`;
          card.style.transform = `translate3d(${spreadX.toFixed(1)}px, ${arcY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(1)`;
        } else {
          card.style.opacity = "0";
          card.style.transitionDelay = "0ms";
          card.style.transform = `translate3d(0, 48px, 0) scale(0.32)`;
        }
      });

      // Subtle dark veil fades in as #about-helix overlaps #hero
      veilEl.style.opacity = (p * 0.65).toFixed(3);

      // Mark fixed hero occluded when completely covered by <main> so WebGL children pause GPU work
      const occluded = root.getBoundingClientRect().bottom <= -40;
      if (occluded) {
        if (stage.dataset.occluded !== "true") {
          stage.dataset.occluded = "true";
          stage.style.visibility = "hidden";
        }
      } else if (stage.dataset.occluded === "true") {
        stage.dataset.occluded = "false";
        stage.style.visibility = "";
      }
    };

    let lastGoal = -1;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const goal = getScrollProgress();
      const k = 1 - Math.exp(-dt / 85);
      cur += (goal - cur) * k;
      if (Math.abs(goal - cur) < 0.0001) cur = goal;
      if (cur !== lastGoal || goal !== cur) {
        lastGoal = cur;
        draw();
      }
      if (document.hidden || (goal >= 1 && cur >= 1 && root.getBoundingClientRect().bottom <= -40)) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", wake, { passive: true });
    document.addEventListener("visibilitychange", wake);
    const ro = new ResizeObserver(() => {
      draw();
      wake();
    });
    ro.observe(stage);

    cur = getScrollProgress();
    draw();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      document.removeEventListener("visibilitychange", wake);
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
        {/* Interactive Originkit CursorRingField background */}
        <div className="sh-ring-bg" aria-hidden="true">
          <CursorRingField
            background="#000000"
            colors={{ items: ["#00DFFE", "#7FA8FF", "#0A1020"] }}
            density={260}
            dotSize={110}
            speed={5}
            cameraDistance={160}
            ring={{ push: 35, width: 9, radius: 13, turbulence: 70 }}
          />
        </div>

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

        {/* Center-stage Interactive PlushTile fur cushion with DEZINE LABS stylized cyan Z */}
        <div ref={plushRef} className="sh-plush-wrap">
          <PlushTile
            image={{ src: zMark, alt: zMarkAlt }}
            background="#000000"
            furColor={furColor}
            scale={108}
            radius={48}
            puff={6}
            breeze={2.5}
            artwork={{ fit: "contain", size: 78, offsetY: 0 }}
            fur={{ density: 5, length: 6, lift: 5, frizz: 6, flow: "art" }}
            entrance={{ animate: true, delay: 0.15, duration: 1.5 }}
            response={{ reach: 5, strength: 6, parallax: 4, dragRotate: false, dragIntensity: 5 }}
            advanced={{
              glow: 44,
              lens: 20,
              seed: 0,
              clump: 28,
              crimp: 20,
              sheen: 30,
              bounce: 38,
              emboss: 58,
              shadow: 32,
              tipFade: 24,
              edgeFlow: 78,
              rimLight: 96,
              rimShare: 26,
              hairWidth: 0.85,
              rootShade: 62,
              undercoat: 20,
              depthShade: 46,
              keyFalloff: 72,
              lightAngle: 100,
              lightColor: "#E8F6FF",
              colorJitter: 20,
              lightHeight: 42,
            }}
          />
        </div>

        {/* Clean agency statement anchored below the fur Z tile */}
        <div ref={bioRef} className="sh-bio">
          {bioLines.map((line) => (
            <span key={line} className="sh-bio-line">
              {line}
            </span>
          ))}
        </div>

        {/* Subtle dark veil fading in while next section slides over #hero */}
        <div ref={veilRef} className="sh-exit-veil" aria-hidden="true" />
      </div>
    </section>
  );
}
