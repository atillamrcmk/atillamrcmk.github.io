"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { SOCIAL, mailtoUrl } from "@/lib/constants/site";
import { safeHref } from "@/lib/utils/format";

interface ContactProps {
  dict: Dictionary;
}

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] outline-none transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]";

export default function Contact({ dict }: ContactProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const github = safeHref(SOCIAL.github);
  const linkedin = safeHref(SOCIAL.linkedin);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SOCIAL.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio contact — ${formData.name || "Visitor"}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      const subject = encodeURIComponent(`Portfolio contact — ${formData.name || "Visitor"}`);
      const body = encodeURIComponent(
        `${formData.message}\n\n—\n${formData.name}\n${formData.email}`
      );
      window.location.href = `mailto:${SOCIAL.email}?subject=${subject}&body=${body}`;
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section scroll-mt-24" aria-labelledby="contact-heading">
      <div className="section-index">
        <span>{dict.sections.contact.index}</span>
        <span>/ {dict.sections.contact.title}</span>
      </div>
      <h2
        id="contact-heading"
        className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-2"
      >
        {dict.sections.contact.title}
      </h2>
      <p className="text-[var(--muted)] mb-10 max-w-xl">{dict.contact.intro}</p>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_16rem] gap-8 lg:gap-10 items-start max-w-4xl">
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7 space-y-5"
          aria-labelledby="contact-form-heading"
        >
          <div>
            <h3
              id="contact-form-heading"
              className="font-display text-xl font-semibold tracking-tight mb-1"
            >
              {dict.contact.formTitle}
            </h3>
            <p className="text-sm text-[var(--muted)]">{dict.contact.emailCta}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs text-[var(--muted)] mb-1.5">
                {dict.contact.name}
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs text-[var(--muted)] mb-1.5">
                {dict.contact.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs text-[var(--muted)] mb-1.5">
              {dict.contact.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className={`${inputClass} resize-y min-h-[9rem]`}
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? dict.contact.sending : dict.contact.send}
            </button>
            {status === "success" && (
              <p className="text-sm text-[var(--accent)]" role="status">
                {dict.contact.success}
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-[var(--muted)]" role="alert">
                {dict.contact.error}{" "}
                <a href={mailtoUrl()} className="text-[var(--accent)] hover:underline">
                  {SOCIAL.email}
                </a>
              </p>
            )}
          </div>
        </form>

        <aside className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
          <p className="text-xs uppercase tracking-[0.12em] text-[var(--muted)] mb-4">
            {dict.contact.social}
          </p>
          <ul className="space-y-1">
            {github && (
              <li>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2.5 text-sm text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  GitHub
                </a>
              </li>
            )}
            {linkedin && (
              <li>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg px-3 py-2.5 text-sm text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </aside>
      </div>
    </section>
  );
}
