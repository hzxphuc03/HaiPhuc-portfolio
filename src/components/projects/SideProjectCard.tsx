import { ArrowUpRight, Film, Globe, Maximize2, Sparkles, Store } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { uiText } from '../../data/ui';
import type { SideProject, SideProjectIcon } from '../../types/portfolio';

const iconMap: Record<SideProjectIcon, typeof Store> = {
  shop: Store,
  sparkles: Sparkles,
  upscale: Maximize2,
  film: Film,
  globe: Globe,
};

function getDisplayHost(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

interface SideProjectCardProps {
  project: SideProject;
}

export function SideProjectCard({ project }: SideProjectCardProps) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  const Icon = iconMap[project.icon];
  const title = t(project.title);
  const description = t(project.description);
  const category = t(project.category);
  const host = getDisplayHost(project.href);
  const showImage = Boolean(project.image && !imageError);

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} — ${t(uiText.actions.visitSite)}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] bg-surface-interactive/60 p-3.5 ring-1 ring-white/5 transition-all duration-200 hover:bg-surface-elevated hover:shadow-medium hover:ring-white/10 focus-visible:ring-2 focus-visible:ring-accent"
    >
      {/* Subtle top ambient accent glow on hover */}
      <span
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 0% 0%, ${project.accentColor}38 0%, transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-200 group-hover:opacity-100"
      />

      <div className="relative">
        {showImage ? (
          <div className="relative mb-3.5 aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-bg-base shadow-medium ring-1 ring-white/5">
            <img
              src={project.image}
              alt={title}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25"
            />
            <span className="absolute left-2.5 top-2.5 rounded-[2px] bg-black/60 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-text-bright backdrop-blur-xs">
              {category}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-bg-base/85 text-text-primary shadow-medium backdrop-blur-xs transition-all duration-200 group-hover:scale-105 group-hover:bg-accent group-hover:text-bg-base"
            >
              <ArrowUpRight size={15} />
            </span>
          </div>
        ) : (
          <div className="mb-3.5 flex items-start justify-between gap-2">
            <div
              style={{
                background: `linear-gradient(135deg, ${project.accentColor}ee 0%, #181818 100%)`,
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] text-white shadow-medium ring-1 ring-white/10 transition-transform duration-200 group-hover:scale-105"
            >
              <Icon size={20} aria-hidden="true" />
            </div>

            <div className="flex items-center gap-1.5">
              <span className="rounded-[2px] bg-black/45 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-text-secondary">
                {category}
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-bg-base/70 text-text-muted transition-all duration-200 group-hover:bg-accent group-hover:text-bg-base"
              >
                <ArrowUpRight size={15} />
              </span>
            </div>
          </div>
        )}

        <h3 className="truncate text-[16px] font-bold leading-snug text-text-primary">
          {title}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-[13px] leading-relaxed text-text-muted">
          {description}
        </p>
      </div>

      <div className="relative mt-3.5 flex items-center justify-between gap-2 border-t border-white/5 pt-3 text-[11.5px]">
        <span className="inline-flex min-w-0 items-center gap-1.5 text-text-secondary">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span className="truncate">{host}</span>
        </span>
        <span className="shrink-0 font-semibold text-text-muted transition-colors group-hover:text-accent">
          {project.badge ? t(project.badge) : t(uiText.actions.visitSite)}
        </span>
      </div>
    </a>
  );
}
