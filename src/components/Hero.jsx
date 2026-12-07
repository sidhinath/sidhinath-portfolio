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

function CodeWindow() {
  return (
    <div aria-hidden="true" className="min-w-0 break-words p-4 font-mono text-[0.82rem] leading-[1.95] sm:p-6 sm:text-[0.9rem]">
      <div className="min-w-0 space-y-1">
        <p>
          <span className="text-cyan-400">const</span>{" "}
          <span className="text-sky-300">developer</span>{" "}
          <span className="text-slate-500">=</span> <span className="text-slate-400">{"{"}</span>
        </p>
        <p className="pl-4 sm:pl-5">
          <span className="text-sky-300">name</span>
          <span className="text-slate-500">:</span>{" "}
          <span className="text-amber-300">"Sidhinath Kumar"</span>
          <span className="text-slate-500">,</span>
        </p>
        <p className="pl-4 sm:pl-5">
          <span className="text-sky-300">role</span>
          <span className="text-slate-500">:</span>{" "}
          <span className="text-amber-300">"Full Stack Developer"</span>
          <span className="text-slate-500">,</span>
        </p>
        <p className="pl-4 sm:pl-5">
          <span className="text-sky-300">education</span>
          <span className="text-slate-500">:</span>{" "}
          <span className="text-amber-300">"Computer Science Engineering"</span>
          <span className="text-slate-500">,</span>
        </p>
        <p className="pl-4 sm:pl-5">
          <span className="text-sky-300">stack</span>
          <span className="text-slate-500">:</span> <span className="text-slate-400">[</span>
          <span className="text-amber-300">"React"</span>
          <span className="text-slate-500">, </span>
          <span className="text-amber-300">"Node.js"</span>
          <span className="text-slate-500">, </span>
          <span className="text-amber-300">"Java"</span>
          <span className="text-slate-500">, </span>
          <span className="text-amber-300">"MongoDB"</span>
          <span className="text-slate-400">]</span>
          <span className="text-slate-500">,</span>
        </p>
        <p className="pl-4 sm:pl-5">
          <span className="text-sky-300">focus</span>
          <span className="text-slate-500">:</span>{" "}
          <span className="text-amber-300">"Scalable, user-friendly apps"</span>
          <span className="text-slate-500">,</span>
        </p>
        <p>
          <span className="text-slate-400">{"}"}</span>
          <span className="text-slate-500">;</span>
        </p>
        <p className="pt-2 text-slate-500">// always learning, always building</p>
      </div>
    </div>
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

        {/* Code card visual (decorative) */}
        <div
          aria-hidden="true"
          className="relative min-w-0 animate-fade-up lg:pl-2"
          style={{ animationDelay: "220ms" }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-2xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-slate-950/60 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-slate-950/50 px-4 py-3 sm:px-5">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 truncate font-mono text-xs text-slate-400">sidhinath.js</span>
              <span className="ml-auto hidden font-mono text-xs uppercase tracking-[0.2em] text-slate-400 sm:block">
                portfolio
              </span>
            </div>

            <CodeWindow />

            <div className="h-1 w-full bg-gradient-to-r from-cyan-400/70 via-blue-500/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
