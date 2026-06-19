"use client";
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    year: "2024",
    title: "Learning Foundations",
    subtitle: "The Starting Point",
    description: "Dove deep into programming fundamentals — C, C++, data structures, and algorithms. Discovered my passion for technology and started exploring the web development landscape.",
    tags: ["C", "C++", "HTML/CSS", "JavaScript Basics"],
    status: "completed" as const,
    accent: "rgba(255,255,255,0.25)",
  },
  {
    year: "2025",
    title: "Building Real Projects",
    subtitle: "Where Theory Meets Practice",
    description: "Transitioned from learning to building. Created the Anantam Registration Platform, started working with React and Node.js, and began exploring databases and APIs in real-world contexts.",
    tags: ["React", "Node.js", "MongoDB", "Express", "Git"],
    status: "completed" as const,
    accent: "rgba(255,255,255,0.25)",
  },
  {
    year: "2026",
    title: "AI & Data Science Specialization",
    subtitle: "Current Focus",
    description: "Deepening expertise in machine learning, data analytics, and AI engineering. Building projects that blend data science with modern web technologies to create intelligent applications.",
    tags: ["Python", "ML", "Pandas", "NumPy", "Data Analysis"],
    status: "current" as const,
    accent: "rgba(124,106,255,0.8)",
  },
  {
    year: "Future",
    title: "Software Engineer / AI Engineer",
    subtitle: "The Destination",
    description: "Working towards a role where I can solve meaningful problems at scale — building AI-driven products, contributing to open source, and making a genuine impact through technology.",
    tags: ["Full Stack", "MLOps", "System Design", "Leadership"],
    status: "upcoming" as const,
    accent: "rgba(255,255,255,0.1)",
  },
];

function TimelineItem({ item, index, isLast }: { item: typeof timeline[0]; index: number; isLast: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const isCurrent = item.status === "current";
  const isUpcoming = item.status === "upcoming";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: index * 0.12 }}
      style={{ display: "grid", gridTemplateColumns: "80px 36px 1fr", gap: "0 20px", paddingBottom: isLast ? 0 : 52 }}
    >
      {/* Year */}
      <div style={{ textAlign: "right", paddingTop: 4 }}>
        <span style={{
          fontSize: 13, fontWeight: 600, fontFamily: "monospace",
          color: isCurrent ? "#7c6aff" : isUpcoming ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.3)",
        }}>
          {item.year}
        </span>
      </div>

      {/* Line & Dot */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <motion.div
          className="timeline-dot"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.12 + 0.2, duration: 0.4 }}
          style={{
            width: isCurrent ? 14 : 10,
            height: isCurrent ? 14 : 10,
            borderRadius: "50%",
            background: isCurrent ? "#7c6aff" : isUpcoming ? "transparent" : "rgba(255,255,255,0.25)",
            border: isUpcoming ? "1.5px dashed rgba(255,255,255,0.15)" : isCurrent ? "none" : "none",
            boxShadow: isCurrent ? "0 0 20px rgba(124,106,255,0.5)" : "none",
            flexShrink: 0,
            zIndex: 1,
            marginTop: 4,
          }}
        />
        {/* The animated line segment */}
        {!isLast && (
          <div
            className={`timeline-line-${index}`}
            style={{
              width: 1,
              flex: 1,
              background: `linear-gradient(to bottom, ${isCurrent ? "rgba(124,106,255,0.4)" : "rgba(255,255,255,0.1)"}, rgba(255,255,255,0.02))`,
              marginTop: 8,
              transformOrigin: "top",
            }}
          />
        )}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: isLast ? 0 : 8 }}>
        <div style={{ marginBottom: 6 }}>
          <span style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)" }}>
            {item.subtitle}
          </span>
        </div>
        <h3 style={{
          fontSize: "clamp(17px, 2vw, 22px)",
          fontWeight: 700, letterSpacing: "-0.025em",
          color: isCurrent ? "rgba(255,255,255,0.95)" : isUpcoming ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.75)",
          marginBottom: 12,
        }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.75, color: isUpcoming ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.4)", marginBottom: 16, maxWidth: 480 }}>
          {item.description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {item.tags.map((tag) => (
            <span key={tag} style={{
              fontSize: 11, padding: "4px 12px",
              background: isCurrent ? "rgba(124,106,255,0.1)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${isCurrent ? "rgba(124,106,255,0.25)" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 100,
              color: isCurrent ? "rgba(124,106,255,0.8)" : "rgba(255,255,255,0.25)",
              fontFamily: "monospace",
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const sectionRef = useRef<HTMLElement>(null);

  // GSAP: animate the vertical connecting lines on scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      timeline.forEach((_, i) => {
        const line = sectionRef.current?.querySelector(`.timeline-line-${i}`) as HTMLElement;
        if (!line) return;
        gsap.from(line, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            end: "bottom 20%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="section-pad"
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div
          ref={ref}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 64, marginBottom: 80, alignItems: "end" }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }} className="label-tag" style={{ marginBottom: 24 }}
            >
              Experience & Journey
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }} className="display-md"
            >
              The road{" "}
              <em style={{ color: "rgba(45,212,191,0.8)", fontStyle: "italic" }}>so far.</em>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 15, color: "rgba(255,255,255,0.3)", lineHeight: 1.75 }}
          >
            A timeline of my engineering journey — from writing my first line of code
            to building production applications and specializing in AI.
          </motion.p>
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: 680 }}>
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} item={item} index={i} isLast={i === timeline.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
