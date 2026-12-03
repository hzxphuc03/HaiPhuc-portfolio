import { useLanguage } from '../../context/LanguageContext';
import { skillLevelLabels } from '../../data/ui';
import type { Skill, SkillGenre } from '../../types/portfolio';

interface SkillChipGroupProps {
  genre: SkillGenre;
  items: Skill[];
}

export function SkillChipGroup({ genre, items }: SkillChipGroupProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section className="rounded-[8px] bg-bg-base/50 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[18px] font-semibold leading-tight text-text-primary">
          {t(genre.name)}
        </h3>
        <span className="text-[12px] text-text-muted">{t(genre.tagline)}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <div
            key={skill.name}
            className="inline-flex items-center gap-2 rounded-full bg-surface-interactive px-3.5 py-2 text-[14px] text-text-primary transition-colors hover:bg-surface-hover"
          >
            {skill.level === 'core' && (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-accent"
              />
            )}
            <span className={skill.level === 'core' ? 'font-bold' : 'font-normal'}>
              {skill.name}
            </span>
            <span className="rounded-full bg-bg-base/70 px-2 py-0.5 text-[10.5px] font-semibold capitalize text-text-muted">
              {t(skillLevelLabels[skill.level])}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
