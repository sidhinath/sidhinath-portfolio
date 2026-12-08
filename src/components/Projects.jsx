import { useRef, useState } from "react";
import projectsData from "../data/projectsData.js";
import { isExternalLink, isPlaceholder, resolveHref } from "../utils/placeholders.js";
import ExpandToggleButton from "./ExpandToggleButton.jsx";
import { ExternalLinkIcon } from "./Icons.jsx";

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-[1.15rem] w-[1.15rem]">
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56l-.01-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.07.78 2.16l-.01 3.2c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
    >
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

function ProjectLink({ href, label, projectName, icon, variant = "secondary" }) {
  const resolvedHref = resolveHref(href, "#projects");
  const external = isExternalLink(resolvedHref);

  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md shadow-cyan-500/15 hover:brightness-110"
      : "border border-slate-700/80 bg-white/[0.04] text-slate-200 hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white";

  return (
    <a
      href={resolvedHref}
      aria-label={`${label} – ${projectName}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-[2.9rem] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors duration-200 sm:text-base ${styles}`}
    >
      {icon}
      <span>{label}</span>
    </a>
  );
}

function ProjectThumbnail({ project }) {
  const hasImage = Boolean(project.image);

  return (
    <div className="relative mb-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950/70">
      <div className="relative aspect-[16/9] w-full">
        {hasImage ? (
          <img
            src={project.image}
            alt={`${project.name} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-xl object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.16) 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 rounded-full bg-emerald-400/10 blur-2xl"
            />
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
        />

        <div className="pointer-events-none absolute inset-0 flex items-start justify-between gap-3 p-4 sm:p-5">
          <span className="inline-flex rounded-lg border border-cyan-400/25 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-cyan-200 shadow-sm backdrop-blur-md">
            {project.category || "Featured Project"}
          </span>
          {!hasImage && (
            <span
              aria-hidden="true"
              className="mt-1 h-2 w-2 rounded-full bg-emerald-400/80 shadow-[0_0_10px_rgba(52,211,153,0.75)]"
            />
          )}
        </div>
      </div>
    </div>
  );
}

const INITIAL_VISIBLE_COUNT = 2;

export default function Projects() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const sectionRef = useRef(null);

  const hasMoreProjects = projectsData.length > INITIAL_VISIBLE_COUNT;
  const hiddenCount = Math.max(0, projectsData.length - INITIAL_VISIBLE_COUNT);
  const visibleProjects = showAllProjects
    ? projectsData
    : projectsData.slice(0, INITIAL_VISIBLE_COUNT);

  const handleToggleProjects = () => {
    if (showAllProjects) {
      setShowAllProjects(false);
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sectionRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    } else {
      setShowAllProjects(true);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-3xl sm:h-96 sm:w-96"
      />

      <div className="section-shell relative">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-8 bg-cyan-400/60" />
            03 – Projects
          </p>

          <h2
            id="projects-title"
            className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Selected projects.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            A closer look at the applications I&apos;m building.
          </p>
        </div>

        <div id="projects-grid" className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-colors duration-200 hover:border-cyan-500/40 sm:p-6"
            >
              <ProjectThumbnail project={project} />

              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  {project.period && (
                    <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-cyan-200">
                      {project.period}
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Project 0{index + 1}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                {project.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                      isPlaceholder(tech)
                        ? "border border-dashed border-cyan-400/40 bg-cyan-400/[0.04] text-cyan-200"
                        : "border border-slate-700/80 bg-slate-950/60 text-slate-200"
                    }`}
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 space-y-2.5">
                {project.features.slice(0, 3).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300 sm:text-base"
                  >
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                <ProjectLink
                  href={project.githubUrl}
                  label="GitHub Repository"
                  projectName={project.name}
                  icon={<GithubIcon />}
                />
                <ProjectLink
                  href={project.liveDemoUrl}
                  label="Live Demo"
                  projectName={project.name}
                  icon={<ExternalLinkIcon />}
                  variant="primary"
                />
              </div>
            </article>
          ))}
        </div>

        {hasMoreProjects && (
          <ExpandToggleButton
            expanded={showAllProjects}
            onToggle={handleToggleProjects}
            controlsId="projects-grid"
            moreLabel="View More Projects"
            hiddenCount={hiddenCount}
            ariaLabelMore={`View More Projects (${hiddenCount} more)`}
            ariaLabelLess="Show fewer projects and scroll to top of projects section"
          />
        )}
      </div>
    </section>
  );
}
