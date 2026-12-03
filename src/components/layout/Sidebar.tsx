import { NavLink, Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { usePlayer } from '../../context/PlayerContext';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { uiText } from '../../data/ui';
import { CoverArt } from '../ui/CoverArt';
import { navItems } from './navItems';

export function Sidebar() {
  const { locale, t } = useLanguage();
  const { activeProject, selectProject } = usePlayer();

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden lg:flex lg:w-[248px] xl:w-[264px] shrink-0 flex-col gap-2 bg-bg-base p-2 pr-0 select-none"
    >
      {/* Brand & Main Nav Panel */}
      <div className="rounded-[8px] bg-surface px-3 py-4">
        <Link
          to="/"
          onClick={() => selectProject(null)}
          className="mb-5 flex items-center gap-3 px-2 group"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-interactive ring-1 ring-border-subtle/50 group-hover:ring-accent transition-colors"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <rect x="3" y="10" width="3.5" height="10" rx="1.75" fill="#1ed760" />
              <rect x="10.25" y="4" width="3.5" height="16" rx="1.75" fill="#1ed760" />
              <rect x="17.5" y="7" width="3.5" height="13" rx="1.75" fill="#ffffff" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold leading-tight text-text-primary">
              {profile.name}
            </p>
            <p className="truncate text-[12px] text-text-muted">
              DevOps • Fullstack
            </p>
          </div>
        </Link>

        <nav className="flex flex-col gap-1">
          {navItems.map(({ to, key, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3.5 rounded-[6px] px-3 py-2.5 text-[14px] transition-colors',
                  isActive
                    ? 'bg-surface-interactive font-bold text-text-primary'
                    : 'font-normal text-text-muted hover:bg-surface-interactive/50 hover:text-text-primary',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={20}
                    aria-hidden="true"
                    className={isActive ? 'text-accent' : 'text-current'}
                  />
                  <span>{t(uiText.nav[key])}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Dynamic Project Library Panel */}
      <div className="flex min-h-0 flex-1 flex-col rounded-[8px] bg-surface px-3 py-3.5">
        <div className="mb-2.5 flex items-center justify-between px-2">
          <span className="text-[12px] font-bold uppercase tracking-[1.4px] text-text-muted">
            {t(uiText.nav.libraryTitle)}
          </span>
          <span className="rounded-full bg-surface-interactive px-2 py-0.5 text-[10.5px] font-semibold text-text-secondary">
            {projects.length}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          {projects.length === 0 ? (
            <p className="px-2 py-3 text-[12px] text-text-muted">
              {uiText.projects.releaseCount(0, locale)}
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {projects.map((project) => {
                const isSelected = activeProject?.slug === project.slug;
                return (
                  <li key={project.slug}>
                    <NavLink
                      to={`/projects/${project.slug}`}
                      onClick={() => selectProject(project)}
                      className={({ isActive }) =>
                        [
                          'flex items-center gap-2.5 rounded-[6px] p-2 transition-colors',
                          isActive || isSelected
                            ? 'bg-surface-interactive text-text-primary'
                            : 'text-text-secondary hover:bg-surface-interactive/60 hover:text-text-primary',
                        ].join(' ')
                      }
                    >
                      <div className="h-10 w-10 shrink-0">
                        <CoverArt
                          src={project.coverImage}
                          alt={t(project.title)}
                          accentColor={project.accentColor}
                          titleHint={t(project.title)}
                          className="rounded-[4px]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className={[
                            'truncate text-[14px] leading-snug',
                            isSelected ? 'font-bold text-accent' : 'font-semibold text-text-primary',
                          ].join(' ')}
                        >
                          {t(project.title)}
                        </p>
                        <p className="truncate text-[12px] text-text-muted">
                          {project.period} • {project.tracks.length} tracks
                        </p>
                      </div>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </aside>
  );
}
