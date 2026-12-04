import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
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
    <div className="border-y border-outline-strong bg-glass-strong/80 backdrop-blur-md">
      {/* Header Row */}
      <div className="grid grid-cols-[36px_1fr_auto] items-center gap-3 border-b border-outline-strong px-4 py-3 font-mono text-[10.5px] font-bold uppercase tracking-[1.4px] text-muted md:grid-cols-[48px_1fr_160px_160px]">
        <span>#</span>
        <span>{t(uiText.projects.colTitle)}</span>
        <span className="hidden md:block">{t(uiText.projects.colCategory)}</span>
        <span className="text-right">{t(uiText.projects.colImpact)}</span>
      </div>

      {/* Specification Rows */}
      <div role="list" className="divide-y divide-outline">
        {tracks.map((track) => {
          const isOpen = expandedId === track.id;
          const numStr = String(track.number).padStart(2, '0');

          return (
            <div key={track.id} role="listitem">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleTrack(track.id)}
                className={[
                  'group grid w-full grid-cols-[36px_1fr_auto] items-center gap-3 px-4 py-4 text-left transition-colors duration-200 cursor-pointer md:grid-cols-[48px_1fr_160px_160px]',
                  isOpen
                    ? 'bg-ink text-canvas'
                    : 'text-ink hover:bg-surface-high',
                ].join(' ')}
              >
                <span
                  className={[
                    'font-mono text-[12px] font-bold',
                    isOpen ? 'text-canvas/70' : 'text-muted',
                  ].join(' ')}
                >
                  {numStr}
                </span>

                <div className="min-w-0">
                  <p className="truncate font-edgy text-[15px] font-bold leading-snug sm:text-[16px]">
                    {t(track.title)}
                  </p>
                  <p
                    className={[
                      'mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.8px] md:hidden',
                      isOpen ? 'text-canvas/70' : 'text-muted',
                    ].join(' ')}
                  >
                    {t(track.category)}
                  </p>
                </div>

                <div className="hidden md:block">
                  <span
                    className={[
                      'inline-block rounded-[2px] border px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.8px]',
                      isOpen
                        ? 'border-canvas/35 text-canvas/85'
                        : 'border-outline text-muted-bright',
                    ].join(' ')}
                  >
                    {t(track.category)}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <span
                    className={[
                      'font-mono text-[11.5px] font-bold uppercase tracking-[0.6px]',
                      isOpen ? 'text-canvas' : 'text-muted-bright',
                    ].join(' ')}
                  >
                    {t(track.impact)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={[
                      'grid h-6 w-6 shrink-0 place-items-center rounded-[2px] border',
                      isOpen
                        ? 'border-canvas/40 text-canvas'
                        : 'border-outline-strong text-muted-bright group-hover:border-ink group-hover:text-ink',
                    ].join(' ')}
                  >
                    {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-outline bg-surface/80"
                  >
                    <div className="grid gap-5 px-4 py-5 text-[14px] leading-relaxed md:grid-cols-2 md:divide-x md:divide-outline md:pl-16">
                      <div className="md:pr-5">
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-[1.4px] text-muted">
                          // {t(uiText.projects.challengeLabel)}
                        </p>
                        <p className="mt-2 text-muted-bright">
                          {t(track.challenge)}
                        </p>
                      </div>
                      <div className="md:pl-5">
                        <p className="font-mono text-[10.5px] font-bold uppercase tracking-[1.4px] text-ink">
                          // {t(uiText.projects.solutionLabel)}
                        </p>
                        <p className="mt-2 text-ink">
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
