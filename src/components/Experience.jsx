import {
  hackathonExperienceData,
  internshipExperienceData,
} from "../data/experienceData.js";
import { BriefcaseIcon } from "./Icons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

function HackathonTimelineItem({ item, index }) {
  return (
    <ScrollReveal as="li" delay={index * 100} className="relative pl-8">
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 grid h-5 w-5 place-items-center rounded-full border border-cyan-400/50 bg-slate-950"
      >
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
      </span>

      <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.05]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-lg font-semibold text-white">{item.role}</h4>
          {item.date && (
            <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/[0.08] px-2.5 py-1 text-xs font-medium text-cyan-200">
              {item.date}
            </span>
          )}
        </div>
        <p className="mt-2 text-base leading-relaxed text-slate-300">{item.venue}</p>
      </article>
    </ScrollReveal>
  );
}

function InternshipCard({ item }) {
  const fields = [
    { label: "Role", value: item.role },
    { label: "Company", value: item.company },
    ...(item.employmentType
      ? [{ label: "Employment Type", value: item.employmentType }]
      : []),
    { label: "Duration", value: item.duration },
    ...(item.location ? [{ label: "Location", value: item.location }] : []),
    ...(item.responsibilities
      ? [{ label: "Responsibilities", value: item.responsibilities }]
      : []),
  ];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
          <BriefcaseIcon />
        </span>

        {item.isCurrent ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.22)]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_2px_rgba(52,211,153,0.65)]"
            />
            Present
          </span>
        ) : (
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
            Internship
          </span>
        )}
      </div>

      <dl className="mt-5 space-y-3.5 text-sm">
        {fields.map((field) => (
          <div
            key={field.label}
            className="border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              {field.label}
            </dt>
            {Array.isArray(field.value) ? (
              <dd className="mt-1.5">
                <ul className="space-y-1.5">
                  {field.value.map((entry) => (
                    <li
                      key={entry}
                      className="flex items-start gap-2 text-[0.9375rem] leading-relaxed text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            ) : (
              <dd className="mt-1 text-base leading-relaxed text-slate-200">
                {field.value}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </article>
  );
}

function OpenToInternshipsBanner() {
  return (
    <div className="flex flex-col justify-between gap-5 rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.05] p-6 sm:p-7">
      <div className="flex items-start gap-4">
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

      <div>
        <a
          href="#contact"
          aria-label="Contact Sidhinath Kumar regarding Software and Full Stack Internships"
          className="inline-flex min-h-[2.85rem] items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/25 hover:brightness-110 active:translate-y-0"
        >
          Get in Touch
        </a>
      </div>
    </div>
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
        <SectionHeader eyebrow="05 — Experience" title="Experience" titleId="experience-title" />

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
              {internshipExperienceData.length > 0 ? (
                internshipExperienceData.map((item, index) => (
                  <ScrollReveal key={item.id} delay={index * 100} className="min-w-0">
                    <InternshipCard item={item} />
                  </ScrollReveal>
                ))
              ) : (
                <ScrollReveal delay={100} className="min-w-0">
                  <OpenToInternshipsBanner />
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
