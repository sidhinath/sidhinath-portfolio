import { useEffect, useRef, useState } from "react";

const FOCUS_AREAS = [
  {
    title: "Frontend",
    description: "React.js",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
        <path d="m13.5 5-3 14" />
      </svg>
    ),
  },
  {
    title: "Backend",
    description: "Node.js & MongoDB",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01" />
        <path d="M7 16.5h.01" />
      </svg>
    ),
  },
  {
    title: "Foundations",
    description: "Java, DSA & Generative AI",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <path d="M12 3v4" />
        <path d="M12 17v4" />
        <path d="M3 12h4" />
        <path d="M17 12h4" />
        <path d="m5.6 5.6 2.8 2.8" />
        <path d="m15.6 15.6 2.8 2.8" />
        <path d="m18.4 5.6-2.8 2.8" />
        <path d="m8.4 15.6-2.8 2.8" />
      </svg>
    ),
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // A one-time reveal on scroll, disabled automatically by the reduced-motion CSS.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:pt-1">
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-8 bg-cyan-400/60" />
              01 — About Me
            </p>

            <h2
              id="about-title"
              className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Building with purpose,
              <br className="hidden sm:block" /> learning without limits.
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400 sm:text-lg">
              A quick look at who I am, what I work with, and where I&apos;m headed.
            </p>

            <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.05] p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                What drives me
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-[1.05rem]">
                Building scalable, user-friendly applications and continuously improving my
                development skills.
              </p>
            </div>
          </div>

          <div>
            <div className="space-y-5 text-lg leading-relaxed text-slate-300">
              <p className="text-xl leading-relaxed text-slate-100 sm:text-[1.35rem] sm:leading-relaxed">
                I am a Computer Science Engineering student and an aspiring Full Stack Developer
                with an interest in <strong className="font-semibold text-white">Java</strong>,{" "}
                <strong className="font-semibold text-white">
                  Data Structures &amp; Algorithms
                </strong>
                , and <strong className="font-semibold text-white">Generative AI</strong>.
              </p>
              <p>
                I enjoy building web applications, solving programming problems, and exploring new
                technologies. I have experience working with frontend and backend technologies,
                including React.js, Node.js, and MongoDB.
              </p>
              <p>
                My goal is to build scalable, user-friendly applications and continuously improve
                my development skills.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16">
          {FOCUS_AREAS.map((area, index) => (
            <div
              key={area.title}
              className={`transition-all duration-700 ease-out ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:shadow-lg hover:shadow-cyan-950/30">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-slate-900 text-cyan-300 transition-colors duration-300 group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                    {area.icon}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-slate-400 transition-colors duration-300 group-hover:text-slate-200"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-semibold text-white sm:text-lg">
                  {area.title}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-slate-400">{area.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
