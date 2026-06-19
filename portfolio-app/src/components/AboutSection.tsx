"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const journey = [
  { icon: "◎", label: "Curiosity" },
  { icon: "◈", label: "Learning" },
  { icon: "◉", label: "Building" },
  { icon: "✦", label: "Experimenting" },
  { icon: "▲", label: "Growing" },
];

const stats = [
  { value: "2nd", label: "Year of Eng." },
  { value: "3+", label: "Projects" },
  { value: "10+", label: "Technologies" },
  { value: "∞", label: "Curiosity" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number], delay: i * 0.1 },
  }),
};

const titleParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

const titleChar = {
  hidden: { y: "120%", opacity: 0, rotateZ: 5 },
  visible: {
    y: "0%", opacity: 1, rotateZ: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-pad" style={{ background: "#080808" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Awwwards-style animated Title */}
        <motion.div
          ref={ref}
          variants={titleParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ marginBottom: 100, overflow: "hidden", display: "flex", justifyContent: "center" }}
        >
          {"ANSH TATHE".split("").map((char, i) => (
            <motion.span
              key={i}
              variants={titleChar}
              style={{
                display: "inline-block",
                fontSize: "clamp(4rem, 12vw, 11rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 0.9,
                color: "rgba(255,255,255,0.95)",
                fontFamily: "var(--font-sans)",
                marginRight: char === " " ? "clamp(1rem, 3vw, 3rem)" : "0",
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 80,
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div>
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} className="label-tag">
              About
            </motion.div>

            <motion.h2
              custom={1} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              className="display-md"
              style={{ marginBottom: 32, lineHeight: 1.1 }}
            >
              Passionate about the{" "}
              <em style={{ color: "rgba(124,106,255,0.85)", fontStyle: "italic" }}>intersection</em>
              {" "}of AI and engineering.
            </motion.h2>

            {/* Stats grid */}
            <motion.div
              custom={2} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 1,
                background: "rgba(255,255,255,0.05)",
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  style={{
                    padding: "24px 20px",
                    background: "rgba(255,255,255,0.03)",
                    borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
                    borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  }}
                >
                  <div style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, letterSpacing: "-0.04em", color: "rgba(255,255,255,0.92)", marginBottom: 4 }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: "0.05em" }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Journey path */}
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} style={{ marginTop: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 20 }}>
                The journey
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {journey.map((step, i) => (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: i === journey.length - 1 ? "rgba(124,106,255,0.2)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${i === journey.length - 1 ? "rgba(124,106,255,0.5)" : "rgba(255,255,255,0.08)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, color: i === journey.length - 1 ? "#7c6aff" : "rgba(255,255,255,0.3)",
                      }}>
                        {step.icon}
                      </div>
                      {i < journey.length - 1 && (
                        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.07)", margin: "2px 0" }} />
                      )}
                    </div>
                    <span style={{ fontSize: 13, color: i === journey.length - 1 ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.3)", fontWeight: i === journey.length - 1 ? 600 : 400 }}>
                      {step.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Story */}
          <motion.div custom={1} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} style={{ paddingTop: 8 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              <p style={{ fontSize: "clamp(16px, 1.6vw, 19px)", lineHeight: 1.8, color: "rgba(255,255,255,0.55)", fontWeight: 400 }}>
                I'm Ansh — a second-year Computer Science student specializing in{" "}
                <span style={{ color: "rgba(255,255,255,0.88)", fontWeight: 500 }}>AI & Data Science</span>{" "}
                from Pune, India. My journey started with curiosity about how things work under the hood,
                and quickly evolved into a deep obsession with building things that actually matter.
              </p>

              <p style={{ fontSize: "clamp(15px, 1.4vw, 17px)", lineHeight: 1.8, color: "rgba(255,255,255,0.4)" }}>
                Whether it's designing a full-stack web application from scratch, training a machine
                learning model, or diving deep into data to find patterns — I thrive on the challenge
                of turning complex problems into elegant, functional solutions.
              </p>

              <p style={{ fontSize: "clamp(15px, 1.4vw, 17px)", lineHeight: 1.8, color: "rgba(255,255,255,0.4)" }}>
                I believe the best engineers are those who never stop learning. Every line of code
                is an opportunity to improve — and I take that seriously.
              </p>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                {["Problem Solver", "Continuous Learner", "Open Source", "AI Enthusiast", "Builder"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "6px 16px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 100,
                      fontSize: 12,
                      color: "rgba(255,255,255,0.45)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
