import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { usePlayer } from '../../context/PlayerContext';
import { categoryLabels, uiText } from '../../data/ui';
import type { Project } from '../../types/portfolio';
import { CoverArt } from '../ui/CoverArt';
import { PlayButton } from '../ui/PlayButton';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { selectProject } = usePlayer();

  const title = t(project.title);
  const subtitle = t(project.subtitle);
  const visibleTech = project.techStack.slice(0, 3);
  const extraCount = project.techStack.length - visibleTech.length;

  const handleOpen = () => {
    selectProject(project);
    navigate(`/projects/${project.slug}`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`${t(uiText.actions.openProject)}: ${title}`}
      className="group relative flex flex-col rounded-[8px] bg-surface-interactive/60 p-3.5 transition-all duration-200 hover:bg-surface-elevated hover:shadow-medium cursor-pointer focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="relative mb-3.5">
        <CoverArt
          src={project.coverImage}
          alt={title}
          accentColor={project.accentColor}
          badgeText={t(categoryLabels[project.category])}
          titleHint={title}
        />

        <div className="pointer-events-none absolute bottom-2 right-2 translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <PlayButton
            size="md"
            label={`${t(uiText.actions.openProject)}: ${title}`}
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
          />
        </div>
      </div>

      <h3 className="truncate text-[16px] font-bold leading-snug text-text-primary">
        {title}
      </h3>
      <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-[14px] leading-snug text-text-muted">
        {subtitle}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {visibleTech.map((tech) => (
          <span
            key={tech}
            className="rounded-[4px] bg-bg-base/70 px-2 py-0.5 text-[11px] font-semibold text-text-secondary"
          >
            {tech}
          </span>
        ))}
        {extraCount > 0 && (
          <span className="rounded-[4px] bg-bg-base/70 px-1.5 py-0.5 text-[11px] font-semibold text-text-muted">
            +{extraCount}
          </span>
        )}
      </div>
    </motion.article>
  );
}
