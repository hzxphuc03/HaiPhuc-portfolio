import { ChevronLeft, ChevronRight, Download, Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { uiText } from '../../data/ui';
import { PillButton } from '../ui/PillButton';

export function TopBar() {
  const navigate = useNavigate();
  const { locale, setLocale, t } = useLanguage();

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 bg-surface/90 px-4 backdrop-blur-md lg:px-6">
      {/* Left: History buttons (Desktop) / Compact Brand (Mobile) */}
      <div className="flex items-center gap-2">
        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label={t(uiText.nav.goBack)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg-base/80 text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label={t(uiText.nav.goForward)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg-base/80 text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-colors cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <Link to="/" className="flex items-center gap-2.5 lg:hidden">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-interactive"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <rect x="3" y="10" width="3.5" height="10" rx="1.75" fill="#1ed760" />
              <rect x="10.25" y="4" width="3.5" height="16" rx="1.75" fill="#1ed760" />
              <rect x="17.5" y="7" width="3.5" height="13" rx="1.75" fill="#ffffff" />
            </svg>
          </span>
          <span className="text-[14px] font-bold text-text-primary">
            {profile.shortName}
          </span>
        </Link>
      </div>

      {/* Right: Language Switcher + Quick CV Download */}
      <div className="flex items-center gap-2.5">
        <div
          role="group"
          aria-label="Language switcher"
          className="inline-flex items-center rounded-full bg-surface-interactive p-1"
        >
          <Globe size={14} aria-hidden="true" className="ml-2 mr-1 text-text-muted hidden xs:inline" />
          <button
            type="button"
            onClick={() => setLocale('vi')}
            aria-pressed={locale === 'vi'}
            className={[
              'rounded-full px-2.5 py-1 text-[12px] font-bold transition-colors cursor-pointer',
              locale === 'vi'
                ? 'bg-text-primary text-bg-base'
                : 'text-text-muted hover:text-text-primary',
            ].join(' ')}
          >
            VI
          </button>
          <button
            type="button"
            onClick={() => setLocale('en')}
            aria-pressed={locale === 'en'}
            className={[
              'rounded-full px-2.5 py-1 text-[12px] font-bold transition-colors cursor-pointer',
              locale === 'en'
                ? 'bg-text-primary text-bg-base'
                : 'text-text-muted hover:text-text-primary',
            ].join(' ')}
          >
            EN
          </button>
        </div>

        <PillButton
          as="a"
          href={profile.cvUrl[locale]}
          download
          variant="outlined"
          size="sm"
          icon={<Download size={14} />}
          className="hidden sm:inline-flex"
        >
          {t(uiText.actions.downloadCv)}
        </PillButton>
      </div>
    </header>
  );
}
