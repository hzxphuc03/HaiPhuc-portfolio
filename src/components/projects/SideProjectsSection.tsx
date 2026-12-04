import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState, useSyncExternalStore, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { SideProject } from '../../types/portfolio';
import { ScrollScaleHeading } from '../soty/MotionPrimitives';
import { useScrollDirector } from '../soty/ScrollDirector';
import { extractDomain, SideProjectCard, SideProjectGlyph } from './SideProjectCard';

function subscribeFinePointer(callback: () => void) {
  const media = window.matchMedia('(pointer: fine)');
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function useFinePointer() {
  return useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia('(pointer: fine)').matches,
    () => false,
  );
}

interface SideProjectsSectionProps {
  items: SideProject[];
  id?: string;
  eyebrow?: string;
  showLinkToProjects?: boolean;
}

export function SideProjectsSection({
  items,
  id = 'side-projects',
  eyebrow = '03 // LIVE SHIPPED APPS',
  showLinkToProjects = false,
}: SideProjectsSectionProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const isFinePointer = useFinePointer();
  const { hoverBoost, setCursor, resetCursor } = useScrollDirector();

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const previewRawX = useMotionValue(0);
  const previewRawY = useMotionValue(0);
  const previewX = useSpring(previewRawX, { stiffness: 300, damping: 28, mass: 0.5 });
  const previewY = useSpring(previewRawY, { stiffness: 300, damping: 28, mass: 0.5 });

  if (items.length === 0) return null;

  const headingId = `${id}-heading`;
  const activeItem = hoveredIdx !== null ? items[hoveredIdx] : null;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || reducedMotion) return;
    const offsetX = e.clientX > window.innerWidth * 0.65 ? -296 : 28;
    const clampedY = Math.max(76, Math.min(window.innerHeight - 256, e.clientY - 90));
    previewRawX.set(e.clientX + offsetX);
    previewRawY.set(clampedY);
  };

  return (
    <section id={id} aria-labelledby={headingId}>
      <ScrollScaleHeading className="chapter-heading">
        <span className="chapter-code">{eyebrow}</span>
        <div className="chapter-title-row">
          <h2 id={headingId} className="chapter-title">
            {t(uiText.sideProjects.title)}
          </h2>
          <div className="flex items-center gap-4">
            <span className="chapter-count">
              {uiText.sideProjects.count(items.length, locale)}
            </span>
            {showLinkToProjects && (
              <Link
                to="/projects#side-projects"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[1px] text-muted-bright transition-colors hover:text-ink"
                onMouseEnter={() => setCursor('ALL APPS ↗', 'label')}
                onMouseLeave={resetCursor}
              >
                <span>{t(uiText.actions.viewAll)}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </ScrollScaleHeading>

      <p className="section-intro">{t(uiText.sideProjects.subtitle)}</p>

      <div
        className="editorial-index"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setHoveredIdx(null);
          hoverBoost.set(0);
          resetCursor();
        }}
      >
        {items.map((project, idx) => (
          <SideProjectCard
            key={project.id}
            project={project}
            index={idx}
            isActive={hoveredIdx === idx}
            onEnter={(e) => {
              if (e && isFinePointer && !reducedMotion) {
                const offsetX = e.clientX > window.innerWidth * 0.65 ? -296 : 28;
                const clampedY = Math.max(
                  76,
                  Math.min(window.innerHeight - 256, e.clientY - 90),
                );
                previewRawX.set(e.clientX + offsetX);
                previewRawY.set(clampedY);
              }
              setHoveredIdx(idx);
              hoverBoost.set(1);
              setCursor('OPEN ↗', 'label');
            }}
            onLeave={() => {
              setHoveredIdx((prev) => (prev === idx ? null : prev));
              hoverBoost.set(0);
              resetCursor();
            }}
          />
        ))}
      </div>

      {/* Desktop Floating 3D Monochrome Preview Plate (Layer 45) */}
      {isFinePointer && !reducedMotion && (
        <AnimatePresence>
          {activeItem && hoveredIdx !== null && (
            <motion.div
              key={activeItem.id}
              className="floating-preview-card"
              aria-hidden="true"
              style={{ x: previewX, y: previewY }}
              initial={{ opacity: 0, scale: 0.92, rotate: -1.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="floating-preview-art">
                <div className="floating-preview-grid" />
                <span className="floating-preview-index">
                  {String(hoveredIdx + 1).padStart(2, '0')} // {t(activeItem.category)}
                </span>
                <span className="floating-preview-big-num">
                  {String(hoveredIdx + 1).padStart(2, '0')}
                </span>
                <span className="floating-preview-badge">
                  <SideProjectGlyph icon={activeItem.icon} size={16} />
                </span>
              </div>
              <div className="floating-preview-body">
                <div className="floating-preview-title">{t(activeItem.title)}</div>
                <div className="floating-preview-domain">
                  {extractDomain(activeItem.href)}
                </div>
                <p className="floating-preview-desc">{t(activeItem.description)}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
}
