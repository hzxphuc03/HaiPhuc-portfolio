import type { Project } from '../../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  items: Project[];
}

export function ProjectGrid({ items }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((project, idx) => (
        <ProjectCard key={project.slug} project={project} index={idx} />
      ))}
    </div>
  );
}
