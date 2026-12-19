import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { projects } from "@/lib/data/projects";
import { SITE_URL } from "@/lib/constants/site";
import Container from "@/app/components/Container";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { ProjectCard, ProjectRow } from "@/app/components/ProjectCard";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  return {
    title: `${dict.projects.allTitle} — Atilla Mercimek`,
    description: dict.projects.allSubtitle,
    alternates: {
      canonical: `${SITE_URL}/${locale}/projects/`,
      languages: {
        tr: `${SITE_URL}/tr/projects/`,
        en: `${SITE_URL}/en/projects/`,
      },
    },
  };
}

export default async function ProjectsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dict = getDictionary(locale);
  // Ekran görüntüsü olanlar kart, yalnızca çizim kapağı olan eski çalışmalar satır olarak gösterilir.
  const withShot = projects.filter((p) => p.image?.endsWith(".webp"));
  const rest = projects.filter((p) => !withShot.includes(p));

  return (
    <>
      <Container>
        <Navbar locale={locale} dict={dict} />
        <main id="main-content" className="pt-10 pb-20 md:pt-14 md:pb-28">
          <h1 className="enter mb-3 text-[clamp(2.1rem,5vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.028em]">
            {dict.projects.allTitle}
          </h1>
          <p className="enter mb-14 text-lg text-[var(--muted)]">{dict.projects.allSubtitle}</p>

          <div className="grid gap-x-12 gap-y-16 md:grid-cols-2">
            {withShot.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} dict={dict} />
            ))}
          </div>

          <h2 className="reveal mt-20 mb-5 text-2xl font-bold tracking-tight">{dict.projects.other}</h2>
          <ul className="list-none">
            {rest.map((project) => (
              <ProjectRow key={project.slug} project={project} locale={locale} dict={dict} />
            ))}
          </ul>
        </main>
      </Container>
      <Footer dict={dict} />
    </>
  );
}
