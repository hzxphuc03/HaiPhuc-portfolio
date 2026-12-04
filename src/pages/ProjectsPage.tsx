import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { SideProjectsSection } from '../components/projects/SideProjectsSection';
import { PageMeta } from '../components/seo/PageMeta';
import { GenreChip } from '../components/ui/GenreChip';
import { PillButton } from '../components/ui/PillButton';
import { SearchInput } from '../components/ui/SearchInput';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { sideProjects } from '../data/sideProjects';
import { categoryLabels, uiText } from '../data/ui';
import type { ProjectCategory } from '../types/portfolio';

type FilterValue = 'all' | ProjectCategory;

export function ProjectsPage() {
  const { locale, t } = useLanguage();
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterValue>('all');

  useEffect(() => {
    if (hash === '#side-projects') {
      document.getElementById('side-projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const availableCategories = useMemo(() => {
    const unique = new Set<ProjectCategory>(projects.map((p) => p.category));
    return Array.from(unique);
  }, []);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory;

      if (!matchesCategory) return false;
      if (!normalized) return true;

      const haystack = [
        project.title.vi,
        project.title.en,
        project.subtitle.vi,
        project.subtitle.en,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [activeCategory, query]);

  return (
    <div className="space-y-6">
      <PageMeta
        title={t(uiText.nav.projects)}
        description={t(uiText.projects.subtitle)}
      />

      <header className="space-y-2">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-[24px] sm:text-[28px] font-bold leading-tight text-text-primary">
            {t(uiText.projects.title)}
          </h1>
          <span className="rounded-full bg-surface-interactive px-3 py-1 text-[12px] font-bold text-text-secondary">
            {uiText.projects.releaseCount(projects.length, locale)}
          </span>
        </div>
        <p className="text-[14px] text-text-muted">
          {t(uiText.projects.subtitle)}
        </p>
      </header>

      {/* Search + Category Filter Pills */}
      <div className="flex flex-col gap-3.5">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={t(uiText.projects.searchPlaceholder)}
          ariaLabel={t(uiText.projects.searchPlaceholder)}
        />

        <div className="flex flex-wrap items-center gap-2">
          <GenreChip
            label={t(uiText.projects.allFilter)}
            count={projects.length}
            active={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
          />
          {availableCategories.map((cat) => (
            <GenreChip
              key={cat}
              label={t(categoryLabels[cat])}
              count={projects.filter((p) => p.category === cat).length}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredProjects.length > 0 ? (
        <ProjectGrid items={filteredProjects} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-[8px] bg-bg-base/50 px-6 py-14 text-center">
          <p className="text-[18px] font-bold text-text-primary">
            {t(uiText.projects.emptyTitle)}
          </p>
          <p className="mt-1.5 max-w-[420px] text-[14px] text-text-muted">
            {t(uiText.projects.emptySubtitle)}
          </p>
          <PillButton
            variant="outlined"
            size="sm"
            className="mt-5"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
          >
            {t(uiText.actions.resetFilters)}
          </PillButton>
        </div>
      )}

      {/* Side Projects */}
      <div className="border-t border-white/5 pt-8">
        <SideProjectsSection id="side-projects" items={sideProjects} />
      </div>
    </div>
  );
}
