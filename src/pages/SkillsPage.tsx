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
    <div className="space-y-7">
      <PageMeta
        title={t(uiText.nav.skills)}
        description={t(uiText.skills.subtitle)}
      />

      <header className="space-y-2">
        <h1 className="text-[24px] sm:text-[28px] font-bold leading-tight text-text-primary">
          {t(uiText.skills.title)}
        </h1>
        <p className="text-[14px] text-text-muted">
          {t(uiText.skills.subtitle)}
        </p>
      </header>

      {/* Genre Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <GenreChip
          label={t(uiText.skills.allGenres)}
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

      {/* Browse Genres Artwork Cards */}
      <section aria-labelledby="browse-genres-heading" className="space-y-3">
        <h2
          id="browse-genres-heading"
          className="text-[18px] font-semibold text-text-primary"
        >
          {t(uiText.skills.browseGenres)}
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {skillGenres.map((genre) => (
            <GenreCard
              key={genre.id}
              genre={genre}
              count={skills.filter((s) => s.genre === genre.id).length}
              active={activeGenre === genre.id}
              onClick={() => setGenre(activeGenre === genre.id ? 'all' : genre.id)}
            />
          ))}
        </div>
      </section>

      {/* Skill Chip Groups */}
      <section aria-labelledby="stack-list-heading" className="space-y-4">
        <h2
          id="stack-list-heading"
          className="text-[18px] font-semibold text-text-primary"
        >
          {t(uiText.skills.stackList)}
        </h2>
        <div className="space-y-4">
          {visibleGenres.map((genre) => (
            <SkillChipGroup
              key={genre.id}
              genre={genre}
              items={skills.filter((s) => s.genre === genre.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
