import { useCallback, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import CertificationsAchievements from "./components/CertificationsAchievements.jsx";
import Experience from "./components/Experience.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Preloader from "./components/Preloader.jsx";

const STORAGE_KEY = "portfolio_unlocked";

export default function App() {
  const [isPortfolioReady, setIsPortfolioReady] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      // If storage is unavailable, show content after the gate interaction.
      return false;
    }
  });

  const handleUnlockComplete = useCallback(() => {
    setIsPortfolioReady(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Preloader onUnlockComplete={handleUnlockComplete} />

      <a href="#main" aria-label="Skip to main content" className="skip-link">
        Skip to content
      </a>

      <Navbar isReady={isPortfolioReady} />

      <main id="main">
        <Hero isReady={isPortfolioReady} />
        <About />
        <Skills />
        <Projects />
        <CertificationsAchievements />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
