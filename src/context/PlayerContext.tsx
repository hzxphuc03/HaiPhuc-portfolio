import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { projects } from '../data/projects';
import type { Project } from '../types/portfolio';

interface PlayerContextValue {
  activeProject: Project | null;
  activeIndex: number;
  selectProject: (project: Project | null) => void;
  nextProject: () => Project | null;
  prevProject: () => Project | null;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const activeIndex = useMemo(() => {
    if (!activeSlug) return -1;
    return projects.findIndex((p) => p.slug === activeSlug);
  }, [activeSlug]);

  const activeProject = activeIndex >= 0 ? projects[activeIndex] : null;

  const selectProject = useCallback((project: Project | null) => {
    setActiveSlug(project ? project.slug : null);
  }, []);

  const nextProject = useCallback(() => {
    if (projects.length === 0) return null;
    const nextIdx = activeIndex < 0 ? 0 : (activeIndex + 1) % projects.length;
    const target = projects[nextIdx];
    setActiveSlug(target.slug);
    return target;
  }, [activeIndex]);

  const prevProject = useCallback(() => {
    if (projects.length === 0) return null;
    const prevIdx =
      activeIndex <= 0 ? projects.length - 1 : activeIndex - 1;
    const target = projects[prevIdx];
    setActiveSlug(target.slug);
    return target;
  }, [activeIndex]);

  const value = useMemo(
    () => ({
      activeProject,
      activeIndex,
      selectProject,
      nextProject,
      prevProject,
    }),
    [activeProject, activeIndex, selectProject, nextProject, prevProject],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return ctx;
}
