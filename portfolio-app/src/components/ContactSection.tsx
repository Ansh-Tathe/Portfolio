"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Mail, ArrowUpRight, Copy, Check, AtSign } from "lucide-react";

function LinkedinIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 18, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

const socialLinks = [
  { Icon: (props: any) => <Mail {...props} />, label: "Email", value: "anshtathe@gmail.com", href: "mailto:anshtathe@gmail.com", action: "copy" as const },
  { Icon: LinkedinIcon, label: "LinkedIn", value: "linkedin.com/in/anshtathe", href: "https://linkedin.com/in/anshtathe", action: "open" as const },
  { Icon: GithubIcon, label: "GitHub", value: "github.com/AnshTathe", href: "https://github.com/AnshTathe", action: "open" as const },
  { Icon: (props: any) => <AtSign {...props} />, label: "Instagram", value: "@ansh.tathe", href: "https://instagram.com/ansh.tathe", action: "open" as const },
];

function SocialLink({ link, index }: { link: typeof socialLinks[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const Icon = link.Icon;

  const handleClick = () => {
    if (link.action === "copy") {
      navigator.clipboard.writeText(link.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else {
      window.open(link.href, "_blank", "noopener noreferrer");
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.4, 0, 0.2, 1] }}
    >
      <button
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-cursor="hover"
        style={{
          width: "100%",
          background: hovered ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `1px solid ${hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.07)"}`,
          borderRadius: 16,
          padding: "18px 22px",
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: 18,
          transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: hovered ? "translateY(-2px)" : "translateY(0)",
          textAlign: "left",
          boxShadow: hovered ? "0 12px 40px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: hovered ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
          border: `1px solid ${hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.07)"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "all 0.25s ease",
        }}>
          <Icon size={17} color={hovered ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)"} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 3 }}>
            {link.label}
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: hovered ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)" }}>
            {link.value}
          </div>
        </div>
        <div style={{ color: hovered ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.2)", transition: "all 0.25s ease" }}>
          {link.action === "copy" ? (
            copied ? <Check size={15} color="#4ade80" /> : <Copy size={15} />
          ) : (
            <ArrowUpRight size={15} />
          )}
        </div>
      </button>
    </motion.div>
  );
}

/* ── Contact Form ── */
function ContactForm() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = (field: string) => ({
    width: "100%",
    background: focused === field ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.03)",
    border: `1px solid ${focused === field ? "rgba(124,106,255,0.4)" : "rgba(255,255,255,0.08)"}`,
    borderRadius: 12,
    padding: "14px 18px",
    color: "rgba(255,255,255,0.88)",
    fontSize: 14,
    fontFamily: "var(--font-sans)",
    outline: "none",
    transition: "all 0.25s ease",
    display: "block",
    boxShadow: focused === field ? "0 0 0 3px rgba(124,106,255,0.1)" : "none",
  });

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          style={{
            padding: "48px 32px",
            textAlign: "center",
            background: "rgba(74,222,128,0.04)",
            border: "1px solid rgba(74,222,128,0.15)",
            borderRadius: 20,
          }}
        >
          <div style={{ fontSize: 40, marginBottom: 16 }}>✓</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.9)", marginBottom: 12 }}>
            Message Received
          </h3>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>
            Thanks for reaching out, {fields.name || "friend"}. I'll get back to you soon!
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: 8 }}>
                Name
              </label>
              <input
                type="text" required placeholder="Your name"
                value={fields.name}
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                onChange={(e) => setFields((p) => ({ ...p, name: e.target.value }))}
                style={inputStyle("name")}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: 8 }}>
                Email
              </label>
              <input
                type="email" required placeholder="your@email.com"
                value={fields.email}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                onChange={(e) => setFields((p) => ({ ...p, email: e.target.value }))}
                style={inputStyle("email")}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)", display: "block", marginBottom: 8 }}>
              Message
            </label>
            <textarea
              required rows={5} placeholder="Tell me about your project or opportunity..."
              value={fields.message}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              onChange={(e) => setFields((p) => ({ ...p, message: e.target.value }))}
              style={{ ...inputStyle("message"), resize: "vertical", minHeight: 120 }}
            />
          </div>

          <motion.button
            type="submit"
            className="btn-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ width: "100%", justifyContent: "center", padding: "15px 28px", fontSize: 14 }}
          >
            Send Message
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}
    >
      {/* Background accent */}
      <div style={{
        position: "absolute", bottom: -200, left: "50%", transform: "translateX(-50%)",
        width: 700, height: 500,
        background: "radial-gradient(ellipse, rgba(124,106,255,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 80, alignItems: "start" }}>
          {/* Left */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }} className="label-tag" style={{ marginBottom: 32 }}
            >
              Get in Touch
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }} className="display-md" style={{ marginBottom: 24, lineHeight: 1.1 }}
            >
              Let's Build Something{" "}
              <em style={{ color: "rgba(124,106,255,0.8)", fontStyle: "italic" }}>Extraordinary.</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.35)", maxWidth: 420, marginBottom: 40 }}
            >
              Whether you're a recruiter looking for a passionate engineer, a fellow developer
              wanting to collaborate, or just someone who wants to connect — I'd love to hear from you.
            </motion.p>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "11px 18px",
                background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)",
                borderRadius: 12, marginBottom: 40,
              }}
            >
              <div style={{
                width: 7, height: 7, borderRadius: "50%", background: "#4ade80",
                boxShadow: "0 0 10px rgba(74,222,128,0.6)",
                animation: "ping-slow 2s ease-in-out infinite",
              }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
                Available for internships & freelance projects
              </span>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              {socialLinks.map((link, i) => (
                <SocialLink key={link.label} link={link} index={i} />
              ))}
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 24,
              padding: "36px",
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.88)", marginBottom: 8 }}>
              Send a Message
            </h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", marginBottom: 28 }}>
              I typically respond within 24 hours.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
