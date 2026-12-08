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

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Preloader />

      <a href="#main" aria-label="Skip to main content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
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
