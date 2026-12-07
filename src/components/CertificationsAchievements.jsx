import { awardsAndCertificationsData } from "../data/certificationsData.js";
import { isExternalLink, resolveHref } from "../utils/placeholders.js";
import { AwardIcon, ExternalLinkIcon, TrophyIcon } from "./Icons.jsx";
import ScrollReveal from "./ScrollReveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

function AwardCertificationCard({ item, index }) {
  const Icon = item.category === "certification" ? AwardIcon : TrophyIcon;
  const credentialHref = item.credentialUrl ? resolveHref(item.credentialUrl, "#certifications") : null;
  const credentialExternal = credentialHref ? isExternalLink(credentialHref) : false;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-cyan-950/30 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition-colors duration-300 group-hover:border-cyan-400/40 group-hover:text-cyan-200">
          <Icon />
        </span>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-cyan-400/25 bg-cyan-400/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-cyan-200">
            {item.date}
          </span>
          <span className="font-mono text-xs text-slate-400">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
        {item.title}
      </h3>

      <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-300">
        {item.issuer}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.description}</p>

      {credentialHref && (
        <div className="mt-auto pt-6">
          <a
            href={credentialHref}
            aria-label={`View certificate — ${item.title}${
              credentialExternal ? " (opens in a new tab)" : ""
            }`}
            {...(credentialExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex min-h-[2.9rem] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-white/[0.03] px-4 text-[0.9375rem] font-semibold text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.06] hover:text-white active:translate-y-0"
          >
            <ExternalLinkIcon className="h-[1.15rem] w-[1.15rem]" />
            <span>View Certificate</span>
          </a>
        </div>
      )}
    </article>
  );
}

export default function CertificationsAchievements() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <ScrollReveal className="section-shell">
        <SectionHeader
          eyebrow="04 — Awards & Certifications"
          title="Awards & Certifications"
          titleId="certifications-title"
        />

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {awardsAndCertificationsData.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 90} className="min-w-0">
              <AwardCertificationCard item={item} index={index} />
            </ScrollReveal>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
