import { MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { ExperienceItem } from '../../types/portfolio';

interface TimelineItemProps {
  item: ExperienceItem;
  index?: number;
  isLast: boolean;
}

export function TimelineItem({ item, index = 0, isLast }: TimelineItemProps) {
  const { t } = useLanguage();
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <article className="relative pl-8 pb-9 last:pb-0 sm:pl-10">
      {/* Vertical 1px architectural rail */}
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[7px] top-6 bottom-0 w-px bg-outline-strong"
        />
      )}

      {/* Square 2px architectural node */}
      <span
        aria-hidden="true"
        className={[
          'absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-[2px] border',
          item.current
            ? 'border-ink bg-ink'
            : 'border-outline-strong bg-canvas',
        ].join(' ')}
      >
        <span
          className={[
            'h-[5px] w-[5px]',
            item.current ? 'bg-canvas' : 'bg-muted',
          ].join(' ')}
        />
      </span>

      <div className="rounded-[2px] border border-outline-strong bg-glass-strong/90 p-5 backdrop-blur-md transition-colors duration-200 hover:border-ink sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[11px] font-bold tracking-[1.4px] text-muted">
              {indexLabel} //
            </span>
            <span className="font-mono text-[11.5px] font-bold uppercase tracking-[1px] text-ink">
              {t(item.period)}
            </span>
            {item.current && (
              <span className="rounded-[2px] bg-ink px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-[1px] text-canvas">
                {t(uiText.experience.currentBadge)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <MapPin size={12} aria-hidden="true" />
            {t(item.location)}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-[21px] font-bold uppercase leading-snug tracking-[-0.015em] text-ink sm:text-[24px]">
          {t(item.role)}
        </h3>
        <p className="mt-1 font-mono text-[12px] font-semibold uppercase tracking-[0.8px] text-muted-bright">
          {item.company}
          {item.department && (
            <span className="font-normal text-muted">
              {' '}
              // {t(item.department)}
            </span>
          )}
        </p>

        <p className="mt-3.5 text-[14.5px] leading-relaxed text-muted-bright">
          {t(item.summary)}
        </p>

        <ul className="mt-4 space-y-2.5 border-t border-outline pt-4 text-[14px] leading-relaxed text-muted-bright">
          {item.highlights.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"
              />
              <span>{t(bullet)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-outline pt-4">
          {item.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[2px] border border-outline px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.6px] text-muted-bright"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
