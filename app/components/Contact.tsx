"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { SOCIAL, mailtoUrl } from "@/lib/constants/site";

interface ContactProps {
  dict: Dictionary;
}

type Status = "idle" | "sending" | "success" | "error";


export default function Contact({ dict }: ContactProps) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoUrl();
    }
  };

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

      // Servis, iletemediği mesajda da 200 dönebilir; sonucu gövdedeki "success" alanı söyler.
      const result = (await res.json()) as { success?: string | boolean };
      if (!res.ok || String(result.success) !== "true") throw new Error("submit failed");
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
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="reveal lg:col-span-5">
          <h2 id="contact-heading" className="section-title mb-4">
            {dict.sections.contact.title}
          </h2>
          <p className="mb-8 max-w-[28rem] text-lg text-[var(--muted)]">{dict.contact.intro}</p>
          <a href={mailtoUrl()} className="link break-all text-lg">
            {SOCIAL.email}
          </a>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={copyEmail} className="btn btn-small" aria-live="polite">
              {copied ? dict.contact.copied : dict.contact.copyEmail}
            </button>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-small">
              LinkedIn
            </a>
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="btn btn-small">
              GitHub
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-7 lg:col-span-7"
          aria-labelledby="contact-form-heading"
        >
          <h3 id="contact-form-heading" className="text-xl font-semibold tracking-tight">
            {dict.contact.formTitle}
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[0.95rem] font-medium">
                {dict.contact.name}
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[0.95rem] font-medium">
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
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-[0.95rem] font-medium">
              {dict.contact.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="field min-h-[9rem] resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? dict.contact.sending : dict.contact.send}
            </button>
            {status === "success" && (
              <p className="text-[var(--accent)]" role="status">
                {dict.contact.success}
              </p>
            )}
            {status === "error" && (
              <p className="text-[var(--muted)]" role="alert">
                {dict.contact.error}{" "}
                <a href={mailtoUrl()} className="text-[var(--accent)] hover:underline">
                  {SOCIAL.email}
                </a>
              </p>
            )}
          </div>
        </form>

      </div>
    </section>
  );
}
