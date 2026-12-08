'use client';
// components/ui/Button.tsx
import Link from 'next/link';
import { useRef, useState } from 'react';
import type { ComponentPropsWithoutRef, MouseEvent } from 'react';
import { cn } from '@/lib/utils';
import { useHasFinePointer, usePrefersReducedMotion } from '@/lib/useClientMedia';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'icon' | 'navy';
type Size = 'sm' | 'md' | 'lg';

type BaseProps = {
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<'button'> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { href: string; external?: boolean };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#E5232E] text-[#FFFFFF] font-semibold shadow-[0_12px_32px_rgba(229,35,46,0.35)] hover:bg-[#C8141F] hover:shadow-[0_16px_40px_rgba(200,20,31,0.45)] active:scale-[0.97]',
  secondary:
    'border border-[#0B1536]/30 bg-[#FFFFFF]/80 text-[#0B1536] font-semibold hover:border-[#E5232E] hover:text-[#E5232E] hover:bg-[#FFFFFF]',
  outline:
    'border border-[#0B1536]/30 text-[#0B1536] font-semibold hover:border-[#E5232E] hover:text-[#E5232E]',
  navy:
    'bg-[#0B1536] text-[#F4F6FC] font-semibold border border-[#1F2B52] hover:bg-[#142252] shadow-[0_12px_32px_rgba(11,21,54,0.28)]',
  ghost:
    'text-[#3D4F7A] hover:text-[#0B1536] hover:bg-[#E9EEF8]',
  icon:
    'w-10 h-10 rounded-full flex items-center justify-center border border-[#D2DCF0] bg-[#FFFFFF] text-[#0B1536] hover:border-[#E5232E] hover:text-[#E5232E]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm gap-2',
  md: 'px-7 py-3.5 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const elRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const finePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const canMagnet = magnetic && finePointer && !reducedMotion;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!canMagnet || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    setOffset({ x: Math.max(-10, Math.min(10, dx)), y: Math.max(-8, Math.min(8, dy)) });
  };

  const handleMouseLeave = () => {
    if (canMagnet) setOffset({ x: 0, y: 0 });
  };

  const classes = cn(
    'inline-flex items-center justify-center rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5232E] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none',
    variantClasses[variant],
    variant !== 'icon' && sizeClasses[size],
    className
  );

  const style = canMagnet
    ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
    : undefined;

  if (href !== undefined) {
    const { external, ...rest } = props as Omit<ButtonAsLink, keyof BaseProps | 'href'>;
    if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          ref={elRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={classes}
          style={style}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      className={classes}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(props as ComponentPropsWithoutRef<'button'>)}
    >
      {children}
    </button>
  );
}
