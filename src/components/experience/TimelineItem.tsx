import { MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { ExperienceItem } from '../../types/portfolio';

interface TimelineItemProps {
  item: ExperienceItem;
  isLast: boolean;
}

export function TimelineItem({ item, isLast }: TimelineItemProps) {
  const { t } = useLanguage();

  return (
    <article className="relative pl-8 pb-8 last:pb-0">
      {/* Vertical timeline track */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[9px] top-5 bottom-0 w-[2px] bg-surface-elevated"
        />
      )}

      {/* Milestone dot */}
      <span
        aria-hidden="true"
        className={[
          'absolute left-0 top-1.5 flex h-5 w-5 items-center justify-center rounded-full',
          item.current ? 'bg-accent/20' : 'bg-surface-elevated',
        ].join(' ')}
      >
        <span
          className={[
            'h-2.5 w-2.5 rounded-full',
            item.current ? 'bg-accent' : 'bg-border-strong',
          ].join(' ')}
        />
      </span>

      <div className="rounded-[8px] bg-surface-interactive/75 p-4 sm:p-5 transition-colors hover:bg-surface-elevated">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold uppercase tracking-[1px] text-text-muted">
              {t(item.period)}
            </span>
            {item.current && (
              <span className="rounded-[2px] bg-accent/15 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-accent">
                {t(uiText.experience.currentBadge)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] text-text-muted">
            <MapPin size={13} aria-hidden="true" />
            {t(item.location)}
          </span>
        </div>

        <h3 className="mt-2 text-[18px] font-bold leading-snug text-text-primary">
          {t(item.role)}
        </h3>
        <p className="mt-0.5 text-[14px] font-semibold text-accent">
          {item.company}
          {item.department && (
            <span className="font-normal text-text-secondary">
              {' '}
              — {t(item.department)}
            </span>
          )}
        </p>

        <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
          {t(item.summary)}
        </p>

        <ul className="mt-3.5 space-y-2 text-[14px] leading-relaxed text-text-secondary">
          {item.highlights.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{t(bullet)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-bg-base/80 px-3 py-1 text-[12px] font-semibold text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
