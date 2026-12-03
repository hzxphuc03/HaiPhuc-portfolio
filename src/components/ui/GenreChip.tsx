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
    'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] leading-none transition-colors duration-150 select-none',
    active
      ? 'bg-text-primary text-bg-base font-bold'
      : 'bg-surface-interactive text-text-secondary font-normal hover:bg-surface-hover hover:text-text-primary',
    interactive ? 'cursor-pointer' : '',
    className,
  ].join(' ');

  if (!interactive) {
    return (
      <span className={baseClass}>
        <span>{label}</span>
        {typeof count === 'number' && (
          <span className="text-[12px] opacity-75">{count}</span>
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
        <span className="text-[12px] opacity-75">{count}</span>
      )}
    </button>
  );
}
