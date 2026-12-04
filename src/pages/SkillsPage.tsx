import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/seo/PageMeta';
import { GenreCard } from '../components/skills/GenreCard';
import { SkillChipGroup } from '../components/skills/SkillChipGroup';
import { GenreChip } from '../components/ui/GenreChip';
import { useLanguage } from '../context/LanguageContext';
import { skillGenres, skills } from '../data/skills';
import { uiText } from '../data/ui';
import type { SkillGenreId } from '../types/portfolio';

type GenreFilter = 'all' | SkillGenreId;

function isSkillGenreId(val: string | null): val is SkillGenreId {
  return skillGenres.some((g) => g.id === val);
}

export function SkillsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramGenre = searchParams.get('genre');
  const activeGenre: GenreFilter = isSkillGenreId(paramGenre) ? paramGenre : 'all';

  const setGenre = (next: GenreFilter) => {
    if (next === 'all') {
      searchParams.delete('genre');
    } else {
      searchParams.set('genre', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const visibleGenres = useMemo(() => {
    if (activeGenre === 'all') return skillGenres;
    return skillGenres.filter((g) => g.id === activeGenre);
  }, [activeGenre]);

  return (
    <div className="page-shell space-y-10">
      <PageMeta
        title={t(uiText.nav.skills)}
        description={t(uiText.skills.subtitle)}
      />

      <header className="border-b border-outline-strong pb-7">
        <span className="chapter-code">{t(uiText.skills.eyebrow)}</span>
        <div className="chapter-title-row">
          <h1 className="chapter-title">{t(uiText.skills.title)}</h1>
          <span className="rounded-[2px] border border-outline-strong bg-glass px-3 py-1 font-mono text-[11px] font-bold tracking-[1px] text-ink">
            {String(skills.length).padStart(2, '0')} TECHNOLOGIES
          </span>
        </div>
        <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-muted-bright">
          {t(uiText.skills.subtitle)}
        </p>
      </header>

      {/* Domain Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <GenreChip
          label={t(uiText.skills.allDomains)}
          count={skills.length}
          active={activeGenre === 'all'}
          onClick={() => setGenre('all')}
        />
        {skillGenres.map((genre) => (
          <GenreChip
            key={genre.id}
            label={t(genre.name)}
            count={skills.filter((s) => s.genre === genre.id).length}
            active={activeGenre === genre.id}
            onClick={() => setGenre(activeGenre === genre.id ? 'all' : genre.id)}
          />
        ))}
      </div>

      {/* Monochrome Specimen Domain Cards */}
      <section aria-labelledby="browse-domains-heading" className="space-y-4">
        <h2
          id="browse-domains-heading"
          className="font-mono text-[11px] font-bold uppercase tracking-[1.6px] text-muted"
        >
          // {t(uiText.skills.browseDomains)}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGenres.map((genre, idx) => (
            <GenreCard
              key={genre.id}
              genre={genre}
              index={idx}
              count={skills.filter((s) => s.genre === genre.id).length}
              active={activeGenre === genre.id}
              onClick={() => setGenre(activeGenre === genre.id ? 'all' : genre.id)}
            />
          ))}
        </div>
      </section>

      {/* Technology Matrix with 45° Chamfered Tiles */}
      <section aria-labelledby="stack-list-heading" className="space-y-4">
        <h2
          id="stack-list-heading"
          className="font-mono text-[11px] font-bold uppercase tracking-[1.6px] text-muted"
        >
          // {t(uiText.skills.stackList)}
        </h2>
        <div className="space-y-5">
          {visibleGenres.map((genre, idx) => (
            <SkillChipGroup
              key={genre.id}
              genre={genre}
              index={idx}
              items={skills.filter((s) => s.genre === genre.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
