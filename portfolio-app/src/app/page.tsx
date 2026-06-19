import KeyboardScroll from "@/components/KeyboardScroll";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import JourneySection from "@/components/JourneySection";
import StatsSection from "@/components/StatsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* ── Scrollytelling Intro ── */}
      <KeyboardScroll />

      {/* ── Fixed navigation (fades in when hero is visible) ── */}
      <Navbar />

      {/* ── Portfolio Sections ── */}
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <StatsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
