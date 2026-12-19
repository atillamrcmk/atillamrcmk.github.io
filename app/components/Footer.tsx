import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { profile } from "@/lib/data/profile";

interface FooterProps {
  dict: Dictionary;
}

export default function Footer({ dict }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[0.95rem] text-[var(--muted)]">
        <p>
          © {new Date().getFullYear()} {profile.name}, {dict.footer.rights}
        </p>
        <div className="flex gap-6">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
