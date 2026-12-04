import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import { CustomCursor } from '../soty/CustomCursor';
import { PreloaderCurtain } from '../soty/PreloaderCurtain';
import { WebGLStage } from '../soty/WebGLStage';
import { Footer } from './Footer';
import { TopBar } from './TopBar';

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  const isHome = pathname === '/';

  return (
    <div className="relative min-h-svh bg-canvas text-ink">
      <a href="#main-content" className="skip-link">
        {t(uiText.nav.skipToContent)}
      </a>

      {/* Layer 1: Fixed Three.js 3D HP Chrome Stage */}
      <WebGLStage mode={isHome ? 'home' : 'subpage'} />

      {/* Layer 50: Fixed Monochrome Glass Topbar */}
      <TopBar />

      {/* Layer 10: Main Document Content (100% Native Scroll) */}
      <main id="main-content" className="soty-main">
        {children}
      </main>

      <Footer />

      {/* Layer 90 & 100: Contextual Cursor & Cinematic Preloader */}
      <CustomCursor />
      <PreloaderCurtain />
    </div>
  );
}
