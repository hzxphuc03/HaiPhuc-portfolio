import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useScrollDirector } from './ScrollDirector';

export function CustomCursor() {
  const { cursorLabel, cursorVariant, isReducedMotion } = useScrollDirector();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (isReducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isReducedMotion, rawX, rawY]);

  if (!enabled || isReducedMotion) return null;

  const isLabel = cursorVariant === 'label' && cursorLabel.length > 0;

  return (
    <motion.div
      className={`custom-cursor${isLabel ? ' custom-cursor-pill' : ''}${pressed ? ' custom-cursor-pressed' : ''}`}
      aria-hidden="true"
      style={{ x, y, opacity: visible ? 1 : 0 }}
    >
      <AnimatePresence mode="wait">
        {isLabel ? (
          <motion.span
            key={cursorLabel}
            className="custom-cursor-text"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
          >
            {cursorLabel}
          </motion.span>
        ) : (
          <motion.span
            key="dot"
            className="custom-cursor-dot"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.14 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
