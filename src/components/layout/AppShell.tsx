import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import { BottomNav } from './BottomNav';
import { NowPlayingBar } from './NowPlayingBar';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-bg-base text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[14px] focus:font-bold focus:text-black"
      >
        {t(uiText.nav.skipToContent)}
      </a>

      <div className="flex min-h-0 flex-1 overflow-hidden pb-[126px] lg:pb-[74px]">
        <Sidebar />

        <div
          ref={mainRef}
          className="relative flex-1 overflow-y-auto bg-bg-base lg:p-2"
        >
          <div className="min-h-full bg-surface lg:rounded-[8px] overflow-x-clip">
            <TopBar />
            <main id="main-content" className="px-4 pb-10 pt-2 lg:px-6 lg:pb-12">
              {children}
            </main>
          </div>
        </div>
      </div>

      <NowPlayingBar />
      <BottomNav />
    </div>
  );
}
