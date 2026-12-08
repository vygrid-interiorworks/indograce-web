// components/ui/Logo.tsx
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  asLink?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'dark'; // 'light' = on light #F4F6FC bg; 'dark' = on dark navy footer/drawer
};

export function LogoMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'sm' ? 32 : size === 'lg' ? 46 : 38;
  return (
    <svg
      width={dims}
      height={dims}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="20" cy="20" r="19" fill="#E5232E" />
      <circle cx="20" cy="20" r="18.25" stroke="#C8141F" strokeOpacity="0.45" strokeWidth="1.5" />
      <text
        x="20"
        y="25.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-archivo-black), 'Archivo Black', Impact, sans-serif"
        fontWeight="900"
        fontSize="16"
        letterSpacing="-0.5"
      >
        IP
      </text>
    </svg>
  );
}

export function Logo({ className, asLink = true, size = 'md', tone = 'light' }: LogoProps) {
  const isDarkSurface = tone === 'dark';

  const content = (
    <span className={cn('inline-flex items-center gap-3 select-none group', className)}>
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-black uppercase tracking-[-0.02em] leading-none',
            size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-[22px]'
          )}
        >
          <span className={isDarkSurface ? 'text-[#F4F6FC]' : 'text-[#0B1536]'}>INDO</span>
          <span className={isDarkSurface ? 'text-[#FF4B55]' : 'text-[#E5232E]'}>GRACE</span>
        </span>
        <span
          className={cn(
            'font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] mt-1 leading-none',
            isDarkSurface ? 'text-[#9FB0D4]' : 'text-[#3D4F7A]'
          )}
        >
          PROJECTS · KERALA
        </span>
      </span>
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      href="/"
      aria-label="Indograce Projects — Home"
      className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#E5232E] rounded-lg"
    >
      {content}
    </Link>
  );
}
