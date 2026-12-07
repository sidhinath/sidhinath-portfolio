import { educationData } from "../data/educationData.js";
import { GraduationCapIcon } from "./Icons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

function EducationCard({ entry }) {
  return (
    <article className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-cyan-950/30 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-400/40 group-hover:text-cyan-200">
          <GraduationCapIcon className="h-6 w-6" />
        </span>

        <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1.5 font-mono text-xs font-medium tracking-[0.08em] text-cyan-200">
          {entry.timeline}
        </span>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
        {entry.degree}
      </h3>

      <dl className="mt-6 grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            College
          </dt>
          <dd className="mt-1.5 text-base font-medium leading-relaxed text-slate-200">
            {entry.college}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            University
          </dt>
          <dd className="mt-1.5 text-base font-medium leading-relaxed text-slate-200">
            {entry.university}
          </dd>
        </div>
      </dl>
    </article>
  );
}

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <ScrollReveal className="section-shell">
        <SectionHeader eyebrow="06 — Education" title="Education" titleId="education-title" />

        <div className="mt-10 space-y-5 sm:mt-12">
          {educationData.map((entry, index) => (
            <ScrollReveal key={entry.id} delay={index * 100} className="min-w-0">
              <EducationCard entry={entry} />
            </ScrollReveal>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
