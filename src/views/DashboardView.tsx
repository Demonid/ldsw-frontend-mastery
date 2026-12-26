import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  FolderGit2,
  Map,
  Sparkles,
} from 'lucide-react';
import {
  ActivityHeatmap,
  KpiCards,
  NextStepCard,
  PhaseBarChart,
  SkillRadarChart,
} from '../components/dashboard';
import { SpotlightCard } from '../components/ui';
import type { UseProgressResult } from '../hooks';
import type { NavView, Phase } from '../types';

export interface DashboardViewProps {
  phases: Phase[];
  progress: UseProgressResult;
  onOpenTopic: (topicId: string) => void;
  onNavigate: (view: NavView) => void;
  onLogStudySession: () => void;
  onLoadDemo: () => void;
}

export function DashboardView({
  phases,
  progress,
  onOpenTopic,
  onNavigate,
  onLogStudySession,
  onLoadDemo,
}: DashboardViewProps) {
  const { metrics } = progress;
  const isFreshWorkspace =
    metrics.globalPercentage === 0 && metrics.totalActivities === 0;

  const recommendedTopicProgress = metrics.recommendedNextTopic
    ? progress.getTopicProgress(metrics.recommendedNextTopic.id)
    : null;

  const challengesPct =
    metrics.totalChallenges > 0
      ? Math.round((metrics.solvedChallenges / metrics.totalChallenges) * 100)
      : 0;
  const projectsPct =
    metrics.totalProjects > 0
      ? Math.round((metrics.completedProjects / metrics.totalProjects) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400">
            LDSW Mastery · UDGVirtual
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Panel de Progreso
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Tu guía paso a paso desde cero en la Carrera Completa LDSW
            (UDGVirtual · 8 Semestres · 336 créditos) · {metrics.totalTopics}{' '}
            temas en {phases.length} {phases.length === 1 ? 'etapa' : 'etapas'}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('roadmap')}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
        >
          <Map className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          Ir al mapa de ruta
        </button>
      </header>

      {/* Discreet onboarding banner for empty progress */}
      {isFreshWorkspace && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <SpotlightCard
            accent="cyan"
            className="rounded-xl border-cyan-500/20 p-4 sm:p-5"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-zinc-100">
                    Tu panel está listo para empezar
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Comienza marcando tus primeros temas en el mapa de ruta o
                    carga datos de ejemplo para explorar gráficas, rachas y
                    métricas en acción.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={onLoadDemo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-3.5 py-2 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/25 hover:text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Cargar progreso demo
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('roadmap')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                >
                  Explorar mapa de ruta
                </button>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      )}

      {/* 5 KPI Cards */}
      <KpiCards metrics={metrics} />

      {/* Radar + Phase Bars */}
      <section
        aria-label="Visualización de competencias y progreso por fase"
        className="grid grid-cols-1 gap-5 lg:grid-cols-2"
      >
        <SkillRadarChart data={metrics.radarData} />
        <PhaseBarChart data={metrics.phaseProgress} />
      </section>

      {/* 16-week Activity Heatmap */}
      <ActivityHeatmap
        weeks={metrics.heatmapWeeks}
        totalActiveDays={metrics.totalActiveDays}
        totalActivities={metrics.totalActivities}
        currentStreak={metrics.currentStreak}
        onLogStudySession={onLogStudySession}
      />

      {/* Next Step + Practice Summary */}
      <section
        aria-label="Siguiente paso y resumen de práctica"
        className="grid grid-cols-1 gap-5 lg:grid-cols-3"
      >
        <div className="lg:col-span-2">
          <NextStepCard
            topic={metrics.recommendedNextTopic}
            phases={phases}
            totalTopics={metrics.totalTopics}
            topicProgress={recommendedTopicProgress}
            onOpenTopic={onOpenTopic}
            onNavigateRoadmap={() => onNavigate('roadmap')}
          />
        </div>

        <SpotlightCard
          accent="indigo"
          className="flex h-full flex-col justify-between rounded-xl p-6"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Práctica Aplicada
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-100">
              Retos y Proyectos
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              Refuerza el conocimiento teórico con código propio y entregables
              integradores.
            </p>

            <div className="mt-5 space-y-4">
              {/* Challenges summary */}
              <button
                type="button"
                onClick={() => onNavigate('challenges')}
                className="group w-full rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5 text-left transition-colors hover:border-cyan-500/30 hover:bg-cyan-500/[0.04]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code2
                      className="h-4 w-4 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                      Laboratorio de Retos
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Resueltos</span>
                  <span className="font-mono text-zinc-200">
                    {metrics.solvedChallenges} / {metrics.totalChallenges}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-cyan-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${challengesPct}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </button>

              {/* Projects summary */}
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group w-full rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5 text-left transition-colors hover:border-indigo-500/30 hover:bg-indigo-500/[0.04]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FolderGit2
                      className="h-4 w-4 text-indigo-400"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-zinc-200 group-hover:text-white">
                      Proyectos Integradores
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Completados</span>
                  <span className="font-mono text-zinc-200">
                    {metrics.completedProjects} / {metrics.totalProjects}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="h-full rounded-full bg-indigo-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${projectsPct}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </button>
            </div>
          </div>
        </SpotlightCard>
      </section>
    </div>
  );
}
