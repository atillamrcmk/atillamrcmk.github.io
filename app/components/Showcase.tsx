"use client";

import Link from "next/link";
import { useState } from "react";

export interface ShowcaseSlide {
  slug: string;
  title: string;
  image: string;
  href: string;
}

interface ShowcaseProps {
  slides: ShowcaseSlide[];
  label: string;
  pauseLabel: string;
  playLabel: string;
}

/**
 * Süreyi CSS animasyonu tutar: aktif sekmenin çubuğu dolunca sıradaki projeye geçilir.
 * Böylece üzerine gelince veya hareket kısıtlıyken durması için ayrıca zamanlayıcı gerekmez.
 */
export default function Showcase({ slides, label, pauseLabel, playLabel }: ShowcaseProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  return (
    <section className="showcase" data-paused={paused} aria-label={label}>
      <div className="showcase__stage frame">
        {slides.map((slide, i) => (
          <Link
            key={slide.slug}
            href={slide.href}
            className="showcase__slide"
            data-active={i === active}
            aria-hidden={i !== active}
            tabIndex={i === active ? 0 : -1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.image}
              alt={slide.title}
              width={1600}
              height={900}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
          </Link>
        ))}
      </div>

      <div className="showcase__tabs mt-5 flex items-start gap-3 sm:gap-4">
        <div className="grid flex-1 gap-3 sm:gap-4" style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}>
          {slides.map((slide, i) => (
            <button
              key={slide.slug}
              type="button"
              className="showcase__tab"
              aria-current={i === active}
              aria-label={slide.title}
              onClick={() => setActive(i)}
            >
              <span className="showcase__track" aria-hidden>
                {i === active && (
                  <span
                    className="showcase__fill"
                    onAnimationEnd={() => setActive((i + 1) % slides.length)}
                  />
                )}
              </span>
              <span className="hidden sm:block">{slide.title}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="showcase__toggle icon-btn -mt-0.5 shrink-0"
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => setPaused((p) => !p)}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
        </button>
      </div>
      <p className="mt-1 text-[0.95rem] text-[var(--muted)] sm:hidden">{slides[active].title}</p>
    </section>
  );
}
