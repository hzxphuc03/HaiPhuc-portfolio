import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { ProjectTrack } from '../../types/portfolio';

interface TracklistTableProps {
  tracks: ProjectTrack[];
}

export function TracklistTable({ tracks }: TracklistTableProps) {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(tracks[0]?.id ?? null);

  const toggleTrack = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="overflow-hidden rounded-[8px] bg-bg-base/45">
      {/* Header Row */}
      <div className="grid grid-cols-[36px_1fr_auto] items-center gap-3 border-b border-surface-elevated px-4 py-2.5 text-[12px] font-bold uppercase tracking-[1px] text-text-muted md:grid-cols-[44px_1fr_150px_140px]">
        <span className="text-center">#</span>
        <span>{t(uiText.projects.colTitle)}</span>
        <span className="hidden md:block">{t(uiText.projects.colCategory)}</span>
        <span className="text-right">{t(uiText.projects.colImpact)}</span>
      </div>

      {/* Track Rows */}
      <div role="list" className="divide-y divide-surface-elevated/60">
        {tracks.map((track) => {
          const isOpen = expandedId === track.id;

          return (
            <div key={track.id} role="listitem">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleTrack(track.id)}
                className={[
                  'group grid w-full grid-cols-[36px_1fr_auto] items-center gap-3 px-4 py-3 text-left transition-colors cursor-pointer md:grid-cols-[44px_1fr_150px_140px]',
                  isOpen
                    ? 'bg-surface-hover/90 text-text-primary'
                    : 'hover:bg-surface-interactive/80 text-text-primary',
                ].join(' ')}
              >
                {/* Track number / play indicator */}
                <span className="flex items-center justify-center text-[14px] font-semibold">
                  {isOpen ? (
                    <Play size={14} fill="currentColor" className="text-accent" />
                  ) : (
                    <>
                      <span className="text-text-muted group-hover:hidden">
                        {track.number}
                      </span>
                      <Play
                        size={14}
                        fill="currentColor"
                        className="hidden text-text-primary group-hover:block"
                      />
                    </>
                  )}
                </span>

                {/* Title + mobile domain */}
                <div className="min-w-0">
                  <p
                    className={[
                      'truncate text-[14px] sm:text-[15px] leading-snug',
                      isOpen ? 'font-bold text-accent' : 'font-semibold text-text-primary',
                    ].join(' ')}
                  >
                    {t(track.title)}
                  </p>
                  <p className="mt-0.5 text-[12px] text-text-muted md:hidden">
                    {t(track.category)}
                  </p>
                </div>

                {/* Category pill (desktop) */}
                <div className="hidden md:block">
                  <span className="inline-block rounded-full bg-surface-interactive px-2.5 py-1 text-[12px] text-text-secondary">
                    {t(track.category)}
                  </span>
                </div>

                {/* Impact + expand icon */}
                <div className="flex items-center justify-end gap-2">
                  <span className="text-[12px] font-bold text-text-secondary sm:text-[13px]">
                    {t(track.impact)}
                  </span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={[
                      'shrink-0 text-text-muted transition-transform duration-200',
                      isOpen ? 'rotate-180 text-accent' : '',
                    ].join(' ')}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="overflow-hidden bg-surface-elevated/45"
                  >
                    <div className="grid gap-3 px-4 py-3.5 pl-12 text-[14px] leading-relaxed md:grid-cols-2 md:pl-16">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-warning">
                          {t(uiText.projects.challengeLabel)}
                        </p>
                        <p className="mt-1 text-text-secondary">
                          {t(track.challenge)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[1.2px] text-accent">
                          {t(uiText.projects.solutionLabel)}
                        </p>
                        <p className="mt-1 text-text-primary">
                          {t(track.solution)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
