import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Flame, Layers, Target } from 'lucide-react';
import { ProgressRing, SpotlightCard } from '../../components/ui';
import type { PhaseAccent, ProgressMetrics } from '../../types';

export interface KpiCardsProps {
  metrics: ProgressMetrics;
}

const ACCENT_ICON_CLASS: Record<PhaseAccent, string> = {
  cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
};

const cardMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

export function KpiCards({ metrics }: KpiCardsProps) {
  const currentAccent: PhaseAccent = metrics.currentPhase?.accent ?? 'indigo';
  const isProgramComplete =
    metrics.totalTopics > 0 && metrics.masteredTopics === metrics.totalTopics;

  const dayUnit = (count: number) => (count === 1 ? 'día' : 'días');

  return (
    <section
      aria-label="Indicadores clave de progreso"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5"
    >
      {/* 1. Progreso Global */}
      <motion.div
        variants={cardMotion}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.35, delay: 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightCard accent="cyan" className="h-full rounded-xl p-4">
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Progreso Global
              </span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${ACCENT_ICON_CLASS.cyan}`}
              >
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <ProgressRing
                percentage={metrics.globalPercentage}
                size={58}
                strokeWidth={5}
                accent="cyan"
                label={`Progreso global: ${metrics.globalPercentage}%`}
              />
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-100">
                  {isProgramComplete ? 'Ruta dominada' : 'Avance total'}
                </p>
                <p className="mt-0.5 truncate text-xs text-zinc-400">
                  Ponderado por tema
                </p>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 2. Fase Actual */}
      <motion.div
        variants={cardMotion}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.35, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightCard accent={currentAccent} className="h-full rounded-xl p-4">
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Fase Actual
              </span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${ACCENT_ICON_CLASS[currentAccent]}`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-50">
                Fase {metrics.currentPhaseNumber}
              </p>
              <p
                className="mt-1 truncate text-xs text-zinc-400"
                title={metrics.currentPhase?.title ?? 'Sin fase activa'}
              >
                {metrics.currentPhase?.shortTitle ?? 'Sin fase activa'}
              </p>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 3. Temas Dominados */}
      <motion.div
        variants={cardMotion}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightCard accent="emerald" className="h-full rounded-xl p-4">
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Temas Dominados
              </span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${ACCENT_ICON_CLASS.emerald}`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-50">
                {metrics.masteredTopics}
                <span className="text-base font-normal text-zinc-500">
                  {' '}
                  / {metrics.totalTopics}
                </span>
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                <span className="font-mono text-cyan-300">
                  {metrics.studyingTopics}
                </span>{' '}
                en estudio
              </p>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 4. Horas Estimadas Invertidas */}
      <motion.div
        variants={cardMotion}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.35, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightCard accent="indigo" className="h-full rounded-xl p-4">
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Horas Invertidas
              </span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${ACCENT_ICON_CLASS.indigo}`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-50">
                {metrics.estimatedHoursInvested}h
                <span className="text-base font-normal text-zinc-500">
                  {' '}
                  / {metrics.totalEstimatedHours}h
                </span>
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Horas estimadas del plan
              </p>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* 5. Racha Actual */}
      <motion.div
        variants={cardMotion}
        initial="initial"
        animate="animate"
        transition={{ duration: 0.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="sm:col-span-2 xl:col-span-1"
      >
        <SpotlightCard accent="emerald" className="h-full rounded-xl p-4">
          <div className="flex h-full flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                Racha Actual
              </span>
              <span
                className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                  metrics.currentStreak > 0
                    ? 'border-amber-500/25 bg-amber-500/10 text-amber-400'
                    : 'border-white/10 bg-white/5 text-zinc-500'
                }`}
              >
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            <div>
              <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-50">
                {metrics.currentStreak}{' '}
                <span className="text-base font-normal text-zinc-400">
                  {dayUnit(metrics.currentStreak)}
                </span>
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Récord:{' '}
                <span className="font-mono text-zinc-300">
                  {metrics.longestStreak} {dayUnit(metrics.longestStreak)}
                </span>
              </p>
            </div>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  );
}
