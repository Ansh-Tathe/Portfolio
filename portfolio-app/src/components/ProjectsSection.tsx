"use client";
import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence, LayoutGroup } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

const projects = [
  {
    id: "01",
    name: "Anantam Registration Platform",
    category: "Full Stack",
    tag: "Web Development",
    description: "A professional event registration and management platform featuring QR-based check-in, real-time dashboard analytics, and email automation for seamless attendee onboarding.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind"],
    year: "2025",
    status: "Live",
    accent: "rgba(124,106,255,0.15)",
    accentBorder: "rgba(124,106,255,0.3)",
    emoji: "⚡",
    github: "https://github.com/AnshTathe",
    live: "#",
  },
  {
    id: "02",
    name: "AI/DS Academic Projects",
    category: "Machine Learning",
    tag: "AI Projects",
    description: "End-to-end machine learning and data analytics projects covering predictive modeling, exploratory data analysis, and visualization built using Python's data ecosystem.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    year: "2025",
    status: "GitHub",
    accent: "rgba(45,212,191,0.12)",
    accentBorder: "rgba(45,212,191,0.3)",
    emoji: "◉",
    github: "https://github.com/AnshTathe",
    live: "#",
  },
  {
    id: "03",
    name: "Full Stack Web Applications",
    category: "Frontend · Backend",
    tag: "Web Development",
    description: "A portfolio of modern, responsive web applications spanning e-commerce, dashboards, and SaaS interfaces — built with production-grade architecture and user-centric design.",
    tech: ["Next.js", "TypeScript", "MySQL", "Tailwind", "REST API"],
    year: "2024–25",
    status: "Various",
    accent: "rgba(245,158,11,0.1)",
    accentBorder: "rgba(245,158,11,0.3)",
    emoji: "◈",
    github: "https://github.com/AnshTathe",
    live: "#",
  },
];

const FILTERS = ["All", "Web Development", "AI Projects", "Hackathons", "UI/UX"];

/* ── 3D Tilt Card ── */
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -12;
    setTilt({ x, y });
  }, []);

  const resetTilt = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: index * 0.15 }}
      layout
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={resetTilt}
      data-cursor="hover"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? project.accentBorder : "rgba(255,255,255,0.07)"}`,
        borderRadius: 24,
        overflow: "hidden",
        cursor: "default",
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovered ? "translateY(-6px)" : "translateY(0)"}`,
        transition: hovered
          ? "transform 0.15s ease, border-color 0.3s ease, box-shadow 0.3s ease"
          : "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered ? `0 30px 80px rgba(0,0,0,0.5), 0 0 40px ${project.accent}` : "none",
      }}
    >
      {/* Visual header */}
      <div style={{
        height: 200,
        background: `linear-gradient(135deg, ${project.accent} 0%, rgba(255,255,255,0.02) 100%)`,
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}>
        {/* Grid pattern */}
        <svg style={{ position: "absolute", inset: 0, opacity: 0.07 }} width="100%" height="100%">
          <defs>
            <pattern id={`grid-${project.id}`} width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        </svg>

        {/* Emoji icon */}
        <motion.div
          animate={hovered ? { scale: 1.1, opacity: 1 } : { scale: 1, opacity: 0.7 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 48,
          }}
        >
          {project.emoji}
        </motion.div>

        {/* Top badges */}
        <div style={{ position: "absolute", top: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between" }}>
          <span style={{
            fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
            background: "rgba(0,0,0,0.4)", padding: "4px 10px", borderRadius: 100,
            backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)",
          }}>
            {project.category}
          </span>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>
            {project.year}
          </span>
        </div>

        {/* Large number watermark */}
        <div style={{
          position: "absolute", bottom: 12, right: 16,
          fontSize: 56, fontWeight: 900, color: "rgba(255,255,255,0.04)",
          fontFamily: "monospace", lineHeight: 1, userSelect: "none", letterSpacing: "-0.05em",
        }}>
          {project.id}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "28px" }}>
        <h3 style={{ fontSize: "clamp(17px, 2vw, 21px)", fontWeight: 700, letterSpacing: "-0.025em", color: "rgba(255,255,255,0.9)", marginBottom: 10 }}>
          {project.name}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.4)", marginBottom: 20 }}>
          {project.description}
        </p>

        {/* Tech */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              fontSize: 11, padding: "4px 12px",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 100, color: "rgba(255,255,255,0.4)", letterSpacing: "0.04em", fontFamily: "monospace",
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <a
            href={project.live}
            className="btn-primary"
            style={{ flex: 1, justifyContent: "center", fontSize: 13, padding: "10px 16px" }}
          >
            <ArrowUpRight size={13} /> Live Demo
          </a>
          <a
            href={project.github}
            target="_blank" rel="noopener noreferrer"
            className="btn-ghost"
            style={{ padding: "10px 16px" }}
          >
            <GithubIcon size={15} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.tag === activeFilter);

  return (
    <section id="projects" className="section-pad" style={{ background: "#080808" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div ref={ref} style={{ marginBottom: 56 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }} className="label-tag" style={{ marginBottom: 24 }}
          >
            Featured Projects
          </motion.div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 40 }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }} className="display-md"
            >
              Work that{" "}
              <em style={{ color: "rgba(124,106,255,0.85)", fontStyle: "italic" }}>speaks.</em>
            </motion.h2>

            <motion.a
              href="https://github.com/AnshTathe" target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "rgba(255,255,255,0.3)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.75)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
            >
              View all on GitHub <ArrowUpRight size={14} />
            </motion.a>
          </div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                data-cursor="hover"
                style={{
                  padding: "8px 18px",
                  background: activeFilter === f ? "rgba(255,255,255,0.1)" : "transparent",
                  border: `1px solid ${activeFilter === f ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: 100,
                  fontSize: 13,
                  fontWeight: activeFilter === f ? 600 : 400,
                  color: activeFilter === f ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Grid */}
        <LayoutGroup>
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}
            >
              {filtered.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </section>
  );
}
