import { NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import { navItems } from './navItems';

export function BottomNav() {
  const { t } = useLanguage();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 flex h-[60px] items-center justify-around border-t border-surface-elevated bg-bg-base/95 px-1 backdrop-blur-md lg:hidden"
    >
      {navItems.map(({ to, key, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            [
              'flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-1.5 text-[10.5px] leading-tight transition-colors',
              isActive
                ? 'font-bold text-text-primary'
                : 'font-normal text-text-muted hover:text-text-primary',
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
              <span className="truncate max-w-full px-0.5">{t(uiText.nav[key])}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
