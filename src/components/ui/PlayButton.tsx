import { Play } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

interface PlayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'accent' | 'dark';
  label: string;
}

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
};

const iconSizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
};

export function PlayButton({
  size = 'md',
  tone = 'accent',
  label,
  className = '',
  ...rest
}: PlayButtonProps) {
  const toneClass =
    tone === 'accent'
      ? 'bg-accent text-black hover:bg-accent-strong hover:scale-105'
      : 'bg-surface-interactive text-text-primary hover:bg-surface-hover hover:scale-105';

  return (
    <button
      type="button"
      aria-label={label}
      className={[
        'inline-flex items-center justify-center rounded-full shadow-heavy transition-transform duration-150 cursor-pointer shrink-0',
        sizeMap[size],
        toneClass,
        className,
      ].join(' ')}
      {...rest}
    >
      <Play size={iconSizeMap[size]} fill="currentColor" className="translate-x-[1px]" />
    </button>
  );
}
