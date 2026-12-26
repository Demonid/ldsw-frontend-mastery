import React from 'react';

export type BadgeVariant =
  | 'neutral'
  | 'cyan'
  | 'emerald'
  | 'indigo'
  | 'amber'
  | 'rose';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  className?: string;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    'bg-white/[0.04] text-zinc-300 border-white/[0.08]',
  cyan:
    'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  emerald:
    'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  indigo:
    'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  amber:
    'bg-amber-500/10 text-amber-300 border-amber-500/20',
  rose:
    'bg-rose-500/10 text-rose-300 border-rose-500/20',
};

const SIZE_CLASSES: Record<'sm' | 'md', string> = {
  sm: 'px-2 py-0.5 text-[11px] leading-4 gap-1',
  md: 'px-2.5 py-1 text-xs leading-4 gap-1.5',
};

export function Badge({
  variant = 'neutral',
  size = 'sm',
  className = '',
  children,
}: BadgeProps) {
  const classes = [
    'inline-flex items-center rounded-md border font-medium whitespace-nowrap tracking-tight',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}
