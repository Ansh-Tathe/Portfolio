"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/* ─────────────────────────────────────────────
   CONFIG & DATA
   ───────────────────────────────────────────── */
const TOTAL_FRAMES = 120;
const BG_COLOR = "#0e0c0b"; // dark charcoal matching frame corners

/* ─── Scroll-triggered text beats ─── */
const BEATS = [
  {
    id: "greeting",
    main: "Hello.",
    sub: null,
    inP: 0.00, peakP: 0.06, outP: 0.16,
    align: "center" as const,
    size: "clamp(4rem, 11vw, 10rem)",
  },
  {
    id: "name",
    main: "I'm Ansh Tathe.",
    sub: "CSE (AI & DS) Student · Pune, India",
    inP: 0.14, peakP: 0.20, outP: 0.32,
    align: "center" as const,
    size: "clamp(2.8rem, 7vw, 7rem)",
  },
  {
    id: "fullstack",
    main: "I build full-stack\napplications.",
    sub: "React · Next.js · Node.js · MongoDB",
    inP: 0.30, peakP: 0.37, outP: 0.49,
    align: "left" as const,
    size: "clamp(2.4rem, 6vw, 6rem)",
  },
  {
    id: "ai",
    main: "I train machine\nlearning models.",
    sub: "Python · Scikit-learn · Pandas · NumPy",
    inP: 0.47, peakP: 0.54, outP: 0.66,
    align: "right" as const,
    size: "clamp(2.4rem, 6vw, 6rem)",
  },
  {
    id: "craft",
    main: "I craft experiences\nthat feel alive.",
    sub: "Design. Motion. Interaction.",
    inP: 0.64, peakP: 0.71, outP: 0.82,
    align: "center" as const,
    size: "clamp(2.4rem, 5.5vw, 5.5rem)",
  },
  {
    id: "cta",
    main: "Let me show you\nwhat I've built.",
    sub: null,
    inP: 0.80, peakP: 0.87, outP: 0.98,
    align: "center" as const,
    size: "clamp(2.4rem, 5.5vw, 5.5rem)",
  },
];

/* ─── Deterministic particles ─── */
const PARTICLES = [
  { x: 8, y: 15, size: 1.5, dur: 6.2 },
  { x: 92, y: 22, size: 1.0, dur: 5.5 },
  { x: 18, y: 72, size: 2.0, dur: 7.1 },
  { x: 85, y: 68, size: 1.5, dur: 5.9 },
  { x: 45, y: 10, size: 1.0, dur: 6.8 },
  { x: 55, y: 88, size: 2.0, dur: 5.3 },
  { x: 5, y: 45, size: 1.0, dur: 7.5 },
  { x: 95, y: 50, size: 1.5, dur: 6.0 },
  { x: 30, y: 90, size: 1.0, dur: 5.7 },
  { x: 72, y: 8, size: 2.0, dur: 6.4 },
  { x: 60, y: 78, size: 1.0, dur: 7.2 },
  { x: 12, y: 35, size: 1.5, dur: 5.8 },
];

/* ─────────────────────────────────────────────
   COMPONENTS
   ───────────────────────────────────────────── */

function LoadingOverlay({ progress }: { progress: number }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: BG_COLOR }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
        <circle
          cx="32" cy="32" r="28"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 28}`}
          strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress / 100)}`}
          transform="rotate(-90 32 32)"
          style={{ transition: "stroke-dashoffset 0.15s linear" }}
        />
      </svg>
    </div>
  );
}

function MagneticButton({ children, className, href, onClick }: { children: React.ReactNode; className?: string; href?: string; onClick?: () => void; }) {
  const btnRef = useRef<HTMLElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    setPos({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.28,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.28,
    });
  }, []);

  const reset = useCallback(() => setPos({ x: 0, y: 0 }), []);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", reset);
    return () => {
      btn.removeEventListener("mousemove", handleMouseMove);
      btn.removeEventListener("mouseleave", reset);
    };
  }, [handleMouseMove, reset]);

  const magStyle = {
    transform: `translate(${pos.x}px, ${pos.y}px)`,
    transition: pos.x === 0 && pos.y === 0 ? "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)" : "transform 0.15s ease",
  };

  if (href) {
    return (
      <a ref={btnRef as React.Ref<HTMLAnchorElement>} href={href} className={className} style={magStyle}>
        {children}
      </a>
    );
  }
  return (
    <button ref={btnRef as React.Ref<HTMLButtonElement>} onClick={onClick} className={className} style={magStyle}>
      {children}
    </button>
  );
}

