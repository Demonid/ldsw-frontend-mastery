import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Layers } from 'lucide-react';
import { Badge, ProgressRing } from '../ui';
import type { Phase, PhaseAccent, Topic, TopicProgress } from '../../types';
import { TopicNode } from './TopicNode';

const ACCENT_STYLES: Record<
  PhaseAccent,
  {
    badge: 'cyan' | 'emerald' | 'indigo';
    railFill: string;
    nodeBorder: string;
    nodeGlow: string;
    connectorLine: string;
    labelText: string;
  }
> = {
  cyan: {
    badge: 'cyan',
    railFill: 'bg-gradient-to-b from-cyan-400 to-cyan-500/40',
    nodeBorder: 'border-cyan-500/40',
    nodeGlow: 'shadow-glow-cyan',
    connectorLine: 'bg-cyan-500/25',
    labelText: 'text-cyan-300',
  },
  emerald: {
    badge: 'emerald',
    railFill: 'bg-gradient-to-b from-emerald-400 to-emerald-500/40',
    nodeBorder: 'border-emerald-500/40',
    nodeGlow: 'shadow-glow-emerald',
    connectorLine: 'bg-emerald-500/25',
    labelText: 'text-emerald-300',
  },
  indigo: {
    badge: 'indigo',
    railFill: 'bg-gradient-to-b from-indigo-400 to-indigo-500/40',
    nodeBorder: 'border-indigo-500/40',
    nodeGlow: 'shadow-glow-indigo',
    connectorLine: 'bg-indigo-500/25',
    labelText: 'text-indigo-300',
  },
};

export interface PhaseTrackProps {
  phase: Phase;
  visibleTopics: Topic[];
  percentage: number;
  masteredCount: number;
  totalTopicsCount: number;
  isLast: boolean;
  selectedTopicId: string | null;
  recommendedTopicId?: string | null;
  allTopicsById?: Map<string, Topic>;
  phaseLabelPrefix?: string;
  getTopicProgress: (topicId: string) => TopicProgress;
  onSelectTopic: (topicId: string) => void;
}

export function PhaseTrack({
  phase,
  visibleTopics,
  percentage,
  masteredCount,
  totalTopicsCount,
  isLast,
  selectedTopicId,
  recommendedTopicId = null,
  allTopicsById,
  phaseLabelPrefix = 'Fase',
  getTopicProgress,
  onSelectTopic,
}: PhaseTrackProps) {
  const accentStyle = ACCENT_STYLES[phase.accent];
  const isCompleted = totalTopicsCount > 0 && masteredCount === totalTopicsCount;
  const totalHours = phase.topics.reduce(
    (sum, topic) => sum + topic.estimatedHours,
    0,
  );
  const clampedPercentage = Math.max(0, Math.min(100, percentage));

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="relative flex gap-4 sm:gap-6"
    >
      {/* Riel vertical de Skill Tree */}
      <div className="relative flex w-10 shrink-0 flex-col items-center sm:w-12">
        <div
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border bg-surface sm:h-12 sm:w-12 ${
            isCompleted ? 'border-emerald-500/50 shadow-glow-emerald' : accentStyle.nodeBorder
          } ${percentage > 0 && !isCompleted ? accentStyle.nodeGlow : ''}`}
        >
          {isCompleted ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          ) : (
            <span className={`font-mono text-sm font-semibold ${accentStyle.labelText}`}>
              0{phase.number}
            </span>
          )}
        </div>

        {/* Línea conectora animada hacia la siguiente fase */}
        {!isLast && (
          <div className="relative mt-2 w-[2px] flex-1 overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              initial={false}
              animate={{ height: `${clampedPercentage}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className={`absolute inset-x-0 top-0 rounded-full ${accentStyle.railFill}`}
            />
          </div>
        )}
      </div>

      {/* Contenido de la fase y nodos de tema */}
      <div className={`min-w-0 flex-1 ${isLast ? 'pb-2' : 'pb-10 sm:pb-12'}`}>
        {/* Cabecera de fase */}
        <header className="rounded-2xl border border-subtle bg-surface p-4 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={accentStyle.badge} size="sm">
                  {phaseLabelPrefix} {phase.number}
                </Badge>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
                  <Layers className="h-3 w-3 text-zinc-500" />
                  {phase.ldswArea}
                </span>
                {phase.semestersRange && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-subtle bg-elevated px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                    <Calendar className="h-3 w-3 text-zinc-500" />
                    {phase.semestersRange}
                  </span>
                )}
                {isCompleted && (
                  <Badge variant="emerald" size="sm">
                    Completada
                  </Badge>
                )}
              </div>

              <h3 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                {phase.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{phase.subtitle}</p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-left sm:text-right">
                <div className="font-mono text-xs text-zinc-200">
                  {masteredCount}/{totalTopicsCount} dominados
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                  {totalHours}h estimadas
                </div>
              </div>
              <ProgressRing
                percentage={clampedPercentage}
                size={56}
                strokeWidth={5}
                accent={phase.accent}
                label={`Progreso ${phaseLabelPrefix} ${phase.number}`}
              />
            </div>
          </div>

          {/* Barra horizontal de progreso de fase */}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={false}
              animate={{ width: `${clampedPercentage}%` }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className={`h-full rounded-full ${
                phase.accent === 'emerald'
                  ? 'bg-emerald-400'
                  : phase.accent === 'indigo'
                    ? 'bg-indigo-400'
                    : 'bg-cyan-400'
              }`}
            />
          </div>
        </header>

        {/* Grid de TopicNodes con conector sutil al riel */}
        <div className="relative mt-4">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -left-4 top-8 hidden h-[2px] w-4 sm:block sm:-left-6 sm:w-6 ${
              percentage > 0 ? accentStyle.connectorLine : 'bg-white/[0.06]'
            }`}
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {visibleTopics.map((topic) => {
              const pendingPrerequisites =
                topic.prerequisiteIds && allTopicsById
                  ? topic.prerequisiteIds
                      .map((id) => allTopicsById.get(id))
                      .filter(
                        (prereq): prereq is Topic =>
                          prereq !== undefined &&
                          getTopicProgress(prereq.id).status !== 'mastered',
                      )
                  : [];

              return (
                <TopicNode
                  key={topic.id}
                  topic={topic}
                  phaseAccent={phase.accent}
                  topicProgress={getTopicProgress(topic.id)}
                  isSelected={selectedTopicId === topic.id}
                  isRecommendedNext={recommendedTopicId === topic.id}
                  pendingPrerequisites={pendingPrerequisites}
                  onSelect={onSelectTopic}
                />
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
