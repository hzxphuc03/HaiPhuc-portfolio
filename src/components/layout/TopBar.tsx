import { AnimatePresence, motion, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { profile } from '../../data/profile';
import { uiText } from '../../data/ui';
import { Magnetic } from '../soty/MotionPrimitives';
import { useScrollDirector } from '../soty/ScrollDirector';
import { GitHubIcon } from '../ui/SocialIcons';
import { navItems } from './navItems';

export function TopBar() {
  const { pathname } = useLocation();
  const { locale, toggleLocale, t } = useLanguage();
  const { isLight, toggleTheme } = useTheme();
  const { scrollProgress, scrollPercent, isReducedMotion, setCursor, resetCursor } =
    useScrollDirector();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;

  const scaleX = useSpring(scrollProgress, {
    stiffness: 520,
    damping: 46,
    restDelta: 0.001,
  });

  const isRouteActive = (to: string, end: boolean) => {
    if (end) return pathname === to;
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link
          to="/"
          className="wordmark"
          onMouseEnter={() => setCursor('HOME', 'label')}
          onMouseLeave={resetCursor}
        >
          <span className="wordmark-dot" aria-hidden="true" />
          <span>always.haiphuc</span>
        </Link>

        {/* Desktop Route Navigation */}
        <nav aria-label="Main navigation" className="topbar-nav hidden md:flex">
          {navItems.map((item) => {
            const active = isRouteActive(item.to, item.end);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={active ? 'nav-active' : undefined}
              >
                <span>{t(uiText.nav[item.key])}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <span className="scroll-readout hidden sm:inline-block" aria-hidden="true">
            {String(scrollPercent).padStart(2, '0')}%
          </span>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            className="topbar-control-btn"
            onMouseEnter={() => setCursor('LANG', 'label')}
            onMouseLeave={resetCursor}
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(uiText.theme.toggleLabel)}
            className="topbar-control-btn"
            onMouseEnter={() => setCursor('THEME', 'label')}
            onMouseLeave={resetCursor}
          >
            <span aria-hidden="true">{isLight ? '☀' : '☾'}</span>
          </button>

          <Magnetic strength={6}>
            <a
              className="topbar-control-btn"
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              onMouseEnter={() => setCursor('GITHUB ↗', 'label')}
              onMouseLeave={resetCursor}
            >
              <GitHubIcon size={15} />
            </a>
          </Magnetic>

          {/* Mobile Menu Button (< 768px) */}
          <button
            type="button"
            onClick={() => setMenuOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t(uiText.nav.menuClose) : t(uiText.nav.menuOpen)}
            className="topbar-control-btn md:hidden"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={isReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-outline bg-glass-strong backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-[1160px] flex-col divide-y divide-outline px-4 py-2">
              {navItems.map((item, idx) => {
                const active = isRouteActive(item.to, item.end);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMenuOpenPath(null)}
                    className={[
                      'flex items-center justify-between py-3.5 font-mono text-[12px] font-bold uppercase tracking-[1.2px] transition-colors',
                      active ? 'text-ink' : 'text-muted hover:text-ink',
                    ].join(' ')}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[10px] text-muted">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{t(uiText.nav[item.key])}</span>
                    </span>
                    {active && (
                      <span
                        className="h-2 w-2 bg-ink"
                        aria-hidden="true"
                      />
                    )}
                  </NavLink>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {!isReducedMotion && (
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
