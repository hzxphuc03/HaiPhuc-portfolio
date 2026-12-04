import { ArrowUpRight, Film, Globe, Maximize2, ShoppingBag, Sparkles } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { SideProject, SideProjectIcon } from '../../types/portfolio';
import { TextScramble } from '../soty/MotionPrimitives';

export function SideProjectGlyph({ icon, size = 18 }: { icon: SideProjectIcon; size?: number }) {
  switch (icon) {
    case 'shop':
      return <ShoppingBag size={size} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={size} aria-hidden="true" />;
    case 'upscale':
      return <Maximize2 size={size} aria-hidden="true" />;
    case 'film':
      return <Film size={size} aria-hidden="true" />;
    default:
      return <Globe size={size} aria-hidden="true" />;
  }
}

export function extractDomain(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
}

interface SideProjectCardProps {
  project: SideProject;
  index: number;
  isActive: boolean;
  onEnter: (e?: MouseEvent<HTMLAnchorElement>) => void;
  onLeave: () => void;
}

export function SideProjectCard({
  project,
  index,
  isActive,
  onEnter,
  onLeave,
}: SideProjectCardProps) {
  const { t } = useLanguage();
  const indexStr = String(index + 1).padStart(2, '0');
  const title = t(project.title);
  const desc = t(project.tagline);
  const domain = extractDomain(project.href);

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`editorial-row${isActive ? ' editorial-row-active' : ''}`}
      onMouseEnter={(e) => onEnter(e)}
      onMouseLeave={onLeave}
      onFocus={() => onEnter()}
      onBlur={onLeave}
    >
      <span className="editorial-row-bg" aria-hidden="true" />
      <span className="editorial-index-num">{indexStr}</span>
      <span className="editorial-row-icon" aria-hidden="true">
        <SideProjectGlyph icon={project.icon} size={18} />
      </span>
      <span className="editorial-row-main">
        <TextScramble
          text={title}
          active={isActive}
          className="editorial-row-title"
        />
        <span className="editorial-row-desc">{desc}</span>
      </span>
      <span className="editorial-row-domain">{domain}</span>
      <span className="editorial-row-arrow" aria-hidden="true">
        <ArrowUpRight size={15} />
      </span>
    </a>
  );
}
