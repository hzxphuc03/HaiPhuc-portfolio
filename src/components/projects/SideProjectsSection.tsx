import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { SideProject } from '../../types/portfolio';
import { SideProjectCard } from './SideProjectCard';

interface SideProjectsSectionProps {
  items: SideProject[];
  id?: string;
  showLinkToProjects?: boolean;
}

export function SideProjectsSection({
  items,
  id = 'side-projects',
  showLinkToProjects = false,
}: SideProjectsSectionProps) {
  const { locale, t } = useLanguage();

  if (items.length === 0) return null;

  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2
              id={headingId}
              className="text-[22px] sm:text-[24px] font-bold leading-tight text-text-primary"
            >
              {t(uiText.sideProjects.title)}
            </h2>
            <span className="rounded-full bg-surface-interactive px-2.5 py-0.5 text-[11.5px] font-bold text-text-secondary">
              {uiText.sideProjects.count(items.length, locale)}
            </span>
          </div>
          <p className="mt-1 text-[14px] text-text-muted">
            {t(uiText.sideProjects.subtitle)}
          </p>
        </div>

        {showLinkToProjects && (
          <Link
            to="/projects#side-projects"
            className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold uppercase tracking-[1px] text-text-muted hover:text-text-primary transition-colors"
          >
            <span>{t(uiText.actions.viewAll)}</span>
            <ArrowRight size={14} />
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((project) => (
          <SideProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
