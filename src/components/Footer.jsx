import { contactData } from "../data/contactData.js";
import { isExternalLink, resolveHref } from "../utils/placeholders.js";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons.jsx";

export default function Footer() {
  const linkedinHref = resolveHref(contactData.linkedinUrl, "#contact");
  const linkedinExternal = isExternalLink(linkedinHref);

  return (
    <footer className="border-t border-white/[0.06] bg-slate-950/60">
      <div className="section-shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#home"
            aria-label="Sidhinath Kumar — back to top"
            className="font-display text-base font-semibold text-white transition-colors hover:text-cyan-300"
          >
            Sidhinath Kumar
          </a>
          <p className="mt-1 text-sm text-slate-400">
            © {new Date().getFullYear()} Sidhinath Kumar. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer social links" className="flex items-center gap-3">
          <a
            href={`mailto:${contactData.email}`}
            aria-label={`Email ${contactData.email}`}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <MailIcon className="h-4 w-4" />
          </a>
          <a
            href={contactData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={linkedinHref}
            aria-label="LinkedIn profile"
            {...(linkedinExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-700 bg-white/[0.03] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top of page"
            className="ml-1 rounded-xl border border-slate-700 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
          >
            Top
          </a>
        </nav>
      </div>
    </footer>
  );
}
