import ScrollReveal from "./ScrollReveal.jsx";
import TiltCard from "./TiltCard.jsx";

function CodeIcon() {
  return (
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
  );
}

function MonitorIcon() {
  return (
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
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </svg>
  );
}

function ServerIcon() {
  return (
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
  );
}

function DatabaseIcon() {
  return (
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
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v7c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12v7c0 1.66 3.58 3 8 3s8-1.34 8-3v-7" />
    </svg>
  );
}

function CpuIcon() {
  return (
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
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 2v3" />
      <path d="M14 2v3" />
      <path d="M10 19v3" />
      <path d="M14 19v3" />
      <path d="M2 10h3" />
      <path d="M2 14h3" />
      <path d="M19 10h3" />
      <path d="M19 14h3" />
    </svg>
  );
}

function WrenchIcon() {
  return (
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
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}

function SparklesIcon() {
  return (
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
      <path d="m12 3 1.9 4.9L18.8 9.8l-4.9 1.9L12 16.6l-1.9-4.9L5.2 9.8l4.9-1.9L12 3Z" />
      <path d="M19 15v4" />
      <path d="M21 17h-4" />
    </svg>
  );
}

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript"],
    icon: CodeIcon,
  },
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
    icon: MonitorIcon,
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "REST APIs"],
    icon: ServerIcon,
  },
  {
    title: "Database",
    skills: ["MongoDB"],
    icon: DatabaseIcon,
  },
  {
    title: "Core Concepts",
    skills: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)"],
    icon: CpuIcon,
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code"],
    icon: WrenchIcon,
  },
  {
    title: "Areas of Interest",
    skills: ["Full Stack Development", "Generative AI", "Software Development"],
    icon: SparklesIcon,
    wide: true,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <ScrollReveal className="section-shell">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-8 bg-cyan-400/60" />
            02 – Technical Skills
          </p>

          <h2
            id="skills-title"
            className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            The tools behind the build.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            A snapshot of the languages, frameworks, and concepts I work with.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;

            return (
              <ScrollReveal
                key={group.title}
                delay={index * 70}
                className={`min-w-0 ${group.wide ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <TiltCard className="h-full">
                  <article
                    className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-slate-900/90 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.22)] sm:p-6"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div
                      className={
                        group.wide
                          ? "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
                          : ""
                      }
                    >
                      <div className="flex min-w-0 items-center gap-3" style={{ transform: "translateZ(20px)" }}>
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-slate-950/70 text-cyan-300 transition-colors duration-300 group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                          <Icon />
                        </span>
                        <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                          {group.title}
                        </h3>
                      </div>

                      <ul className={`flex flex-wrap gap-2 ${group.wide ? "" : "mt-5"}`} style={{ transform: "translateZ(14px)" }}>
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-slate-700/80 bg-slate-950/60 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors duration-200 group-hover:border-slate-600"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
