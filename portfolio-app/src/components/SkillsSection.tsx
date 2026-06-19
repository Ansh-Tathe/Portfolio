"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const skillCategories = [
  {
    name: "Frontend",
    icon: "◈",
    color: "rgba(124,106,255,0.15)",
    borderColor: "rgba(124,106,255,0.3)",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind", "Framer Motion"],
  },
  {
    name: "Backend",
    icon: "⚙",
    color: "rgba(45,212,191,0.1)",
    borderColor: "rgba(45,212,191,0.25)",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    name: "Programming",
    icon: "{ }",
    color: "rgba(245,158,11,0.1)",
    borderColor: "rgba(245,158,11,0.25)",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript"],
  },
  {
    name: "Databases",
    icon: "⊞",
    color: "rgba(239,68,68,0.1)",
    borderColor: "rgba(239,68,68,0.25)",
    skills: ["MySQL", "MongoDB"],
  },
  {
    name: "AI & Data Science",
    icon: "◉",
    color: "rgba(124,106,255,0.15)",
    borderColor: "rgba(124,106,255,0.3)",
    skills: ["Machine Learning", "Pandas", "NumPy", "Scikit-learn", "Data Analysis"],
  },
  {
    name: "Tools",
    icon: "⌘",
    color: "rgba(45,212,191,0.1)",
    borderColor: "rgba(45,212,191,0.25)",
    skills: ["Git", "GitHub", "VS Code", "Figma"],
  },
];

function SkillCard({ category, index }: { category: typeof skillCategories[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="hover"
      style={{
        padding: "28px",
        background: hovered ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? category.borderColor : "rgba(255,255,255,0.07)"}`,
        borderRadius: 20,
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "all 0.3s ease",
      }}
    >
      {/* Hover glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at top left, ${category.color} 0%, transparent 60%)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20, position: "relative" }}>
        <div style={{
          width: 38, height: 38,
          background: hovered ? category.color : "rgba(255,255,255,0.04)",
          border: `1px solid ${hovered ? category.borderColor : "rgba(255,255,255,0.08)"}`,
          borderRadius: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14,
          color: hovered ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)",
          fontFamily: "monospace",
          transition: "all 0.3s ease",
        }}>
          {category.icon}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>
            {category.name}
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em" }}>
            {category.skills.length} skills
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 18 }} />

      {/* Skills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, position: "relative" }}>
        {category.skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.08 + i * 0.05, duration: 0.35 }}
            style={{
              padding: "5px 14px",
              background: hovered ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 100,
              fontSize: 12,
              fontWeight: 500,
              color: "rgba(255,255,255,0.55)",
              transition: "all 0.25s ease",
              letterSpacing: "0.02em",
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="section-pad"
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Header */}
        <div ref={ref} style={{ marginBottom: 64 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }} className="label-tag" style={{ marginBottom: 24 }}
          >
            Skills & Technologies
          </motion.div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }} className="display-md" style={{ maxWidth: 500 }}
            >
              Tools of the{" "}
              <em style={{ color: "rgba(45,212,191,0.8)", fontStyle: "italic" }}>trade.</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ maxWidth: 320, fontSize: 15, color: "rgba(255,255,255,0.3)", lineHeight: 1.7 }}
            >
              A curated set of technologies I use to bring ideas to life — from data pipelines to pixel-perfect interfaces.
            </motion.p>
          </div>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {skillCategories.map((cat, i) => (
            <SkillCard key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
