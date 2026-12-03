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
    'bg-accent text-black hover:bg-accent-strong active:scale-[0.98] shadow-medium',
  dark: 'bg-surface-interactive text-text-primary hover:bg-surface-hover active:scale-[0.98]',
  'dark-large':
    'bg-surface text-text-primary hover:bg-surface-elevated active:scale-[0.98] shadow-medium',
  outlined:
    'bg-transparent text-text-primary border border-border-strong hover:border-text-primary hover:bg-surface-interactive/60 active:scale-[0.98]',
  light:
    'bg-surface-light text-surface hover:bg-white active:scale-[0.98]',
};

const sizeStyles: Record<PillButtonSize, string> = {
  sm: 'px-3.5 py-2 text-[12px] gap-1.5',
  md: 'px-4 py-2.5 text-[14px] gap-2',
  lg: 'px-7 py-3.5 text-[14px] gap-2',
};

export function PillButton(props: PillButtonProps) {
  const {
    variant = 'dark',
    size = 'md',
    uppercase = true,
    icon,
    children,
    className = '',
  } = props;

  const baseClass = [
    'inline-flex items-center justify-center font-bold leading-none transition-all duration-150 cursor-pointer select-none whitespace-nowrap',
    variant === 'accent' || variant === 'dark-large' || variant === 'light'
      ? 'rounded-[500px]'
      : 'rounded-full',
    uppercase ? 'uppercase tracking-[1.4px]' : 'tracking-[0.14px]',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ');

  if (props.as === 'a') {
    const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={baseClass} {...rest}>
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  if (props.as === 'link') {
    const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
    return (
      <Link className={baseClass} {...rest}>
        {icon && <span className="shrink-0">{icon}</span>}
        <span>{children}</span>
      </Link>
    );
  }

  const { as: _as, variant: _v, size: _s, uppercase: _u, icon: _i, className: _c, children: _ch, ...rest } = props;
  return (
    <button type="button" className={baseClass} {...rest}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
