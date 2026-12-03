import { Download, Mail, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { usePlayer } from '../../context/PlayerContext';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { uiText } from '../../data/ui';
import { CoverArt } from '../ui/CoverArt';
import { EqualizerDots } from '../ui/EqualizerDots';
import { PillButton } from '../ui/PillButton';
import { PlayButton } from '../ui/PlayButton';

export function NowPlayingBar() {
  const navigate = useNavigate();
  const { locale, t } = useLanguage();
  const { activeProject, activeIndex, selectProject, nextProject, prevProject } = usePlayer();

  const handleOpenOrPlay = () => {
    if (activeProject) {
      navigate(`/projects/${activeProject.slug}`);
      return;
    }
    const first = projects[0];
    if (first) {
      selectProject(first);
      navigate(`/projects/${first.slug}`);
    } else {
      navigate('/projects');
    }
  };

  const handlePrev = () => {
    const target = prevProject();
    if (target) navigate(`/projects/${target.slug}`);
  };

  const handleNext = () => {
    const target = nextProject();
    if (target) navigate(`/projects/${target.slug}`);
  };

  const progressPercent =
    activeProject && projects.length > 0
      ? ((activeIndex + 1) / projects.length) * 100
      : 68;

  const displayTitle = activeProject
    ? t(activeProject.title)
    : t(profile.nowPlaying.title);
  const displaySubtitle = activeProject
    ? `${activeProject.period} • ${t(activeProject.role)}`
    : t(profile.nowPlaying.subtitle);

  return (
    <footer
      aria-label="Now playing status and quick actions"
      className="fixed bottom-[60px] left-0 right-0 z-30 px-2 pb-1.5 lg:bottom-0 lg:px-0 lg:pb-0"
    >
      <div className="flex h-[58px] items-center justify-between gap-3 rounded-[8px] bg-surface-interactive px-3 shadow-heavy lg:h-[74px] lg:rounded-none lg:border-t lg:border-surface-elevated lg:bg-bg-base lg:px-5 lg:shadow-none">
        {/* Left: Current Status or Active Project */}
        <div className="flex min-w-0 flex-1 items-center gap-3 lg:max-w-[36%]">
          {activeProject ? (
            <Link
              to={`/projects/${activeProject.slug}`}
              className="h-10 w-10 shrink-0 lg:h-12 lg:w-12"
            >
              <CoverArt
                src={activeProject.coverImage}
                alt={displayTitle}
                accentColor={activeProject.accentColor}
                titleHint={displayTitle}
                className="rounded-[4px]"
              />
            </Link>
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-surface-elevated lg:h-12 lg:w-12">
              <EqualizerDots />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              {!activeProject && (
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              )}
              <p className="truncate text-[13px] font-bold leading-tight text-text-primary lg:text-[14px]">
                {displayTitle}
              </p>
              {activeProject && (
                <button
                  type="button"
                  onClick={() => selectProject(null)}
                  title={t(uiText.nowPlaying.resetToStatus)}
                  aria-label={t(uiText.nowPlaying.resetToStatus)}
                  className="hidden sm:inline-flex h-5 w-5 items-center justify-center rounded-full text-text-muted hover:bg-surface-hover hover:text-text-primary cursor-pointer"
                >
                  <RotateCcw size={12} />
                </button>
              )}
            </div>
            <p className="truncate text-[12px] text-text-muted">
              {displaySubtitle}
            </p>
          </div>
        </div>

        {/* Center: Playback Controls & Subtle Progress (Desktop) */}
        <div className="hidden lg:flex flex-col items-center gap-1.5 w-[34%] max-w-[420px]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={projects.length === 0}
              aria-label={t(uiText.nowPlaying.prevProject)}
              className="text-text-muted hover:text-text-primary disabled:opacity-40 transition-colors cursor-pointer"
            >
              <SkipBack size={18} />
            </button>

            <PlayButton
              size="sm"
              tone="accent"
              label={t(uiText.nowPlaying.openCurrent)}
              onClick={handleOpenOrPlay}
            />

            <button
              type="button"
              onClick={handleNext}
              disabled={projects.length === 0}
              aria-label={t(uiText.nowPlaying.nextProject)}
              className="text-text-muted hover:text-text-primary disabled:opacity-40 transition-colors cursor-pointer"
            >
              <SkipForward size={18} />
            </button>
          </div>

          <div className="flex w-full items-center gap-2.5 text-[10.5px] text-text-muted">
            <span className="shrink-0 font-semibold text-accent">
              {activeProject ? `#${activeIndex + 1}/${projects.length}` : t(profile.nowPlaying.statusLabel)}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-elevated">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-accent transition-all duration-300"
              />
            </div>
            <span className="hidden xl:inline truncate max-w-[140px]">
              {activeProject ? activeProject.period : profile.location.vi.split(',')[0]}
            </span>
          </div>
        </div>

        {/* Right: Quick CV + Contact CTAs */}
        <div className="flex shrink-0 items-center justify-end gap-2 lg:flex-1 lg:max-w-[30%]">
          <PillButton
            as="a"
            href={profile.cvUrl[locale]}
            download
            variant="dark"
            size="sm"
            icon={<Download size={14} />}
            className="px-3 py-2 text-[11px] lg:text-[12px]"
          >
            CV
          </PillButton>

          <PillButton
            as="link"
            to="/contact"
            variant="accent"
            size="sm"
            icon={<Mail size={14} />}
            className="px-3.5 py-2 text-[11px] lg:text-[12px]"
          >
            <span className="hidden xs:inline">{t(uiText.actions.contactMe)}</span>
            <span className="xs:hidden">Hi</span>
          </PillButton>
        </div>
      </div>
    </footer>
  );
}
