import type { Project } from '../../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  items: Project[];
}

export function ProjectGrid({ items }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
      {items.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
