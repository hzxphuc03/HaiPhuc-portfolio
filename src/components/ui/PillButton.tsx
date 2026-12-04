import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type PillButtonVariant = 'accent' | 'dark' | 'dark-large' | 'outlined' | 'light';
export type PillButtonSize = 'sm' | 'md' | 'lg';

interface SharedProps {
  variant?: PillButtonVariant;
  size?: PillButtonSize;
  uppercase?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonVariantProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type AnchorVariantProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type RouterLinkVariantProps = SharedProps &
  LinkProps & {
    as: 'link';
  };

export type PillButtonProps = ButtonVariantProps | AnchorVariantProps | RouterLinkVariantProps;

const variantStyles: Record<PillButtonVariant, string> = {
  accent:
    'bg-ink text-canvas border border-ink hover:opacity-88 active:scale-[0.985]',
  dark:
    'bg-glass text-ink border border-outline-strong hover:bg-ink hover:text-canvas hover:border-ink active:scale-[0.985]',
  'dark-large':
    'bg-surface text-ink border border-outline-strong hover:bg-ink hover:text-canvas hover:border-ink active:scale-[0.985]',
  outlined:
    'bg-transparent text-ink border border-outline-strong hover:bg-ink hover:text-canvas hover:border-ink active:scale-[0.985]',
  light:
    'bg-ink text-canvas border border-ink hover:opacity-88 active:scale-[0.985]',
};

const sizeStyles: Record<PillButtonSize, string> = {
  sm: 'px-3.5 py-2 text-[11px] gap-1.5',
  md: 'px-5 py-3 text-[12px] gap-2',
  lg: 'px-7 py-3.5 text-[12.5px] gap-2.5',
};

export function PillButton(props: PillButtonProps) {
  const {
    variant = 'outlined',
    size = 'md',
    uppercase = true,
    icon,
    children,
    className = '',
  } = props;

  const baseClass = [
    'group relative inline-flex items-center justify-center overflow-hidden rounded-[2px] font-mono font-bold leading-none transition-all duration-200 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none',
    uppercase ? 'uppercase tracking-[1.2px]' : 'tracking-[0.2px]',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ');

  const sheen =
    variant === 'accent' || variant === 'light' ? (
      <span className="contact-button-sheen" aria-hidden="true" />
    ) : null;

  if (props.as === 'a') {
    const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={baseClass} {...rest}>
        {sheen}
        {icon && <span className="relative z-10 shrink-0">{icon}</span>}
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  if (props.as === 'link') {
    const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
    return (
      <Link className={baseClass} {...rest}>
        {sheen}
        {icon && <span className="relative z-10 shrink-0">{icon}</span>}
        <span className="relative z-10">{children}</span>
      </Link>
    );
  }

  const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
  return (
    <button type="button" className={baseClass} {...rest}>
      {sheen}
      {icon && <span className="relative z-10 shrink-0">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
