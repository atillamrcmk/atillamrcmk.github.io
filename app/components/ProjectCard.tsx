import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { t, tList, type Project } from "@/lib/data/projects";

interface ProjectProps {
  project: Project;
  locale: Locale;
  dict: Dictionary;
}

export function projectHref(project: Project, locale: Locale) {
  return `/${locale}/projects/${project.slug}/`;
}

export function repoUrl(project: Project): string | undefined {
  return project.githubUrl ?? (project.githubRepo ? `https://github.com/${project.githubRepo}` : undefined);
}

/** Ekran görüntüsü ve altındaki açıklama. */
export function Shot({
  src,
  alt,
  className = "",
  ratio = "16 / 9",
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={`shot reveal-shot frame ${className}`} style={{ aspectRatio: ratio }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

export function Highlights({ project, locale }: { project: Project; locale: Locale }) {
  if (!project.highlights?.length) return null;
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      {project.highlights.map((h) => (
        <div key={h.value.en} className="flex flex-col-reverse justify-end">
          <dt className="text-[0.95rem] leading-snug text-[var(--muted)]">{t(h.label, locale)}</dt>
          <dd className="font-display text-3xl font-bold tracking-tight">{t(h.value, locale)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectLinks({ project, locale, dict }: ProjectProps) {
  const repo = repoUrl(project);
  const title = t(project.title, locale);
  return (
    <div className="flex gap-6">
      <Link href={projectHref(project, locale)} className="link" aria-label={`${title}: ${dict.projects.viewProject}`}>
        {dict.projects.viewProject}
      </Link>
      {repo && (
        <a href={repo} target="_blank" rel="noopener noreferrer" className="link" aria-label={`${title}: GitHub`}>
          GitHub
        </a>
      )}
    </div>
  );
}

/** Görselli kart. */
export function ProjectCard({ project, locale, dict }: ProjectProps) {
  const title = t(project.title, locale);
  return (
    <article className="reveal">
      <Link href={projectHref(project, locale)} tabIndex={-1} aria-hidden className="mb-5 block">
        <Shot src={project.image ?? ""} alt="" />
      </Link>
      <h3 className="mb-2 text-2xl font-bold tracking-tight">{title}</h3>
      <p className="mb-3 max-w-[34rem] text-[var(--muted)]">{t(project.shortDescription, locale)}</p>
      <p className="mb-4 text-[0.95rem]">{project.technologies.join(", ")}</p>
      <ProjectLinks project={project} locale={locale} dict={dict} />
    </article>
  );
}

/** Görselsiz, tek satırlık kısa kayıt. */
export function ProjectRow({ project, locale, dict }: ProjectProps) {
  return (
    <li className="project-row grid gap-x-8 gap-y-2 py-5 md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-baseline">
      <div>
        <h3 className="text-lg font-semibold">{t(project.title, locale)}</h3>
        <p className="text-[0.95rem] text-[var(--muted)]">{tList(project.categories, locale).join(", ")}</p>
      </div>
      <div className="max-w-[38rem]">
        <p className="text-[var(--muted)]">{t(project.shortDescription, locale)}</p>
        <p className="text-[0.95rem]">{project.technologies.join(", ")}</p>
      </div>
      <ProjectLinks project={project} locale={locale} dict={dict} />
    </li>
  );
}
