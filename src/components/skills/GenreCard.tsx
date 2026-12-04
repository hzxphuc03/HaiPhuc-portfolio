import { useLanguage } from '../../context/LanguageContext';
import type { SkillGenre } from '../../types/portfolio';
import { useScrollDirector } from '../soty/ScrollDirector';

interface GenreCardProps {
  genre: SkillGenre;
  index?: number;
  count: number;
  active?: boolean;
  onClick?: () => void;
}

export function GenreCard({
  genre,
  index = 0,
  count,
  active = false,
  onClick,
}: GenreCardProps) {
  const { t } = useLanguage();
  const { setCursor, resetCursor } = useScrollDirector();
  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      onMouseEnter={() => setCursor('FILTER', 'label')}
      onMouseLeave={resetCursor}
      className={[
        'group relative flex min-h-[146px] flex-col justify-between overflow-hidden rounded-[2px] border p-5 text-left transition-all duration-200 cursor-pointer',
        active
          ? 'border-ink bg-ink text-canvas'
          : 'border-outline-strong bg-glass-strong text-ink hover:border-ink hover:bg-ink hover:text-canvas',
      ].join(' ')}
    >
      {/* Subtle 32px technical specimen grid */}
      <span
        aria-hidden="true"
        className="specimen-grid opacity-30 transition-opacity group-hover:opacity-15"
      />

      {/* Oversized background numeral */}
      <span
        aria-hidden="true"
        className={[
          'pointer-events-none absolute -bottom-3 right-3 font-display text-[72px] font-extrabold leading-none tracking-[-0.06em] transition-transform duration-300 group-hover:-translate-x-1',
          active
            ? 'text-canvas/15'
            : 'text-ink/10 group-hover:text-canvas/15',
        ].join(' ')}
      >
        {indexLabel}
      </span>

      <div className="relative z-10 flex items-start justify-between gap-2">
        <span
          className={[
            'font-mono text-[10.5px] font-bold uppercase tracking-[1.4px]',
            active ? 'text-canvas/70' : 'text-muted group-hover:text-canvas/70',
          ].join(' ')}
        >
          {indexLabel} // DOMAIN
        </span>
        <span
          className={[
            'rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-bold',
            active
              ? 'border-canvas/40 text-canvas'
              : 'border-outline text-muted-bright group-hover:border-canvas/40 group-hover:text-canvas',
          ].join(' ')}
        >
          {String(count).padStart(2, '0')}
        </span>
      </div>

      <div className="relative z-10 mt-4">
        <h3 className="font-heading text-[18px] font-bold uppercase leading-snug tracking-[-0.015em]">
          {t(genre.name)}
        </h3>
        <p
          className={[
            'mt-1.5 line-clamp-2 text-[12.5px] leading-snug',
            active
              ? 'text-canvas/78'
              : 'text-muted-bright group-hover:text-canvas/78',
          ].join(' ')}
        >
          {t(genre.tagline)}
        </p>
      </div>
    </button>
  );
}
