import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { profile } from '../../data/profile';
import { uiText } from '../../data/ui';
import { useScrollDirector } from '../soty/ScrollDirector';

export function Footer() {
  const { t } = useLanguage();
  const { isLight, toggleTheme } = useTheme();
  const { setCursor, resetCursor } = useScrollDirector();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <span className="font-bold text-ink">✦</span>
          <span className="text-muted-bright">{profile.name}</span>
          <span className="h-[3px] w-[3px] bg-muted" aria-hidden="true" />
          <span>{t(profile.location)}</span>
          <span className="h-[3px] w-[3px] bg-muted" aria-hidden="true" />
          <span>© 2026</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-[0.8px] text-muted transition-colors hover:text-ink"
            onMouseEnter={() => setCursor('GITHUB ↗', 'label')}
            onMouseLeave={resetCursor}
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-[0.8px] text-muted transition-colors hover:text-ink"
            onMouseEnter={() => setCursor('LINKEDIN ↗', 'label')}
            onMouseLeave={resetCursor}
          >
            LinkedIn
          </a>
          <Link
            to="/contact"
            className="uppercase tracking-[0.8px] text-muted transition-colors hover:text-ink"
            onMouseEnter={() => setCursor('SAY HI ↗', 'label')}
            onMouseLeave={resetCursor}
          >
            {t(uiText.nav.contact)}
          </Link>

          <motion.button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={t(uiText.theme.toggleLabel)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => setCursor('THEME', 'label')}
            onMouseLeave={resetCursor}
          >
            <motion.span
              key={isLight ? 'sun' : 'moon'}
              aria-hidden="true"
              initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
            >
              {isLight ? '☀' : '☾'}
            </motion.span>
            <span>{isLight ? t(uiText.theme.light) : t(uiText.theme.dark)}</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
