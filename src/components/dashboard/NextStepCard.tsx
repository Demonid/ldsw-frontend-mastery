import { motion } from 'framer-motion';
import { ArrowRight, Clock, Compass, Trophy } from 'lucide-react';
import { Badge, SpotlightCard } from '../../components/ui';
import type { Difficulty, Phase, PhaseAccent, Topic, TopicProgress } from '../../types';

export interface NextStepCardProps {
  topic: Topic | null;
  phases: Phase[];
  totalTopics?: number;
  topicProgress: TopicProgress | null;
  onOpenTopic: (topicId: string) => void;
  onNavigateRoadmap: () => void;
}

const DIFFICULTY_VARIANT: Record<Difficulty, 'emerald' | 'amber' | 'rose'> = {
  Básico: 'emerald',
  Intermedio: 'amber',
  Avanzado: 'rose',
};

const BAR_BG_CLASS: Record<PhaseAccent, string> = {
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  indigo: 'bg-indigo-400',
};

export function NextStepCard({
  topic,
  phases,
  totalTopics,
  topicProgress,
  onOpenTopic,
  onNavigateRoadmap,
}: NextStepCardProps) {
  if (!topic) {
    return (
      <SpotlightCard
        accent="emerald"
        className="flex h-full flex-col justify-between rounded-xl p-6"
      >
        <div className="flex flex-col items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
            <Trophy className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
              Ruta completada
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-50">
              ¡Felicidades, dominaste todos los temas!
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
              Has marcado como dominado el currículo completo de la Carrera
              Completa LDSW (UDGVirtual · 8 Semestres · 336 créditos). Puedes
              repasar cualquier tema en el mapa de ruta o profundizar en retos y
              proyectos integradores.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onNavigateRoadmap}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-4 py-2 text-sm font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25"
          >
            Repasar mapa de ruta
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </SpotlightCard>
    );
  }

  const phase = phases.find((item) => item.id === topic.phaseId);
  const accent: PhaseAccent = phase?.accent ?? 'cyan';

  const validSkillIds = new Set(topic.subSkills.map((skill) => skill.id));
  const completedSubSkillsCount = topicProgress
    ? topicProgress.completedSubSkills.filter((id) => validSkillIds.has(id)).length
    : 0;
  const totalSubSkills = topic.subSkills.length;
  const subSkillPercentage =
    totalSubSkills > 0
      ? Math.round((completedSubSkillsCount / totalSubSkills) * 100)
      : 0;
  const isStudying = topicProgress?.status === 'studying';
  const stepLabel = String(topic.stepNumber).padStart(2, '0');
  const totalSteps =
    totalTopics ?? phases.reduce((sum, item) => sum + item.topics.length, 0);

  return (
    <SpotlightCard
      accent={accent}
      className="flex h-full flex-col justify-between rounded-xl p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Siguiente Paso Recomendado
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            {topic.estimatedHours}h estimadas
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="cyan" size="sm" className="font-mono">
            Paso {stepLabel} de {totalSteps}
          </Badge>
          {phase && (
            <Badge variant={phase.accent} size="sm">
              Fase {phase.number} · {phase.shortTitle}
            </Badge>
          )}
          <Badge variant={DIFFICULTY_VARIANT[topic.difficulty]} size="sm">
            {topic.difficulty}
          </Badge>
          {isStudying && (
            <Badge variant="emerald" size="sm">
              En curso
            </Badge>
          )}
        </div>

        <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-50">
          {topic.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {topic.summary}
        </p>

        {/* Sub-skills progress bar */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-zinc-400">Sub-habilidades verificadas</span>
            <span className="font-mono text-zinc-200">
              {completedSubSkillsCount} / {totalSubSkills}{' '}
              <span className="text-zinc-500">({subSkillPercentage}%)</span>
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className={`h-full rounded-full ${BAR_BG_CLASS[accent]}`}
              initial={{ width: 0 }}
              animate={{ width: `${subSkillPercentage}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {topic.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenTopic(topic.id)}
          className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-4 py-2 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          {isStudying ? `Continuar Paso ${stepLabel}` : `Abrir Paso ${stepLabel}`}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </SpotlightCard>
  );
}
