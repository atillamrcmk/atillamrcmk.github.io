import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { getFeaturedProjects, projects, t, type Project } from "@/lib/data/projects";
import { Highlights, ProjectCard, ProjectLinks, ProjectRow, projectHref, Shot } from "./ProjectCard";

interface ProjectsProps {
  locale: Locale;
  dict: Dictionary;
}

/** İlk üç proje: görsel, çözüm ve ölçülmüş sonuçlar yan yana. */
function ProjectFeature({
  project,
  flip,
  locale,
  dict,
}: {
  project: Project;
  flip: boolean;
  locale: Locale;
  dict: Dictionary;
}) {
  const title = t(project.title, locale);
  return (
    <article className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
      <Link
        href={projectHref(project, locale)}
        tabIndex={-1}
        aria-hidden
        className={`reveal block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <Shot src={project.image ?? ""} alt="" />
      </Link>
      <div className="reveal lg:col-span-5">
        <h3 className="mb-3 text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold leading-tight tracking-tight">{title}</h3>
        <p className="mb-3 text-lg">{t(project.shortDescription, locale)}</p>
        <p className="mb-6 text-[var(--muted)]">{t(project.solution, locale)}</p>
        <Highlights project={project} locale={locale} />
        <p className="mb-5 mt-6 text-[0.95rem] text-[var(--muted)]">{project.technologies.join(", ")}</p>
        <ProjectLinks project={project} locale={locale} dict={dict} />
      </div>
    </article>
  );
}

export default function Projects({ locale, dict }: ProjectsProps) {
  const featured = getFeaturedProjects();
  const others = projects.filter((p) => !p.featured).slice(0, 3);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="reveal mb-12 max-w-2xl md:mb-16">
        <h2 id="projects-heading" className="section-title mb-3">
          {dict.sections.projects.title}
        </h2>
        <p className="text-lg text-[var(--muted)]">{dict.sections.projects.subtitle}</p>
      </div>

      <div className="space-y-20 md:space-y-28">
        {featured.slice(0, 3).map((project, i) => (
          <ProjectFeature key={project.slug} project={project} flip={i % 2 === 1} locale={locale} dict={dict} />
        ))}
        <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
          {featured.slice(3).map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} dict={dict} />
          ))}
        </div>
      </div>

      <div className="reveal mt-20 md:mt-28">
        <h3 className="mb-5 text-2xl font-bold tracking-tight">{dict.projects.other}</h3>
        <ul className="list-none">
          {others.map((project) => (
            <ProjectRow key={project.slug} project={project} locale={locale} dict={dict} />
          ))}
        </ul>
        <div className="border-t border-[var(--border)] pt-7">
          <Link href={`/${locale}/projects/`} className="btn">
            {dict.projects.allTitle}
          </Link>
        </div>
      </div>
    </section>
  );
}
