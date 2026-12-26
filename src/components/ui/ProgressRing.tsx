import { motion } from 'framer-motion';

export interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  accent?: 'cyan' | 'emerald' | 'indigo';
  label?: string;
}

const ACCENT_STROKES: Record<'cyan' | 'emerald' | 'indigo', string> = {
  cyan: '#06b6d4',
  emerald: '#10b981',
  indigo: '#6366f1',
};

const ACCENT_GLOWS: Record<'cyan' | 'emerald' | 'indigo', string> = {
  cyan: 'drop-shadow(0 0 8px rgba(6, 182, 212, 0.35))',
  emerald: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.35))',
  indigo: 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.35))',
};

export function ProgressRing({
  percentage,
  size = 64,
  strokeWidth = 5,
  accent = 'cyan',
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const radius = Math.max(0, (size - strokeWidth) / 2);
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;
  const center = size / 2;

  const fontSize = size <= 44 ? 'text-[10px]' : size <= 64 ? 'text-xs' : 'text-sm';

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${clamped}% completado`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={ACCENT_STROKES[accent]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ filter: clamped > 0 ? ACCENT_GLOWS[accent] : undefined }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className={`font-mono font-semibold text-zinc-100 tabular-nums ${fontSize}`}>
          {clamped}%
        </span>
        {label && size >= 64 ? (
          <span className="mt-0.5 text-[9px] uppercase tracking-wider text-zinc-500">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
