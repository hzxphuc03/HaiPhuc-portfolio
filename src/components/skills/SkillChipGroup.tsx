import { useLanguage } from '../../context/LanguageContext';
import { skillLevelLabels } from '../../data/ui';
import type { Skill, SkillGenre } from '../../types/portfolio';

interface SkillChipGroupProps {
  genre: SkillGenre;
  index?: number;
  items: Skill[];
}

export function SkillChipGroup({ genre, index = 0, items }: SkillChipGroupProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <section className="border-t border-outline-strong bg-glass/65 px-5 py-6 backdrop-blur-md">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-outline pb-3.5">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-mono text-[11px] font-bold tracking-[1.4px] text-muted">
            {indexLabel} //
          </span>
          <h3 className="font-heading text-[20px] font-bold uppercase leading-tight tracking-[-0.02em] text-ink">
            {t(genre.name)}
          </h3>
        </div>
        <span className="font-mono text-[11.5px] text-muted">
          {t(genre.tagline)}
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <div
            key={skill.name}
            className="chamfer-tile group"
          >
            <span
              aria-hidden="true"
              className={`chamfer-dot${skill.level === 'core' ? ' chamfer-dot-core' : ''}`}
            />
            <span className={skill.level === 'core' ? 'font-bold' : 'font-medium'}>
              {skill.name}
            </span>
            <span className="ml-1 font-mono text-[9.5px] tracking-[0.8px] opacity-65">
              [{t(skillLevelLabels[skill.level])}]
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
