"use client";

interface ThemeToggleProps {
  /** Düğmenin ekran okuyucu adı, ör. "Açık tema / Koyu tema". */
  label: string;
}

/** Tema, sayfa çizilmeden önce app/layout.tsx içindeki betikle uygulanır. */
export default function ThemeToggle({ label }: ThemeToggleProps) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("light") ? "dark" : "light";
    // Renk geçişleri açık kalırsa öğeler yeni temaya farklı anlarda geçer.
    root.classList.add("theme-switching");
    root.classList.toggle("light", next === "light");
    root.classList.toggle("dark", next === "dark");
    void getComputedStyle(root).color;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* depolama kapalıysa seçim yalnızca bu sayfada geçerli olur */
    }
  };

  return (
    <button type="button" onClick={toggle} className="icon-btn" aria-label={label} title={label}>
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <g className="icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </g>
        <path className="icon-moon" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
      </svg>
    </button>
  );
}
