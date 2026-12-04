import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useScrollDirector } from './ScrollDirector';

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollScaleHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const { scrollVelocity } = useScrollDirector();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 62%'],
  });

  const smoothVel = useSpring(scrollVelocity, { stiffness: 280, damping: 28 });
  const velSkew = useTransform(smoothVel, [-40, 0, 40], [8, 0, -8]);
  const enterSkew = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const combinedSkew = useTransform(
    [enterSkew, velSkew],
    ([e, v]: number[]) => e + v,
  );

  const y = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        y,
        scale,
        skewX: combinedSkew,
        opacity,
        transformOrigin: 'left bottom',
      }}
    >
      {children}
    </motion.div>
  );
}

export function KineticEdgyTitle({
  topLine,
  bottomLine,
  scrollProgress,
  delay = 0.72,
}: {
  topLine: string;
  bottomLine: string;
  scrollProgress: MotionValue<number>;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const topX = useTransform(scrollProgress, [0, 1], [0, -100]);
  const topSkew = useTransform(scrollProgress, [0, 1], [0, -12]);
  const bottomX = useTransform(scrollProgress, [0, 1], [0, 100]);
  const bottomSkew = useTransform(scrollProgress, [0, 1], [0, 12]);

  if (reducedMotion) {
    return (
      <span className="edgy-title-stack">
        <span className="edgy-title-inner">
          <span>{topLine}</span>
          <span className="edgy-title-line-bottom">{bottomLine}</span>
        </span>
      </span>
    );
  }

  const renderLine = (
    text: string,
    lineId: string,
    charOffset: number,
    isBottom: boolean,
  ) => {
    const chars = Array.from(text);
    return (
      <motion.span
        className={`edgy-title-line glitch-layer${isBottom ? ' edgy-title-line-bottom' : ''}`}
        data-text={text}
        style={{
          x: isBottom ? bottomX : topX,
          skewX: isBottom ? bottomSkew : topSkew,
        }}
        onMouseLeave={() => setActiveKey(null)}
      >
        {chars.map((char, idx) => {
          const key = `${lineId}-${idx}`;
          const isDot = char === '.';
          const isHovered = activeKey === key;
          const isNeighbor =
            activeKey === `${lineId}-${idx - 1}` ||
            activeKey === `${lineId}-${idx + 1}`;

          return (
            <span
              key={key}
              className="edgy-char-slot"
              onMouseEnter={() => setActiveKey(key)}
            >
              <motion.span
                className={`edgy-char${isDot ? ' edgy-char-dot' : ''}${isHovered ? ' edgy-char-hot' : ''}`}
                initial={{
                  y: '115%',
                  rotateX: -80,
                  skewX: -22,
                  opacity: 0,
                }}
                animate={
                  isHovered
                    ? {
                        y: -12,
                        scaleY: 1.22,
                        scaleX: 0.94,
                        skewX: -12,
                        rotateX: 0,
                        opacity: 1,
                      }
                    : isNeighbor
                      ? {
                          y: -4,
                          scaleY: 1.07,
                          scaleX: 1,
                          skewX: -5,
                          rotateX: 0,
                          opacity: 1,
                        }
                      : {
                          y: 0,
                          scaleY: 1,
                          scaleX: 1,
                          skewX: 0,
                          rotateX: 0,
                          opacity: 1,
                        }
                }
                transition={
                  isHovered || isNeighbor
                    ? { type: 'spring', stiffness: 520, damping: 18 }
                    : {
                        duration: 0.62,
                        delay: delay + (charOffset + idx) * 0.032,
                        ease: APPLE_EASE,
                      }
                }
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    );
  };

  return (
    <span className="edgy-title-stack" aria-label={`${topLine} ${bottomLine}`}>
      <span aria-hidden="true" className="edgy-title-inner">
        {renderLine(topLine, 't', 0, false)}
        {renderLine(bottomLine, 'b', topLine.length, true)}
      </span>
    </span>
  );
}

const SCRAMBLE_GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';

export function TextScramble({
  text,
  active,
  className,
}: {
  text: string;
  active: boolean;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!active || reducedMotion) {
      const frame = requestAnimationFrame(() => setDisplay(text));
      return () => cancelAnimationFrame(frame);
    }

    const duration = 260;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || i < revealedCount) {
          next += ch;
        } else {
          const idx = Math.floor((now / 24 + i * 7) % SCRAMBLE_GLYPHS.length);
          next += SCRAMBLE_GLYPHS[idx];
        }
      }
      setDisplay(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, reducedMotion, text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export function GlitchHeading({
  text,
  id,
  as = 'h2',
  className,
}: {
  text: string;
  id?: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const Tag = as;

  return (
    <Tag
      id={id}
      className={`glitch-heading${hovered ? ' glitch-heading-active' : ''} ${className ?? ''}`}
      data-text={text}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {text}
    </Tag>
  );
}

function TickerTrack({
  items,
  baseSpeed,
  reverse,
  variant,
}: {
  items: readonly string[];
  baseSpeed: number;
  reverse?: boolean;
  variant: 'solid' | 'outline';
}) {
  const reducedMotion = useReducedMotion();
  const { scrollVelocity } = useScrollDirector();
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 32,
    stiffness: 280,
  });

  const baseX = useMotionValue(reverse ? -25 : 0);
  const directionRef = useRef(reverse ? 1 : -1);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const clampedDelta = Math.min(delta, 40) / 1000;
    const velocity = smoothVelocity.get();

    if (Math.abs(velocity) > 0.4) {
      const scrollDir = velocity > 0 ? -1 : 1;
      directionRef.current = reverse ? -scrollDir : scrollDir;
    }

    const boost = Math.min(Math.abs(velocity) * 0.4, 28);
    const moveBy = directionRef.current * (baseSpeed + boost) * clampedDelta;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const skewX = useTransform(
    smoothVelocity,
    [-35, 0, 35],
    reverse ? [14, 0, -14] : [-14, 0, 14],
  );

  return (
    <div className={`edgy-ticker-row edgy-ticker-${variant}`}>
      <motion.div
        className="edgy-ticker-track"
        style={reducedMotion ? undefined : { x, skewX }}
      >
        {[0, 1].map((copyIdx) => (
          <div
            className="edgy-ticker-group"
            key={copyIdx}
            aria-hidden={copyIdx === 1}
          >
            {items.map((item, idx) => (
              <span className="edgy-ticker-item" key={`${copyIdx}-${idx}`}>
                <span>{item}</span>
                <span className="edgy-ticker-slash" aria-hidden="true">
                  {'///'}
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const DEFAULT_TOP_ITEMS = [
  'PHAM.HAIPHUC',
  'FULLSTACK ENGINEER',
  'DEVOPS & K8S HA',
  '3D WEBGL',
  'HANOI, VIETNAM',
] as const;

const DEFAULT_BOTTOM_ITEMS = [
  'REACT 19',
  'ANGULAR 17',
  'NEXT.JS',
  'FLUTTER',
  'DOCKER & GITLAB CI',
  'TYPESCRIPT',
] as const;

export function EdgySlashTicker({
  topItems = DEFAULT_TOP_ITEMS,
  bottomItems = DEFAULT_BOTTOM_ITEMS,
}: {
  topItems?: readonly string[];
  bottomItems?: readonly string[];
}) {
  return (
    <div className="edgy-ticker-wrap" aria-hidden="true">
      <div className="edgy-ticker-band">
        <TickerTrack items={topItems} baseSpeed={3.0} variant="solid" />
        <TickerTrack
          items={bottomItems}
          baseSpeed={2.5}
          reverse
          variant="outline"
        />
      </div>
    </div>
  );
}

export function Magnetic({
  children,
  className,
  strength = 10,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 18, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 280, damping: 18, mass: 0.45 });

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(relX * strength);
    rawY.set(relY * strength);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: 'inline-flex' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({
  children,
  className,
  onClick,
  onKeyDown,
  onMouseEnter,
  onMouseLeave,
  role,
  tabIndex,
  ariaLabel,
  maxTilt = 8,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  role?: string;
  tabIndex?: number;
  ariaLabel?: string;
  maxTilt?: number;
}) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * maxTilt);
    rawRotateX.set((0.5 - py) * maxTilt);

    ref.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    ref.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    onMouseLeave?.();
  };

  return (
    <div className="tilt-perspective">
      <motion.div
        ref={ref}
        role={role}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        onClick={onClick}
        onKeyDown={onKeyDown}
        className={`tilt-card ${className ?? ''}`}
        style={
          reducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        whileTap={reducedMotion ? undefined : { scale: 0.988 }}
        onPointerMove={handlePointerMove}
        onMouseEnter={onMouseEnter}
        onPointerLeave={handlePointerLeave}
      >
        <span className="tilt-glare" aria-hidden="true" />
        {children}
      </motion.div>
    </div>
  );
}

export function CurtainReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 26%'],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(14% 4% 0% 4% round 2px)', 'inset(0% 0% 0% 0% round 0px)'],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.45, 0.92, 1]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="curtain-reveal-outer">
      <motion.div
        className={className}
        style={{ clipPath, scale, opacity, willChange: 'clip-path, transform' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