function Beat({ beat, progress }: { beat: (typeof BEATS)[0]; progress: ReturnType<typeof useSpring> }) {
  const opacity = useTransform(progress, [beat.inP, beat.peakP, beat.outP], [0, 1, 0]);
  const y = useTransform(progress, [beat.inP, beat.peakP], [36, 0]);

  const alignStyle = beat.align === "left"
    ? { textAlign: "left" as const, paddingLeft: "8vw" }
    : beat.align === "right"
      ? { textAlign: "right" as const, paddingRight: "8vw" }
      : { textAlign: "center" as const };

  return (
    <motion.div
      style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: beat.align === "left" ? "flex-start" : beat.align === "right" ? "flex-end" : "center",
        justifyContent: "center", padding: "0 32px", opacity, pointerEvents: "none", ...alignStyle,
      }}
    >
      <motion.h2 style={{ y, fontSize: beat.size, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0, color: "rgba(255,255,255,0.92)", fontFamily: "var(--font-sans)", whiteSpace: "pre-line", maxWidth: 900 }}>
        {beat.main}
      </motion.h2>
      {beat.sub && (
        <motion.p style={{ y, marginTop: 20, fontSize: "clamp(0.8rem, 1.4vw, 1rem)", color: "rgba(255,255,255,0.28)", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "monospace" }}>
          {beat.sub}
        </motion.p>
      )}
    </motion.div>
  );
}

function ScrollProgressBar({ progress }: { progress: ReturnType<typeof useSpring> }) {
  const scaleX = useTransform(progress, [0, 1], [0, 1]);
  return (
    <motion.div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 1, background: "rgba(124,106,255,0.6)", transformOrigin: "left", scaleX, zIndex: 200 }} />
  );
}


