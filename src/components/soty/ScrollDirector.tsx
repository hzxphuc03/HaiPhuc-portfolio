import { useMotionValue, type MotionValue } from 'framer-motion';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';

export type CursorVariant = 'default' | 'label' | 'magnetic';

interface ScrollDirectorContextValue {
  scrollProgress: MotionValue<number>;
  scrollVelocity: MotionValue<number>;
  hoverBoost: MotionValue<number>;
  scrollPercent: number;
  isReducedMotion: boolean;
  cursorLabel: string;
  cursorVariant: CursorVariant;
  setCursor: (label: string, variant?: CursorVariant) => void;
  resetCursor: () => void;
}

const ScrollDirectorContext = createContext<ScrollDirectorContextValue | null>(null);

export function useScrollDirector() {
  const ctx = useContext(ScrollDirectorContext);
  if (!ctx) {
    throw new Error('useScrollDirector must be used within a ScrollDirectorProvider');
  }
  return ctx;
}

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ScrollDirectorProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const [scrollPercent, setScrollPercent] = useState(0);
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default');

  const scrollProgress = useMotionValue(0);
  const scrollVelocity = useMotionValue(0);
  const hoverBoost = useMotionValue(0);

  const lastPercentRef = useRef(0);
  const lastScrollRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetCursor = useCallback(() => {
    setCursorLabel('');
    setCursorVariant('default');
  }, []);

  const setCursor = useCallback((label: string, variant: CursorVariant = 'label') => {
    setCursorLabel(label);
    setCursorVariant(variant);
  }, []);

  useEffect(() => {
    lastScrollRef.current = window.scrollY;
    lastTimeRef.current = performance.now();

    const syncScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastTimeRef.current, 8);
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));

      scrollProgress.set(progress);

      const delta = y - lastScrollRef.current;
      const vel = Math.max(-50, Math.min(50, (delta / dt) * 16.67));
      scrollVelocity.set(vel);

      if (velocityTimerRef.current) clearTimeout(velocityTimerRef.current);
      velocityTimerRef.current = setTimeout(() => {
        scrollVelocity.set(0);
      }, 90);

      lastScrollRef.current = y;
      lastTimeRef.current = now;

      const pct = Math.round(progress * 100);
      if (pct !== lastPercentRef.current) {
        lastPercentRef.current = pct;
        setScrollPercent(pct);
      }
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
      if (velocityTimerRef.current) clearTimeout(velocityTimerRef.current);
    };
  }, [scrollProgress, scrollVelocity]);

  // Reset contextual cursor & scroll readout whenever route changes
  useEffect(() => {
    hoverBoost.set(0);
    const raf = requestAnimationFrame(() => {
      resetCursor();
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));
      scrollProgress.set(progress);
      scrollVelocity.set(0);
      const pct = Math.round(progress * 100);
      lastPercentRef.current = pct;
      setScrollPercent(pct);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, resetCursor, hoverBoost, scrollProgress, scrollVelocity]);

  const value = useMemo<ScrollDirectorContextValue>(
    () => ({
      scrollProgress,
      scrollVelocity,
      hoverBoost,
      scrollPercent,
      isReducedMotion,
      cursorLabel,
      cursorVariant,
      setCursor,
      resetCursor,
    }),
    [
      scrollProgress,
      scrollVelocity,
      hoverBoost,
      scrollPercent,
      isReducedMotion,
      cursorLabel,
      cursorVariant,
      setCursor,
      resetCursor,
    ],
  );

  return (
    <ScrollDirectorContext.Provider value={value}>
      {children}
    </ScrollDirectorContext.Provider>
  );
}
