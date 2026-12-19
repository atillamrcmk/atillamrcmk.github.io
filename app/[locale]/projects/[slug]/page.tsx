import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { getAllProjectSlugs, getProjectBySlug, t, tList } from "@/lib/data/projects";
import { fetchGitHubRepoMeta } from "@/lib/github/fetch-repos";
import { SITE_URL } from "@/lib/constants/site";
import { formatIsoDate } from "@/lib/utils/format";
import Container from "@/app/components/Container";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { Highlights, repoUrl } from "@/app/components/ProjectCard";

export function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const title = t(project.title, locale);
  const description = t(project.shortDescription, locale);
  const path = `/${locale}/projects/${slug}/`;

  return {
    title: `${title} — Atilla Mercimek`,
    description,
    alternates: {
      canonical: `${SITE_URL}${path}`,
      languages: {
        tr: `${SITE_URL}/tr/projects/${slug}/`,
        en: `${SITE_URL}/en/projects/${slug}/`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      locale: locale === "tr" ? "tr_TR" : "en_US",
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-x-12 gap-y-3 border-t border-[var(--border)] py-8 md:grid-cols-[14rem_minmax(0,1fr)]">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="max-w-[42rem] text-[var(--muted)]">{children}</div>
    </section>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Section title={title}>
      <ul className="list-disc space-y-2 pl-5 marker:text-[var(--accent)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Section>
  );
}

function Figure({ src, caption, eager = false }: { src: string; caption: string; eager?: boolean }) {
  return (
    <figure>
      <div className="frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={caption} className="block h-auto w-full" loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
      <figcaption className="mt-3 text-[0.95rem] text-[var(--muted)]">{caption}</figcaption>
    </figure>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const meta = await fetchGitHubRepoMeta(project.githubRepo);
  const title = t(project.title, locale);
  const description = t(project.description, locale);
  const problem = t(project.problem, locale);
  const solution = t(project.solution, locale);
  const features = tList(project.features, locale);
  const architecture = tList(project.architecture, locale);
  const decisions = tList(project.decisions, locale);
  const limitations = tList(project.limitations, locale);
  const future = tList(project.future, locale);
  const github = repoUrl(project);
  const gallery = project.gallery ?? [];
  const hasShot = project.image?.endsWith(".webp");

  return (
    <>
      <Container>
        <Navbar locale={locale} dict={dict} />
        <main id="main-content" className="pt-8 pb-20 md:pt-12 md:pb-28">
          <Link href={`/${locale}/projects/`} className="link">
            {dict.projects.back}
          </Link>

          <header className="mt-10 mb-12 grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="enter lg:col-span-8">
              <h1 className="mb-5 text-[clamp(2.1rem,5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.028em]">
                {title}
              </h1>
              <p className="max-w-[42rem] text-xl leading-relaxed text-[var(--muted)]">{description}</p>
            </div>
            <dl className="enter space-y-4 self-end lg:col-span-4">
              <div>
                <dt className="text-[0.95rem] text-[var(--muted)]">{dict.projects.stack}</dt>
                <dd>{project.technologies.join(", ")}</dd>
              </div>
              {project.independent && <dd>{dict.projects.independentNote}</dd>}
              {github && (
                <dd>
                  <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-small">
                    {dict.projects.github}
                  </a>
                </dd>
              )}
            </dl>
          </header>

          {hasShot && project.image && (
            <div className="enter mb-14 [--i:2]">
              <Figure src={project.image} caption={t(project.imageCaption, locale) || title} eager />
            </div>
          )}

          <div>
            {project.highlights && (
              <Section title={dict.projects.results}>
                <div className="text-[var(--text)]">
                  <Highlights project={project} locale={locale} />
                </div>
              </Section>
            )}
            {problem && <Section title={dict.projects.problem}>{problem}</Section>}
            {solution && <Section title={dict.projects.solution}>{solution}</Section>}
            <ListSection title={dict.projects.features} items={features} />
            <ListSection title={dict.projects.architecture} items={architecture} />
            <ListSection title={dict.projects.decisions} items={decisions} />
            <ListSection title={dict.projects.limitations} items={limitations} />
            <ListSection title={dict.projects.future} items={future} />
            {gallery.length > 0 && (
              <section className="border-t border-[var(--border)] py-8">
                <h2 className="mb-6 text-xl font-semibold tracking-tight">{dict.projects.screenshots}</h2>
                <div className={`grid gap-8 ${gallery.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}>
                  {gallery.map((shot) => (
                    <Figure key={shot.src} src={shot.src} caption={t(shot.caption, locale)} />
                  ))}
                </div>
              </section>
            )}

            {meta && (
              <Section title="GitHub">
                <div className="space-y-1">
                  {meta.language && (
                    <p>
                      {dict.projects.metaLanguage}:{" "}
                      <span className="text-[var(--text)]">{meta.language}</span>
                    </p>
                  )}
                  {meta.stars > 0 && (
                    <p>
                      {dict.projects.metaStars}:{" "}
                      <span className="text-[var(--text)]">{meta.stars}</span>
                    </p>
                  )}
                  {meta.forks > 0 && (
                    <p>
                      {dict.projects.metaForks}:{" "}
                      <span className="text-[var(--text)]">{meta.forks}</span>
                    </p>
                  )}
                  {meta.updatedAt && (
                    <p>
                      {dict.projects.metaUpdated}:{" "}
                      <span className="text-[var(--text)]">
                        {formatIsoDate(meta.updatedAt, locale)}
                      </span>
                    </p>
                  )}
                </div>
              </Section>
            )}
          </div>
        </main>
      </Container>
      <Footer dict={dict} />
    </>
  );
}
