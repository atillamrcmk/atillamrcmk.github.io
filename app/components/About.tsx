import type { Dictionary } from "@/lib/i18n/get-dictionary";
import Skills from "./Skills";

interface AboutProps {
  dict: Dictionary;
}

export default function About({ dict }: AboutProps) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <h2 id="about-heading" className="section-title mb-6">
            {dict.sections.about.title}
          </h2>
          <div className="max-w-[34rem] space-y-4 text-lg text-[var(--muted)]">
            {dict.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <Skills dict={dict} />
      </div>
    </section>
  );
}
