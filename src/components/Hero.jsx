import { contactData } from "../data/contactData.js";
import { isExternalLink, resolveHref } from "../utils/placeholders.js";
import { DownloadIcon, ExternalLinkIcon, GithubIcon, LinkedinIcon } from "./Icons.jsx";

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function Hero() {
  const linkedinHref = resolveHref(contactData.linkedinUrl, "#contact");
  const linkedinExternal = isExternalLink(linkedinHref);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative scroll-mt-24 overflow-hidden"
    >
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -top-32 right-[-12%] h-[26rem] w-[26rem] animate-pulse-glow rounded-full bg-cyan-500/20 blur-[120px] sm:h-[34rem] sm:w-[34rem]" />
        <div className="absolute left-[-18%] top-1/3 h-[20rem] w-[20rem] rounded-full bg-blue-600/20 blur-[110px] sm:h-[28rem] sm:w-[28rem]" />
      </div>

      <div className="section-shell relative grid gap-14 pb-20 pt-14 sm:pt-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-24">
        <div className="min-w-0">
          <p
            className="inline-flex max-w-full animate-fade-up items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-4 py-1.5 text-[0.8rem] font-medium tracking-wide text-cyan-200 sm:text-sm"
            style={{ animationDelay: "0ms" }}
          >
            <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-60 blur-[2px]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            Computer Science Engineering Student
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-fade-up font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.4rem]"
            style={{ animationDelay: "80ms" }}
          >
            Sidhinath <span className="text-gradient">Kumar</span>
          </h1>

          <p
            className="mt-4 animate-fade-up font-display text-xl font-semibold text-slate-100 sm:text-2xl"
            style={{ animationDelay: "140ms" }}
          >
            Full Stack Developer
          </p>

          <p
            className="mt-5 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-300 sm:text-xl sm:leading-relaxed"
            style={{ animationDelay: "200ms" }}
          >
            Computer Science Engineering student building scalable, user-friendly web applications
            with React, Node.js, and Java.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            style={{ animationDelay: "260ms" }}
          >
            <a
              href="#projects"
              aria-label="View projects section"
              className="group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 active:translate-y-0 sm:w-auto"
            >
              View Projects
              <ArrowUpRightIcon />
            </a>
            <a
              href={contactData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Preview Sidhinath Kumar's resume PDF in a new tab"
              className="group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white/[0.03] px-6 text-base font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.06] hover:text-white active:translate-y-0 sm:w-auto"
            >
              <ExternalLinkIcon className="h-5 w-5" />
              Preview Resume
            </a>
            <a
              href={contactData.resumeUrl}
              download={contactData.resumeFilename}
              aria-label={`Download ${contactData.resumeFilename}`}
              className="group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white/[0.03] px-6 text-base font-semibold text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.06] hover:text-white active:translate-y-0 sm:w-auto"
            >
              <DownloadIcon className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
              Download Resume
            </a>
          </div>

          <div
            className="mt-9 flex animate-fade-up items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Connect
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-slate-700" />
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="grid h-12 w-12 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/[0.06] hover:text-cyan-300"
            >
              <GithubIcon />
            </a>
            <a
              href={linkedinHref}
              aria-label="LinkedIn profile"
              {...(linkedinExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="grid h-12 w-12 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-cyan-400/[0.06] hover:text-cyan-300"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        {/* Portrait card */}
        <div
          className="relative mx-auto w-full min-w-0 max-w-sm animate-fade-up sm:max-w-md lg:max-w-none lg:pl-2"
          style={{ animationDelay: "220ms" }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-2xl"
          />

          <figure className="relative overflow-hidden rounded-2xl border border-cyan-400/30 bg-slate-900/70 shadow-2xl shadow-slate-950/60 ring-1 ring-cyan-400/10">
            <img
              src="/profile.jpg.jpeg"
              alt="Portrait of Sidhinath Kumar"
              width={1402}
              height={1122}
              loading="eager"
              decoding="async"
              className="aspect-square w-full object-cover object-center"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-4 pt-12 sm:p-5 sm:pt-16">
              <p className="font-display text-lg font-semibold text-white sm:text-xl">
                Sidhinath Kumar
              </p>
              <p className="mt-0.5 text-sm font-medium text-cyan-200">Full Stack Developer</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
