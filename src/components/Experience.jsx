import {
  hackathonExperienceData,
  internshipExperienceData,
} from "../data/experienceData.js";
import { BriefcaseIcon } from "./Icons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import SectionHeader from "./SectionHeader.jsx";
import TiltCard from "./TiltCard.jsx";

function HackathonTimelineItem({ item, index }) {
  return (
    <ScrollReveal as="li" delay={index * 100} className="relative pl-8">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 grid h-5 w-5 place-items-center rounded-full border border-cyan-400/50 bg-slate-950"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
      </span>

      <TiltCard className="block">
        <article
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-slate-900/90 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.2)]"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2" style={{ transform: "translateZ(16px)" }}>
            <h4 className="font-display text-lg font-semibold text-white">{item.role}</h4>
            {item.date && (
              <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/[0.08] px-2.5 py-1 text-xs font-medium text-cyan-200">
                {item.date}
              </span>
            )}
          </div>
          <p className="mt-2 text-base leading-relaxed text-slate-300">{item.venue}</p>
        </article>
      </TiltCard>
    </ScrollReveal>
  );
}

function InternshipCard({ item }) {
  const subtitle = [item.company, item.employmentType].filter(Boolean).join(" • ");
  const meta = [item.duration, item.location].filter(Boolean).join(" • ");

  return (
    <TiltCard className="h-full">
      <article
        className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-slate-900/90 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.2)] sm:p-6"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3.5" style={{ transform: "translateZ(20px)" }}>
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
              <BriefcaseIcon />
            </span>
            <div className="min-w-0">
              <h4 className="font-display text-lg font-semibold leading-snug text-white">
                {item.role}
              </h4>
              {subtitle && <p className="mt-0.5 text-sm font-medium text-cyan-300 sm:text-base">{subtitle}</p>}
              {meta && <p className="mt-1 text-sm leading-relaxed text-slate-400">{meta}</p>}
            </div>
          </div>

          {item.isCurrent ? (
            <span
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.22)]"
              style={{ transform: "translateZ(14px)" }}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_2px_rgba(52,211,153,0.65)]"
              />
              Present
            </span>
          ) : (
            <span className="shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-slate-400" style={{ transform: "translateZ(12px)" }}>
              Internship
            </span>
          )}
        </div>

        {Array.isArray(item.responsibilities) && item.responsibilities.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
            {item.responsibilities.map((entry) => (
              <li
                key={entry}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300 sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                />
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        )}
      </article>
    </TiltCard>
  );
}

function OpenToInternshipsBanner() {
  return (
    <TiltCard className="block">
      <div
        className="flex flex-col justify-between gap-5 rounded-2xl border border-cyan-400/25 bg-slate-900/80 p-6 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:border-cyan-400/45 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.2)] sm:p-7"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-start gap-4" style={{ transform: "translateZ(20px)" }}>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
            <BriefcaseIcon />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
              Internship Status
            </p>
            <h4 className="mt-1.5 font-display text-xl font-semibold leading-snug text-white">
              Open to Software &amp; Full Stack Internships
            </h4>
          </div>
        </div>

        <div style={{ transform: "translateZ(20px)" }}>
          <a
            href="#contact"
            aria-label="Contact Sidhinath Kumar regarding Software and Full Stack Internships"
            className="inline-flex min-h-[2.85rem] items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/25 hover:brightness-110 active:translate-y-0 sm:text-base"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </TiltCard>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-blue-500/[0.07] blur-3xl sm:h-96 sm:w-96"
      />

      <ScrollReveal className="section-shell relative">
        <SectionHeader eyebrow="05 – Experience" title="Experience" titleId="experience-title" />

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Hackathon Experience
            </h3>
            <ol className="relative mt-5 space-y-5 before:absolute before:bottom-3 before:left-[9px] before:top-3 before:w-px before:bg-white/10">
              {hackathonExperienceData.map((item, index) => (
                <HackathonTimelineItem key={item.id} item={item} index={index} />
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              Internship Experience
            </h3>
            <div className="mt-5 space-y-5">
              {internshipExperienceData.map((item, index) => (
                <ScrollReveal key={item.id} delay={index * 100} className="min-w-0">
                  <InternshipCard item={item} />
                </ScrollReveal>
              ))}

              <ScrollReveal delay={internshipExperienceData.length * 100} className="min-w-0">
                <OpenToInternshipsBanner />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
