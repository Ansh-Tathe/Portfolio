"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 3, suffix: "+", label: "Projects Built", sub: "From web apps to ML models" },
  { value: 15, suffix: "+", label: "Technologies", sub: "Across the full stack" },
  { value: 500, suffix: "+", label: "Coding Hours", sub: "And counting every day" },
  { value: 100, suffix: "%", label: "Learning Drive", sub: "Never stopping, ever" },
];

function AnimatedCounter({ target, suffix, isInView }: { target: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!isInView || hasRun.current) return;
    hasRun.current = true;

    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCount(Math.min(Math.round(increment * step), target));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return <>{count}{suffix}</>;
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-pad" style={{ background: "#080808" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }} ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} style={{ textAlign: "center", marginBottom: 64 }}
        >
          <div className="label-tag" style={{ display: "inline-flex", marginBottom: 20 }}>
            Achievements
          </div>
          <h2 className="display-md">
            Numbers that{" "}
            <em style={{ color: "rgba(124,106,255,0.8)", fontStyle: "italic" }}>reflect</em>
            {" "}the work.
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 1,
          background: "rgba(255,255,255,0.05)",
          borderRadius: 24,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.07)",
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
              style={{
                padding: "48px 32px",
                background: "rgba(255,255,255,0.02)",
                borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                position: "relative",
                overflow: "hidden",
                transition: "background 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
            >
              {/* Watermark */}
              <div style={{
                position: "absolute", top: -10, right: -8,
                fontSize: 90, fontWeight: 900, color: "rgba(255,255,255,0.025)",
                fontFamily: "monospace", lineHeight: 1, userSelect: "none", letterSpacing: "-0.05em",
              }}>
                0{i + 1}
              </div>

              <div style={{
                fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                fontWeight: 800, letterSpacing: "-0.04em",
                color: "rgba(255,255,255,0.92)", marginBottom: 10,
              }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} isInView={inView} />
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>
                {stat.label}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
