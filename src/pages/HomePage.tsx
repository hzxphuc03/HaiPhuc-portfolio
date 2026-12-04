import { ArrowRight, Download, MapPin, Play } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { SideProjectsSection } from '../components/projects/SideProjectsSection';
import { PageMeta } from '../components/seo/PageMeta';
import { GenreCard } from '../components/skills/GenreCard';
import { PillButton } from '../components/ui/PillButton';
import { useLanguage } from '../context/LanguageContext';
import { experiences } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { sideProjects } from '../data/sideProjects';
import { skillGenres, skills } from '../data/skills';
import { uiText } from '../data/ui';

export function HomePage() {
  const navigate = useNavigate();
  const { locale, t } = useLanguage();

  const featuredProjects = projects.filter((p) => p.featured);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects;
  const latestRole = experiences[0];

  return (
    <div className="space-y-8">
      <PageMeta
        title={t(uiText.nav.home)}
        description={t(profile.bio)}
      />

      {/* Compact Atmospheric Hero Banner */}
      <section
        style={{
          background:
            'linear-gradient(180deg, rgba(30, 215, 96, 0.14) 0%, rgba(24, 24, 24, 0.9) 100%)',
        }}
        className="rounded-[8px] p-5 sm:p-7"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-[680px]">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-bg-base/75 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[1px] text-text-secondary">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span>{t(uiText.home.availableBadge)}</span>
              <span className="text-border-subtle">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={11} aria-hidden="true" />
                {t(profile.location)}
              </span>
            </div>

            <p className="text-[14px] font-semibold text-text-secondary">
              {t(uiText.home.greeting)}
            </p>
            <h1 className="mt-1 text-[28px] font-bold leading-[1.15] tracking-tight text-text-bright sm:text-[38px]">
              {profile.name}
            </h1>
            <p className="mt-2 text-[16px] font-semibold text-accent">
              {t(profile.role)}{' '}
              <span className="font-normal text-text-secondary">
                @ {profile.company} ({t(profile.yearsOfExperience)})
              </span>
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-text-secondary sm:text-[15px]">
              {t(profile.bio)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PillButton
                as="link"
                to="/projects"
                variant="accent"
                size="md"
                icon={<Play size={14} fill="currentColor" />}
              >
                {t(uiText.actions.viewProjects)}
              </PillButton>
              <PillButton
                as="a"
                href={profile.cvUrl[locale]}
                download
                variant="outlined"
                size="md"
                icon={<Download size={14} />}
              >
                {t(uiText.actions.downloadCv)}
              </PillButton>
            </div>
          </div>

          {/* Avatar / Monogram Vinyl Disc */}
          <div className="hidden md:flex shrink-0 items-center justify-center">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name}
                className="h-36 w-36 rounded-full object-cover shadow-heavy ring-2 ring-accent/40"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-36 w-36 items-center justify-center rounded-full bg-bg-base shadow-heavy ring-1 ring-surface-elevated"
              >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-surface-interactive ring-1 ring-accent/40">
                  <span className="text-[32px] font-bold tracking-tight text-accent">
                    {profile.monogram}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section aria-labelledby="home-projects-heading">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2
              id="home-projects-heading"
              className="text-[22px] sm:text-[24px] font-bold leading-tight text-text-primary"
            >
              {t(uiText.home.quickPicksTitle)}
            </h2>
            <p className="mt-1 text-[14px] text-text-muted">
              {t(uiText.home.quickPicksSubtitle)}
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold uppercase tracking-[1px] text-text-muted hover:text-text-primary transition-colors"
          >
            <span>{t(uiText.actions.viewAll)}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <ProjectGrid items={displayProjects} />
      </section>

      {/* Side Projects */}
      <SideProjectsSection items={sideProjects} showLinkToProjects />

      {/* Top Genres (Skills preview) */}
      <section aria-labelledby="home-genres-heading">
        <div className="mb-4 flex items-end justify-between gap-3">
          <h2
            id="home-genres-heading"
            className="text-[22px] sm:text-[24px] font-bold leading-tight text-text-primary"
          >
            {t(uiText.home.topGenresTitle)}
          </h2>
          <Link
            to="/skills"
            className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold uppercase tracking-[1px] text-text-muted hover:text-text-primary transition-colors"
          >
            <span>{t(uiText.actions.viewAll)}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {skillGenres.map((genre) => {
            const count = skills.filter((s) => s.genre === genre.id).length;
            return (
              <GenreCard
                key={genre.id}
                genre={genre}
                count={count}
                onClick={() => navigate(`/skills?genre=${genre.id}`)}
              />
            );
          })}
        </div>
      </section>

      {/* Current Role Snapshot */}
      {latestRole && (
        <section aria-labelledby="home-experience-heading">
          <div className="mb-4 flex items-end justify-between gap-3">
            <h2
              id="home-experience-heading"
              className="text-[22px] sm:text-[24px] font-bold leading-tight text-text-primary"
            >
              {t(uiText.home.latestRoleTitle)}
            </h2>
            <Link
              to="/experience"
              className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold uppercase tracking-[1px] text-text-muted hover:text-text-primary transition-colors"
            >
              <span>{t(uiText.home.seeTimeline)}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <Link
            to="/experience"
            className="block rounded-[8px] bg-surface-interactive/75 p-5 transition-colors hover:bg-surface-elevated"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-[12px] font-bold uppercase tracking-[1px] text-accent">
                  {t(latestRole.period)}
                </span>
              </div>
              <span className="text-[12px] text-text-muted">
                {t(latestRole.location)}
              </span>
            </div>
            <h3 className="mt-2 text-[18px] font-bold text-text-primary">
              {t(latestRole.role)} — {latestRole.company}
            </h3>
            {latestRole.department && (
              <p className="mt-0.5 text-[14px] text-text-muted">
                {t(latestRole.department)}
              </p>
            )}
            <p className="mt-2.5 text-[14px] leading-relaxed text-text-secondary">
              {t(latestRole.summary)}
            </p>
          </Link>
        </section>
      )}
    </div>
  );
}
