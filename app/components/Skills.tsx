import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { skillGroups } from "@/lib/data/skills";

interface SkillsProps {
  dict: Dictionary;
}

export default function Skills({ dict }: SkillsProps) {
  return (
    <div id="skills" className="reveal">
      <h2 className="section-title mb-6">{dict.sections.skills.title}</h2>
      <dl>
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="grid gap-x-6 border-t border-[var(--border)] py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]"
          >
            <dt className="font-semibold">{dict.skills.groups[group.id]}</dt>
            <dd className="text-[var(--muted)]">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
