import { ArrowLeft, ExternalLink, Info } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TracklistTable } from '../components/projects/TracklistTable';
import { PageMeta } from '../components/seo/PageMeta';
import { CoverArt } from '../components/ui/CoverArt';
import { PillButton } from '../components/ui/PillButton';
import { GitHubIcon } from '../components/ui/SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { usePlayer } from '../context/PlayerContext';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { categoryLabels, statusLabels, uiText } from '../data/ui';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const { selectProject } = usePlayer();

  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) {
      selectProject(project);
    }
  }, [project, selectProject]);

  if (!project) {
    return <NotFoundPage />;
  }

  const title = t(project.title);

  return (
    <div className="space-y-6">
      <PageMeta title={title} description={t(project.description)} />

      {/* Back Link */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[1px] text-text-muted hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={15} />
          <span>{t(uiText.actions.backToProjects)}</span>
        </Link>
      </div>

      {/* Album Header with extracted accent glow */}
      <section
        style={{
          background: `linear-gradient(180deg, ${project.accentColor}cc 0%, #181818 100%)`,
        }}
        className="rounded-[8px] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
          <div className="w-40 sm:w-48 shrink-0 shadow-heavy">
            <CoverArt
              src={project.coverImage}
              alt={title}
              accentColor={project.accentColor}
              badgeText={t(categoryLabels[project.category])}
              titleHint={title}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[1.4px] text-white/90">
                {t(uiText.projects.albumLabel)}
              </span>
              <span className="rounded-[2px] bg-black/40 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-accent">
                {t(statusLabels[project.status])}
              </span>
            </div>

            <h1 className="text-[26px] sm:text-[36px] font-bold leading-[1.15] text-white">
              {title}
            </h1>

            <p className="max-w-[680px] text-[14px] leading-relaxed text-white/85">
              {t(project.description)}
            </p>

            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/80">
              <span className="font-bold text-white">{profile.name}</span>
              <span>•</span>
              <span>{t(project.role)}</span>
              <span>•</span>
              <span>{project.period}</span>
              <span>•</span>
              <span>{uiText.projects.tracksCount(project.tracks.length, locale)}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3">
        {project.links.live && (
          <PillButton
            as="a"
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            size="md"
            icon={<ExternalLink size={15} />}
          >
            {t(uiText.actions.liveDemo)}
          </PillButton>
        )}

        {project.links.github && (
          <PillButton
            as="a"
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            size="md"
            icon={<GitHubIcon size={15} />}
          >
            {t(uiText.actions.sourceCode)}
          </PillButton>
        )}

        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-bg-base/60 px-3 py-1.5 text-[12px] text-info">
          <Info size={14} aria-hidden="true" />
          <span>{t(uiText.projects.placeholderNotice)}</span>
        </span>
      </div>

      {/* Tech Stack Strip */}
      <section aria-labelledby="tech-stack-heading" className="space-y-2.5">
        <h2
          id="tech-stack-heading"
          className="text-[14px] font-bold uppercase tracking-[1.2px] text-text-muted"
        >
          {t(uiText.projects.techStackHeading)}
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-surface-interactive px-3.5 py-1.5 text-[13px] font-semibold text-text-primary"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Tracklist Section */}
      <section aria-labelledby="tracklist-heading" className="space-y-3">
        <div>
          <h2
            id="tracklist-heading"
            className="text-[20px] sm:text-[22px] font-bold leading-tight text-text-primary"
          >
            {t(uiText.projects.tracklistHeading)}
          </h2>
          <p className="mt-1 text-[13px] text-text-muted">
            {t(uiText.projects.tracklistHint)}
          </p>
        </div>

        <TracklistTable tracks={project.tracks} />
      </section>

      {/* Optional Screenshots Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-labelledby="gallery-heading" className="space-y-3">
          <h2
            id="gallery-heading"
            className="text-[20px] font-bold text-text-primary"
          >
            {t(uiText.projects.galleryHeading)}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-[8px] bg-bg-base shadow-medium"
              >
                <img
                  src={shot.src}
                  alt={t(shot.alt)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="px-3.5 py-2.5 text-[12px] text-text-muted">
                  {t(shot.alt)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
