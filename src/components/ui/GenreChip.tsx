interface GenreChipProps {
  label: string;
  active?: boolean;
  count?: number;
  onClick?: () => void;
  className?: string;
}

export function GenreChip({
  label,
  active = false,
  count,
  onClick,
  className = '',
}: GenreChipProps) {
  const interactive = Boolean(onClick);
  const baseClass = [
    'inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.9px] leading-none transition-colors duration-200 select-none',
    active
      ? 'border-ink bg-ink text-canvas'
      : 'border-outline-strong bg-glass text-muted-bright hover:border-ink hover:bg-ink hover:text-canvas',
    interactive ? 'cursor-pointer' : '',
    className,
  ].join(' ');

  if (!interactive) {
    return (
      <span className={baseClass}>
        <span>{label}</span>
        {typeof count === 'number' && (
          <span className="text-[10px] opacity-70">
            [{String(count).padStart(2, '0')}]
          </span>
        )}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={baseClass}
    >
      <span>{label}</span>
      {typeof count === 'number' && (
        <span className="text-[10px] opacity-70">
          [{String(count).padStart(2, '0')}]
        </span>
      )}
    </button>
  );
}
