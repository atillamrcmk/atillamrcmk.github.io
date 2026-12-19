import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { education, experiences, localizeExperience } from "@/lib/data/experience";
import { formatDate } from "@/lib/utils/format";

interface ExperienceProps {
  locale: Locale;
  dict: Dictionary;
}

export default function Experience({ locale, dict }: ExperienceProps) {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <h2 id="experience-heading" className="section-title lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          {dict.sections.experience.title}
        </h2>

        <ol className="timeline list-none space-y-12 lg:col-span-8">
          {experiences.map((raw) => {
            const exp = localizeExperience(raw, locale);
            const showType = exp.employmentType.toLowerCase() !== exp.company.toLowerCase();
            return (
              <li key={exp.id} className="timeline__item" data-current={!exp.endDate}>
                <div className="reveal">
                  <h3 className="text-xl font-semibold tracking-tight">{exp.position}</h3>
                  <p>{[exp.company, showType && exp.employmentType, exp.location].filter(Boolean).join(", ")}</p>
                  <p className="mb-3 text-[0.95rem] text-[var(--muted)]">
                    <time dateTime={exp.startDate}>{formatDate(exp.startDate, locale)}</time>
                    {" – "}
                    {exp.endDate ? (
                      <time dateTime={exp.endDate}>{formatDate(exp.endDate, locale)}</time>
                    ) : (
                      dict.experience.present
                    )}
                  </p>
                  <ul className="max-w-[40rem] list-disc space-y-1.5 pl-5 text-[var(--muted)] marker:text-[var(--border)]">
                    {exp.description.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {exp.technologies.length > 0 && (
                    <p className="mt-3 text-[0.95rem]">{exp.technologies.join(", ")}</p>
                  )}
                </div>
              </li>
            );
          })}
          <li className="timeline__item">
            <div className="reveal">
              <h3 className="text-xl font-semibold tracking-tight">{education.school[locale]}</h3>
              <p>{education.degree[locale]}</p>
              <p className="text-[0.95rem] text-[var(--muted)]">
                {education.startDate} – {education.endDate}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
