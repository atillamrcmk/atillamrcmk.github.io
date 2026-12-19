import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import type { Locale } from "@/lib/i18n/config";
import { getCvUrl, hasCv } from "@/lib/constants/cv";
import { SITE_NAME, SOCIAL } from "@/lib/constants/site";
import { getFeaturedProjects, t } from "@/lib/data/projects";
import Showcase from "./Showcase";

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero({ locale, dict }: HeroProps) {
  const slides = getFeaturedProjects()
    .slice(0, 4)
    .map((p) => ({
      slug: p.slug,
      title: t(p.title, locale),
      image: p.image ?? "",
      href: `/${locale}/projects/${p.slug}/`,
    }));

  return (
    <section id="hero" className="pt-8 pb-10 md:pt-14" aria-labelledby="hero-heading">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
        <div>
          <div className="enter mb-7 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait.webp"
              alt={dict.hero.photoAlt}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-[var(--border)] object-cover"
            />
            <p className="leading-snug">
              <span className="block font-semibold">{SITE_NAME}</span>
              <span className="text-[var(--muted)]">{dict.hero.label}</span>
            </p>
          </div>

          <h1
            id="hero-heading"
            className="enter mb-6 text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.028em]"
            style={order(1)}
          >
            {dict.hero.heading}
          </h1>

          <p className="enter mb-8 max-w-[34rem] text-lg text-[var(--muted)]" style={order(2)}>
            {dict.hero.body}
          </p>

          <div className="enter mb-6 flex flex-wrap gap-3" style={order(3)}>
            <a href="#projects" className="btn btn-primary">
              {dict.hero.ctaProjects}
            </a>
            {hasCv(locale) && (
              <a href={getCvUrl(locale)} target="_blank" rel="noopener noreferrer" className="btn">
                {dict.hero.ctaCv}
              </a>
            )}
          </div>

          <div className="enter flex gap-6" style={order(4)}>
            <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="link">
              GitHub
            </a>
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="link">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="enter min-w-0" style={order(3)}>
          <Showcase
            slides={slides}
            label={dict.hero.showcaseLabel}
            pauseLabel={dict.hero.pause}
            playLabel={dict.hero.play}
          />
        </div>
      </div>
    </section>
  );
}
