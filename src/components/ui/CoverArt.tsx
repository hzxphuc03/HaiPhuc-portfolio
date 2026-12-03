interface CoverArtProps {
  src?: string;
  alt: string;
  accentColor: string;
  badgeText?: string;
  titleHint: string;
  className?: string;
}

export function CoverArt({
  src,
  alt,
  accentColor,
  badgeText,
  titleHint,
  className = '',
}: CoverArtProps) {
  if (src) {
    return (
      <div
        className={`relative aspect-square w-full overflow-hidden rounded-[6px] bg-surface-elevated shadow-medium ${className}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const initials = titleHint
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      role="img"
      aria-label={alt}
      style={{
        background: `radial-gradient(circle at 22% 20%, ${accentColor}ee 0%, ${accentColor}88 45%, #181818 100%)`,
      }}
      className={`relative aspect-square w-full overflow-hidden rounded-[6px] shadow-medium select-none ${className}`}
    >
      {/* Subtle geometric vinyl / sound-ring texture */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-25"
      >
        <circle cx="155" cy="45" r="76" fill="none" stroke="#ffffff" strokeWidth="1" />
        <circle cx="155" cy="45" r="52" fill="none" stroke="#ffffff" strokeWidth="1" />
        <circle cx="155" cy="45" r="28" fill="none" stroke="#ffffff" strokeWidth="1" />
        <path d="M18 164 H88 M18 174 H62" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div className="relative flex h-full w-full flex-col justify-between p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-2 w-2 rounded-full bg-accent" />
          {badgeText && (
            <span className="rounded-[2px] bg-black/45 px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.8px] text-text-bright backdrop-blur-xs">
              {badgeText}
            </span>
          )}
        </div>
        <div>
          <p className="text-[28px] font-bold leading-none tracking-tight text-white/95">
            {initials || 'HP'}
          </p>
        </div>
      </div>
    </div>
  );
}