/* ─────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────── */
export default function KeyboardScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  /* ── Framer Motion scroll ── */
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20, restDelta: 0.001 });

  /* CTA section opacity: fade in at 88% */
  const ctaOpacity = useTransform(smoothProgress, [0.86, 0.94], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.86, 0.94], [30, 0]);

  /* Progress dots */
  const [activeBeat, setActiveBeat] = useState(0);

  /* ── Canvas draw ── */
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = Math.floor((cw - drawW) / 2);
    const dy = Math.floor((ch - drawH) / 2);

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }, []);

  /* ── Resize handler ── */
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    if (lastFrameRef.current >= 0) drawFrame(lastFrameRef.current);
  }, [drawFrame]);

  /* ── Subscribe to smooth scroll progress ── */
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v) => {
      // 1. Update text beats indicator
      for (let i = BEATS.length - 1; i >= 0; i--) {
        if (v >= BEATS[i].inP) {
          setActiveBeat(i);
          break;
        }
      }

      // 2. Update canvas frames
      if (!isLoaded) return;
      const frameIndex = Math.min(
        Math.max(Math.round(v * (TOTAL_FRAMES - 1)), 0),
        TOTAL_FRAMES - 1
      );
      if (frameIndex === lastFrameRef.current) return;
      lastFrameRef.current = frameIndex;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
    });
    return () => {
      unsubscribe();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [smoothProgress, isLoaded, drawFrame]);

  /* ── Setup mouse move ── */
  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  /* ── Preload images ── */
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    imagesRef.current = images;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}_delay-0.04s.webp`;
      img.onload = () => {
        if (cancelled) return;
        loaded++;
        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (loaded === TOTAL_FRAMES) {
          setIsLoaded(true);
          lastFrameRef.current = 0;
          requestAnimationFrame(() => drawFrame(0));
        }
      };
      img.onerror = () => {
        if (cancelled) return;
        loaded++;
        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100));
        if (loaded === TOTAL_FRAMES) setIsLoaded(true);
      };
      images[i] = img;
    }
    return () => { cancelled = true; };
  }, [drawFrame]);

  /* ── ResizeObserver ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [handleResize]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* Loading overlay */}
      {!isLoaded && <LoadingOverlay progress={loadProgress} />}

      <ScrollProgressBar progress={smoothProgress} />

      {/* Sticky canvas scroll container */}
      <div
        id="hero"
        ref={containerRef}
        className="relative"
        style={{ height: "400vh", backgroundColor: BG_COLOR }}
      >
        {/* Sticky viewport */}
        <div
          className="sticky top-0 w-full overflow-hidden"
          style={{ height: "100vh", backgroundColor: BG_COLOR }}
        >
          {/* 1. Canvas at the bottom */}
          <canvas
            ref={canvasRef}
            className="w-full h-full absolute inset-0"
            style={{ display: "block", backgroundColor: BG_COLOR, zIndex: 0 }}
          />

          {/* 2. Overlays & Particles */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
            {/* Ambient glows to ensure text is readable over the image */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(14,12,11,0.4)" }} />
            <div style={{
              position: "absolute", top: "8%", left: "18%", width: 700, height: 700, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(124,106,255,0.07) 0%, transparent 70%)", filter: "blur(70px)",
            }} />
            <div style={{
              position: "absolute", bottom: "10%", right: "12%", width: 500, height: 500, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(45,212,191,0.06) 0%, transparent 70%)", filter: "blur(60px)",
            }} />
            {isClient && (
              <div style={{
                position: "absolute", width: 600, height: 600, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(124,106,255,0.10) 0%, transparent 70%)",
                filter: "blur(50px)", pointerEvents: "none", left: mousePos.x - 300, top: mousePos.y - 300,
                transition: "left 0.8s ease, top 0.8s ease",
              }} />
            )}
            {/* Particles */}
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                style={{
                  position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
                  borderRadius: "50%", background: "rgba(255,255,255,0.2)",
                  animation: `float ${p.dur}s ease-in-out ${i * 0.3}s infinite`, pointerEvents: "none",
                }}
              />
            ))}
          </div>

          {/* 3. Text beats */}
          <div style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: "none" }}>
            {BEATS.map((beat) => (
              <Beat key={beat.id} beat={beat} progress={smoothProgress} />
            ))}
          </div>

          {/* 4. CTA block (final beat) */}
          <motion.div
            style={{
              position: "absolute", inset: 0, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", opacity: ctaOpacity, pointerEvents: "none", zIndex: 30
            }}
          >
            <motion.div style={{ y: ctaY }} className="label-tag">
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 8px rgba(74,222,128,0.7)", display: "inline-block" }} />
              Available for opportunities
            </motion.div>
            <motion.h1 style={{ y: ctaY, fontSize: "clamp(3.5rem, 9vw, 8.5rem)", fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 0.92, color: "rgba(255,255,255,0.93)", textAlign: "center", marginBottom: 20, fontFamily: "var(--font-sans)" }}>
              PORTFOLIO WEBSITE
            </motion.h1>
            <motion.div style={{ y: ctaY, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
              {["CSE (AI & DS) Student", "Full Stack Developer", "UI/UX Enthusiast"].map((role, i) => (
                <span key={role} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: "clamp(0.8rem, 1.4vw, 1rem)", color: "rgba(255,255,255,0.65)", fontWeight: 400, letterSpacing: "0.01em" }}>{role}</span>
                  {i < 2 && <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.18)", flexShrink: 0 }} />}
                </span>
              ))}
            </motion.div>
            <motion.p style={{ y: ctaY, fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)", color: "rgba(255,255,255,0.48)", lineHeight: 1.6, maxWidth: 520, textAlign: "center", marginBottom: 44, letterSpacing: "0.01em" }}>
              "I craft immersive digital experiences through code and creativity."
            </motion.p>
            <motion.div style={{ y: ctaY, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", pointerEvents: "auto" }}>
              <MagneticButton className="btn-primary" onClick={() => scrollTo("projects")}>
                Explore Projects
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </MagneticButton>
              <MagneticButton className="btn-ghost" href="/resume.pdf">Download Resume</MagneticButton>
              <MagneticButton className="btn-ghost" onClick={() => scrollTo("contact")}>Get In Touch</MagneticButton>
            </motion.div>
          </motion.div>

          {/* 5. Beat progress dots & Scroll Hint */}
          <div style={{ position: "absolute", right: 28, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 10, zIndex: 40 }}>
            {BEATS.map((beat, i) => (
              <div key={beat.id} style={{ width: activeBeat === i ? 6 : 4, height: activeBeat === i ? 6 : 4, borderRadius: "50%", background: activeBeat === i ? "rgba(124,106,255,0.8)" : "rgba(255,255,255,0.15)", transition: "all 0.3s ease" }} />
            ))}
          </div>
          <motion.div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: useTransform(smoothProgress, [0, 0.06], [1, 0]), zIndex: 40 }}>
            <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.4))", animation: "float 2s ease-in-out infinite" }} />
            <span style={{ fontSize: "0.58rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>Scroll</span>
          </motion.div>

          {/* 6. Bottom fade into next section */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 160, background: "linear-gradient(to bottom, transparent, #080808)", pointerEvents: "none", zIndex: 50 }} />
        </div>
      </div>
    </>
  );
}
