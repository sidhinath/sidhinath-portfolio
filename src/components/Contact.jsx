import { useEffect, useState } from "react";
import { contactData } from "../data/contactData.js";
import { isExternalLink, resolveHref } from "../utils/placeholders.js";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from "./Icons.jsx";
import SectionHeader from "./SectionHeader.jsx";
import ScrollReveal from "./ScrollReveal.jsx";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "601c9ca0-b044-470a-ab08-1ee0162d9a5d";
const SEND_ERROR_MESSAGE =
  "Sorry, your message could not be sent. Please try again or email me directly.";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

const INITIAL_FORM_STATUS = { type: "", message: "" };

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [formStatus, setFormStatus] = useState(INITIAL_FORM_STATUS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!copyStatus) return undefined;
    const timer = window.setTimeout(() => setCopyStatus(""), 6000);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      setCopyStatus("");
    } catch {
      setCopyStatus(`Email address: ${contactData.email}`);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (formStatus.message) {
      setFormStatus(INITIAL_FORM_STATUS);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    const trimmedName = formValues.name.trim();
    const trimmedEmail = formValues.email.trim();
    const trimmedMessage = formValues.message.trim();
    const nextErrors = {};

    if (!trimmedName) nextErrors.name = "Please enter your name.";
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!trimmedMessage) nextErrors.message = "Please enter a message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormStatus(INITIAL_FORM_STATUS);
      return;
    }

    setIsSubmitting(true);
    setFormStatus(INITIAL_FORM_STATUS);
    setErrors({});

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `New Portfolio Message from ${trimmedName}`,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(SEND_ERROR_MESSAGE);
      }

      setFormValues(INITIAL_FORM);
      setErrors({});
      setFormStatus({
        type: "success",
        message: "Message sent successfully! I will get back to you soon.",
      });
    } catch {
      setFormStatus({
        type: "error",
        message: SEND_ERROR_MESSAGE,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const githubDisplay = contactData.githubUrl.replace(/^https?:\/\//i, "");
  const linkedinHref = resolveHref(contactData.linkedinUrl, "#contact");
  const linkedinExternal = isExternalLink(linkedinHref);
  const linkedinDisplay = contactData.linkedinUrl;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-3xl sm:h-96 sm:w-96"
      />

      <ScrollReveal className="section-shell relative">
        <SectionHeader eyebrow="07 — Contact Me" title="Get in touch." titleId="contact-title" />

        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Direct contact details & links */}
          <ScrollReveal className="flex min-w-0 flex-col gap-4">
            <article className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
                  <MailIcon />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${contactData.email}`}
                    aria-label={`Send email to ${contactData.email}`}
                    className="mt-0.5 block break-all font-medium text-white transition-colors hover:text-cyan-300"
                  >
                    {contactData.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copied
                      ? "Email copied to clipboard"
                      : `Copy email address ${contactData.email}`
                  }
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl border border-slate-700 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white active:translate-y-0"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="h-4 w-4 text-cyan-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${contactData.email}`}
                  aria-label={`Open mail app to email ${contactData.email}`}
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/25 hover:brightness-110 active:translate-y-0"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>Send Email</span>
                </a>
              </div>

              {copyStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 break-all rounded-xl border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-3 text-sm text-cyan-200"
                >
                  {copyStatus}
                </p>
              )}
            </article>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub profile — ${contactData.githubUrl} (opens in a new tab)`}
                className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-slate-900 text-cyan-300 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                    <GithubIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      GitHub
                    </p>
                    <p className="mt-0.5 truncate text-base font-medium text-white">
                      {githubDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLinkIcon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-cyan-300" />
              </a>

              <a
                href={linkedinHref}
                aria-label={
                  linkedinExternal
                    ? "LinkedIn profile (opens in a new tab)"
                    : "LinkedIn profile"
                }
                {...(linkedinExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.05]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-slate-900 text-cyan-300 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                    <LinkedinIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 break-all text-base font-medium text-white">
                      {linkedinDisplay}
                    </p>
                  </div>
                </div>
                <ExternalLinkIcon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-cyan-300" />
              </a>

              <article className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
                    <DownloadIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Resume
                    </p>
                    <p className="mt-0.5 truncate text-base font-medium text-white">
                      {contactData.resumeFilename}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <a
                    href={contactData.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Preview Sidhinath Kumar's resume PDF in a new tab"
                    className="inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-white/[0.04] px-4 text-sm font-semibold text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-white/[0.08] hover:text-white active:translate-y-0 sm:w-auto"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    <span>Preview PDF</span>
                  </a>

                  <a
                    href={contactData.resumeUrl}
                    download={contactData.resumeFilename}
                    aria-label={`Download ${contactData.resumeFilename}`}
                    className="inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/25 hover:brightness-110 active:translate-y-0 sm:w-auto"
                  >
                    <DownloadIcon className="h-4 w-4" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </article>
            </div>
          </ScrollReveal>

          {/* Accessible Contact Form */}
          <ScrollReveal
            as="form"
            delay={120}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            aria-busy={isSubmitting}
            className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
          >
            <h3 className="font-display text-xl font-semibold text-white">Send a Message</h3>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-required="true"
                  aria-label="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  value={formValues.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-base text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="mt-1.5 text-sm text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-required="true"
                  aria-label="Your email address"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  value={formValues.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-base text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {errors.email && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-sm text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  aria-required="true"
                  aria-label="Your message"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-base text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-sm text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                aria-label={isSubmitting ? "Sending your message" : "Send message"}
                className="inline-flex min-h-[3.1rem] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-500/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-none disabled:hover:translate-y-0 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950/30 border-t-slate-950 motion-reduce:animate-none"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <SendIcon className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>

            {formStatus.message && (
              <p
                role={formStatus.type === "error" ? "alert" : "status"}
                aria-live={formStatus.type === "error" ? "assertive" : "polite"}
                className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
                  formStatus.type === "error"
                    ? "border-rose-400/30 bg-rose-400/[0.08] text-rose-300"
                    : "border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300"
                }`}
              >
                {formStatus.message}
              </p>
            )}
          </ScrollReveal>
        </div>
      </ScrollReveal>
    </section>
  );
}
