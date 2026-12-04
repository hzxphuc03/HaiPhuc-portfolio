import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { categoryLabels, statusLabels, uiText } from '../../data/ui';
import type { Project } from '../../types/portfolio';
import { TiltCard } from '../soty/MotionPrimitives';
import { useScrollDirector } from '../soty/ScrollDirector';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { setCursor, resetCursor } = useScrollDirector();

  const title = t(project.title);
  const subtitle = t(project.subtitle);
  const indexLabel = String(index + 1).padStart(2, '0');
  const visibleTech = project.techStack.slice(0, 3);
  const extraCount = project.techStack.length - visibleTech.length;

  const handleOpen = () => {
    navigate(`/projects/${project.slug}`);
  };

  return (
    <TiltCard
      maxTilt={6}
      role="link"
      tabIndex={0}
      ariaLabel={`${t(uiText.actions.openProject)}: ${title}`}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      onMouseEnter={() => setCursor('VIEW ↗', 'label')}
      onMouseLeave={resetCursor}
      className="monolith-card group cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10.5px] font-bold tracking-[1.6px] text-muted-bright">
          {indexLabel} // {t(categoryLabels[project.category]).toUpperCase()}
        </span>
        <span
          aria-hidden="true"
          className="grid h-8 w-8 place-items-center rounded-[2px] border border-outline-strong text-ink transition-all duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:border-ink group-hover:bg-ink group-hover:text-canvas"
        >
          <ArrowUpRight size={15} />
        </span>
      </div>

      {/* Architectural Monochrome Specimen Plate */}
      <div className="specimen-plate" aria-hidden="true">
        <div className="specimen-grid" />
        <div className="specimen-corners">
          <span>+</span>
          <span>+</span>
        </div>
        <span className="specimen-num">{indexLabel}</span>
        <div className="specimen-meta">
          <span>STATUS // {t(statusLabels[project.status])}</span>
          <span>{project.period}</span>
        </div>
      </div>

      {/* Copy */}
      <div className="flex flex-1 flex-col">
        <h3 className="font-heading text-[20px] font-bold leading-snug tracking-[-0.02em] text-ink uppercase">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted-bright">
          {subtitle}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="rounded-[2px] border border-outline px-2 py-1 font-mono text-[10px] uppercase tracking-[0.6px] text-muted"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span className="rounded-[2px] border border-outline px-2 py-1 font-mono text-[10px] text-muted">
              +{extraCount}
            </span>
          )}
        </div>
      </div>

      {/* Footer CTA Strip */}
      <div className="mt-auto border-t border-outline pt-4">
        <span className="project-visit-btn w-full">
          <span>{t(uiText.actions.openProject)}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
    </TiltCard>
  );
}
