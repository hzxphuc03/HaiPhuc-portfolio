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
    <div className="page-shell space-y-10">
      <PageMeta
        title={t(uiText.nav.projects)}
        description={t(uiText.projects.subtitle)}
      />

      <header className="border-b border-outline-strong pb-7">
        <span className="chapter-code">{t(uiText.projects.eyebrow)}</span>
        <div className="chapter-title-row">
          <h1 className="chapter-title">{t(uiText.projects.title)}</h1>
          <span className="rounded-[2px] border border-outline-strong bg-glass px-3 py-1 font-mono text-[11px] font-bold tracking-[1px] text-ink">
            {uiText.projects.releaseCount(projects.length, locale)}
          </span>
        </div>
        <p className="mt-3 max-w-[680px] text-[14.5px] leading-relaxed text-muted-bright">
          {t(uiText.projects.subtitle)}
        </p>
      </header>

      {/* Search + Category Filters */}
      <div className="flex flex-col gap-4">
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
        <div className="flex flex-col items-center justify-center rounded-[2px] border border-outline-strong bg-glass-strong/90 px-6 py-16 text-center">
          <p className="font-heading text-[20px] font-bold uppercase text-ink">
            {t(uiText.projects.emptyTitle)}
          </p>
          <p className="mt-2 max-w-[440px] text-[14px] text-muted-bright">
            {t(uiText.projects.emptySubtitle)}
          </p>
          <PillButton
            variant="outlined"
            size="sm"
            className="mt-6"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
          >
            {t(uiText.actions.resetFilters)}
          </PillButton>
        </div>
      )}

      {/* Side Projects Hairline Ledger */}
      <div className="border-t border-outline pt-12">
        <SideProjectsSection
          id="side-projects"
          eyebrow="02 // LIVE SHIPPED APPS"
          items={sideProjects}
        />
      </div>
    </div>
  );
}
