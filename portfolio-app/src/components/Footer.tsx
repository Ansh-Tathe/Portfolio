"use client";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "28px 32px",
      background: "#080808",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
      }}>
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* AT Logo */}
          <div style={{
            width: 28, height: 28, background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 7,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 800, fontSize: 10, letterSpacing: "-0.05em" }}>AT</span>
          </div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.22)" }}>
            © {year} — Designed & Developed by{" "}
            <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>Ansh Tathe</span>
          </p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.14)", fontFamily: "monospace" }}>
            Built with Next.js · Tailwind · GSAP
          </p>
        </div>

        {/* Right */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {[
            { label: "GitHub", href: "https://github.com/AnshTathe" },
            { label: "LinkedIn", href: "https://linkedin.com/in/anshtathe" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href} target="_blank" rel="noopener noreferrer"
              style={{
                fontSize: 12, color: "rgba(255,255,255,0.25)",
                textDecoration: "none",
                display: "flex", alignItems: "center", gap: 4,
                transition: "color 0.2s", letterSpacing: "0.05em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
            >
              {link.label} <ArrowUpRight size={11} />
            </a>
          ))}

          {/* Status */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(255,255,255,0.18)", fontFamily: "monospace" }}>
            <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px rgba(74,222,128,0.5)" }} />
            All systems nominal
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            data-cursor="hover"
            style={{
              width: 32, height: 32,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
              color: "rgba(255,255,255,0.4)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(255,255,255,0.1)";
              el.style.color = "rgba(255,255,255,0.8)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = "rgba(255,255,255,0.05)";
              el.style.color = "rgba(255,255,255,0.4)";
            }}
            aria-label="Back to top"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
