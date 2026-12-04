import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useScrollDirector } from './ScrollDirector';

export function PreloaderCurtain() {
  const { isReducedMotion } = useScrollDirector();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (isReducedMotion) return;

    const duration = 760;
    const start = performance.now();
    let rafId = 0;
    let dismissTimer: ReturnType<typeof setTimeout> | null = null;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        dismissTimer = setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      if (dismissTimer) clearTimeout(dismissTimer);
    };
  }, [isReducedMotion]);

  if (isReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="preloader-inner">
            <div className="preloader-meta">
              <span>PHAM.HAIPHUC</span>
              <span>PORTFOLIO // 2026</span>
            </div>
            <div className="preloader-count">
              {String(count).padStart(2, '0')}
              <span className="preloader-pct">%</span>
            </div>
            <div className="preloader-bar">
              <div
                className="preloader-bar-fill"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
