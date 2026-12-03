import { useLanguage } from '../../context/LanguageContext';
import type { SkillGenre } from '../../types/portfolio';

interface GenreCardProps {
  genre: SkillGenre;
  count: number;
  active?: boolean;
  onClick?: () => void;
}

export function GenreCard({ genre, count, active = false, onClick }: GenreCardProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        background: `linear-gradient(135deg, ${genre.cardColor} 0%, #181818 100%)`,
      }}
      className={[
        'group relative flex min-h-[124px] flex-col justify-between overflow-hidden rounded-[8px] p-4 text-left transition-all duration-150 cursor-pointer hover:brightness-110 hover:shadow-medium',
        active ? 'ring-2 ring-accent shadow-medium' : 'ring-1 ring-white/5',
      ].join(' ')}
    >
      {/* Decorative angled sound card block */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 h-16 w-16 rotate-12 rounded-[6px] bg-black/25 transition-transform duration-200 group-hover:rotate-6"
      />

      <div className="relative flex items-start justify-between gap-2">
        <h3 className="text-[16px] font-bold leading-snug text-white">
          {t(genre.name)}
        </h3>
        <span className="shrink-0 rounded-full bg-black/40 px-2 py-0.5 text-[11px] font-bold text-text-bright">
          {count}
        </span>
      </div>

      <p className="relative mt-2 line-clamp-2 text-[12px] leading-snug text-white/80">
        {t(genre.tagline)}
      </p>
    </button>
  );
}
