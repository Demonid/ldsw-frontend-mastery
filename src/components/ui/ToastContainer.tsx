import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import type { ToastItem, ToastType } from '../../types';

export interface ToastContainerProps {
  toasts: ToastItem[];
  celebrationCount: number;
  onDismiss: (id: string) => void;
}

const TOAST_STYLES: Record<
  ToastType,
  { border: string; iconBg: string; iconColor: string; bar: string }
> = {
  info: {
    border: 'border-white/[0.12]',
    iconBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
    bar: 'bg-cyan-400/70',
  },
  success: {
    border: 'border-emerald-500/25',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-400',
    bar: 'bg-emerald-400/80',
  },
  celebration: {
    border: 'border-cyan-400/35 shadow-[0_0_30px_-10px_rgba(6,182,212,0.45)]',
    iconBg: 'bg-gradient-to-br from-cyan-500/20 to-indigo-500/20',
    iconColor: 'text-cyan-300',
    bar: 'bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400',
  },
  error: {
    border: 'border-rose-500/30',
    iconBg: 'bg-rose-500/10',
    iconColor: 'text-rose-400',
    bar: 'bg-rose-400/80',
  },
};

const PARTICLES = Array.from({ length: 14 }, (_, idx) => {
  const angle = (idx / 14) * Math.PI * 2;
  const distance = 90 + (idx % 3) * 42;
  const colors = ['#06b6d4', '#10b981', '#6366f1', '#22d3ee', '#34d399'];
  return {
    id: idx,
    dx: Math.cos(angle) * distance,
    dy: Math.sin(angle) * distance,
    size: 4 + (idx % 3) * 2,
    color: colors[idx % colors.length],
    delay: (idx % 4) * 0.03,
  };
});

function ToastIcon({ type }: { type: ToastType }) {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="h-4 w-4" />;
    case 'celebration':
      return <Sparkles className="h-4 w-4" />;
    case 'error':
      return <AlertCircle className="h-4 w-4" />;
    case 'info':
    default:
      return <Info className="h-4 w-4" />;
  }
}

export function ToastContainer({
  toasts,
  celebrationCount,
  onDismiss,
}: ToastContainerProps) {
  const [burstKey, setBurstKey] = useState<number | null>(null);
  const prevCountRef = useRef<number>(celebrationCount);

  useEffect(() => {
    if (celebrationCount > prevCountRef.current) {
      prevCountRef.current = celebrationCount;
      setBurstKey(celebrationCount);
      const timer = window.setTimeout(() => {
        setBurstKey((current) => (current === celebrationCount ? null : current));
      }, 1150);
      return () => window.clearTimeout(timer);
    }
    prevCountRef.current = celebrationCount;
    return undefined;
  }, [celebrationCount]);

  return (
    <>
      <AnimatePresence>
        {burstKey !== null ? (
          <motion.div
            key={`burst-${burstKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.35, 0], scale: [0.6, 1.35, 1.65] }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-12 bottom-16 h-64 w-64 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(6,182,212,0.35) 0%, rgba(16,185,129,0.18) 38%, rgba(99,102,241,0) 72%)',
              }}
            />
            <div className="absolute right-24 bottom-28">
              {PARTICLES.map((particle) => (
                <motion.span
                  key={particle.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: particle.dx,
                    y: particle.dy - 24,
                    opacity: 0,
                    scale: 0.3,
                  }}
                  transition={{
                    duration: 0.85,
                    delay: particle.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute block rounded-full"
                  style={{
                    width: particle.size,
                    height: particle.size,
                    backgroundColor: particle.color,
                    boxShadow: `0 0 10px ${particle.color}`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div
        className="pointer-events-none fixed right-4 bottom-20 z-[90] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 md:right-6 md:bottom-6"
        aria-live="polite"
        aria-atomic="false"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const style = TOAST_STYLES[toast.type];
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={[
                  'pointer-events-auto relative overflow-hidden rounded-xl border bg-[#111115]/95 p-3.5 backdrop-blur-xl',
                  style.border,
                ].join(' ')}
                role={toast.type === 'error' ? 'alert' : 'status'}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={[
                      'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06]',
                      style.iconBg,
                      style.iconColor,
                    ].join(' ')}
                  >
                    <ToastIcon type={toast.type} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug text-zinc-100">
                      {toast.title}
                    </p>
                    {toast.description ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {toast.description}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDismiss(toast.id)}
                    className="shrink-0 rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
                    aria-label="Cerrar notificación"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span
                  className={`absolute right-0 bottom-0 left-0 h-[2px] ${style.bar}`}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </>
  );
}
