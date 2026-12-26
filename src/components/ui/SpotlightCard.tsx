import React from 'react';

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: 'cyan' | 'emerald' | 'indigo';
  interactive?: boolean;
  children: React.ReactNode;
}

const ACCENT_CLASSES: Record<'cyan' | 'emerald' | 'indigo', string> = {
  cyan: 'spotlight-cyan',
  emerald: 'spotlight-emerald',
  indigo: 'spotlight-indigo',
};

export function SpotlightCard({
  accent = 'cyan',
  interactive = false,
  className = '',
  onMouseMove,
  children,
  ...rest
}: SpotlightCardProps) {
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${y}px`);
    onMouseMove?.(event);
  };

  const classes = [
    'spotlight-card rounded-xl',
    ACCENT_CLASSES[accent],
    interactive
      ? 'cursor-pointer transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)] active:translate-y-0'
      : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} onMouseMove={handleMouseMove} className={classes}>
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
