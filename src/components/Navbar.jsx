import { useEffect, useState } from "react";
import { contactData } from "../data/contactData.js";
import { DownloadIcon, ExternalLinkIcon } from "./Icons.jsx";

// These anchors are wired up as each section of the portfolio is built.
const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Awards", id: "certifications" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ isReady = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape or when the viewport grows to desktop.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event) => {
      if (event.matches) setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleViewportChange);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-white/[0.06] bg-slate-950/80 backdrop-blur-xl transition-all duration-700 ease-out motion-reduce:transition-none ${
        isReady ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: isReady ? "100ms" : "0ms" }}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Sidhinath Kumar — back to top"
          className="group flex min-w-0 items-center gap-3 rounded-xl"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-display text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition-transform duration-200 group-hover:scale-105">
            SK
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-semibold text-white sm:text-lg">
              Sidhinath Kumar
            </span>
            <span className="hidden truncate text-xs font-medium uppercase tracking-[0.16em] text-slate-400 sm:block">
              Full Stack Developer
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-label={`Navigate to ${link.label} section`}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative block rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3 xl:text-[0.9375rem] ${
                      isActive ? "text-white" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-200 transition-colors duration-200 hover:border-cyan-400/50 hover:text-white lg:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {isOpen ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </>
            ) : (
              <>
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation panel */}
      {isOpen && (
        <div id="mobile-menu" className="border-t border-white/[0.06] bg-slate-950/95 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 py-4 sm:px-8">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;

                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={closeMenu}
                      aria-label={`Navigate to ${link.label} section`}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[2.85rem] items-center rounded-xl px-3.5 text-base font-medium transition-colors duration-200 ${
                        isActive
                          ? "bg-white/[0.07] text-cyan-300"
                          : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
              <a
                href={contactData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                aria-label="Preview Sidhinath Kumar's resume PDF in a new tab"
                className="inline-flex min-h-[2.9rem] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-white/[0.03] px-4 text-sm font-semibold text-slate-100 transition duration-200 hover:border-cyan-400/50 hover:bg-white/[0.06] hover:text-white"
              >
                <ExternalLinkIcon className="h-4 w-4" />
                <span>Preview Resume</span>
              </a>

              <a
                href={contactData.resumeUrl}
                download={contactData.resumeFilename}
                onClick={closeMenu}
                aria-label={`Download ${contactData.resumeFilename}`}
                className="inline-flex min-h-[2.9rem] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition duration-200 hover:brightness-110"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
