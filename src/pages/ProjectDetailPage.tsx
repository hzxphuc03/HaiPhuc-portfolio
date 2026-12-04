import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { TracklistTable } from '../components/projects/TracklistTable';
import { PageMeta } from '../components/seo/PageMeta';
import { Magnetic } from '../components/soty/MotionPrimitives';
import { useScrollDirector } from '../components/soty/ScrollDirector';
import { PillButton } from '../components/ui/PillButton';
import { GitHubIcon } from '../components/ui/SocialIcons';
import { useLanguage } from '../context/LanguageContext';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { categoryLabels, statusLabels, uiText } from '../data/ui';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { locale, t } = useLanguage();
  const { setCursor, resetCursor } = useScrollDirector();

  const projectIdx = projects.findIndex((p) => p.slug === slug);
  const project = projectIdx >= 0 ? projects[projectIdx] : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  const title = t(project.title);
  const indexLabel = String(projectIdx + 1).padStart(2, '0');

  return (
    <div className="page-shell space-y-10">
      <PageMeta title={title} description={t(project.description)} />

      {/* Back Link */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-muted transition-colors hover:text-ink"
          onMouseEnter={() => setCursor('BACK ←', 'label')}
          onMouseLeave={resetCursor}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>{t(uiText.actions.backToProjects)}</span>
        </Link>
      </div>

      {/* Architectural Monochrome Specimen Header */}
      <section className="relative overflow-hidden rounded-[2px] border border-outline-strong bg-glass-strong/95 p-6 backdrop-blur-md sm:p-8">
        <div className="specimen-grid opacity-30" aria-hidden="true" />

        <div className="specimen-corners mb-6" aria-hidden="true">
          <span>+</span>
          <span>+</span>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-6 hidden font-display text-[128px] font-extrabold leading-none tracking-[-0.06em] text-ink/10 md:block"
        >
          {indexLabel}
        </span>

        <div className="relative z-10 max-w-[780px] space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[1.6px] text-muted">
              {indexLabel} // {t(uiText.projects.specimenLabel)}
            </span>
            <span className="rounded-[2px] bg-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[1px] text-canvas">
              {t(statusLabels[project.status])}
            </span>
            <span className="rounded-[2px] border border-outline-strong px-2 py-0.5 font-mono text-[10px] uppercase tracking-[1px] text-muted-bright">
              {t(categoryLabels[project.category])}
            </span>
          </div>

          <h1 className="chapter-title">{title}</h1>

          <p className="text-[15px] leading-relaxed text-muted-bright">
            {t(project.description)}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-outline pt-4 font-mono text-[11.5px] text-muted">
            <span className="font-bold text-ink">{profile.name}</span>
            <span>//</span>
            <span>{t(project.role)}</span>
            <span>//</span>
            <span>{project.period}</span>
            <span>//</span>
            <span>{uiText.projects.specsCount(project.tracks.length, locale)}</span>
          </div>
        </div>
      </section>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center gap-3">
        {project.links.live && (
          <Magnetic strength={6}>
            <PillButton
              as="a"
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="md"
              icon={<ArrowUpRight size={15} />}
              onMouseEnter={() => setCursor('LIVE ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              {t(uiText.actions.liveDemo)}
            </PillButton>
          </Magnetic>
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
            onMouseEnter={() => setCursor('GITHUB ↗', 'label')}
            onMouseLeave={resetCursor}
          >
            {t(uiText.actions.sourceCode)}
          </PillButton>
        )}

        <span className="ml-auto inline-flex items-center gap-2 rounded-[2px] border border-outline bg-glass px-3 py-2 font-mono text-[11px] text-muted">
          <Info size={13} aria-hidden="true" />
          <span>{t(uiText.projects.placeholderNotice)}</span>
        </span>
      </div>

      {/* Tech Stack Strip (Chamfered 45° Tiles) */}
      <section aria-labelledby="tech-stack-heading" className="space-y-4">
        <h2
          id="tech-stack-heading"
          className="font-mono text-[11px] font-bold uppercase tracking-[1.6px] text-muted"
        >
          // {t(uiText.projects.techStackHeading)}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.techStack.map((tech) => (
            <span key={tech} className="chamfer-tile !py-2.5 !px-4 !text-[12px]">
              <span className="chamfer-dot chamfer-dot-core" aria-hidden="true" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Engineering Specifications Ledger */}
      <section aria-labelledby="tracklist-heading" className="space-y-4">
        <div>
          <span className="chapter-code">SPECIFICATIONS // ARCHITECTURE</span>
          <h2
            id="tracklist-heading"
            className="font-heading text-[24px] font-bold uppercase leading-tight text-ink sm:text-[28px]"
          >
            {t(uiText.projects.tracklistHeading)}
          </h2>
          <p className="mt-1.5 text-[14px] text-muted-bright">
            {t(uiText.projects.tracklistHint)}
          </p>
        </div>

        <TracklistTable tracks={project.tracks} />
      </section>

      {/* Optional Screenshots Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-labelledby="gallery-heading" className="space-y-4">
          <h2
            id="gallery-heading"
            className="font-heading text-[22px] font-bold uppercase text-ink"
          >
            {t(uiText.projects.galleryHeading)}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-[2px] border border-outline-strong bg-glass-strong"
              >
                <img
                  src={shot.src}
                  alt={t(shot.alt)}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />
                <figcaption className="border-t border-outline px-4 py-3 font-mono text-[11px] text-muted">
                  FIG {String(idx + 1).padStart(2, '0')} // {t(shot.alt)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
