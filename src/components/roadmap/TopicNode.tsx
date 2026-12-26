import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  StickyNote,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getStudyGuideByTopicId } from '../../data';
import { Badge, SpotlightCard } from '../ui';
import type { BadgeVariant } from '../ui';
import type {
  Difficulty,
  PhaseAccent,
  Topic,
  TopicProgress,
  TopicStatus,
  TopicStudyGuide,
} from '../../types';

export const STATUS_META: Record<
  TopicStatus,
  { label: string; badgeVariant: BadgeVariant; dotClass: string }
> = {
  pending: {
    label: 'Pendiente',
    badgeVariant: 'neutral',
    dotClass: 'bg-zinc-600',
  },
  studying: {
    label: 'Estudiando',
    badgeVariant: 'cyan',
    dotClass: 'bg-cyan-400',
  },
  mastered: {
    label: 'Dominado',
    badgeVariant: 'emerald',
    dotClass: 'bg-emerald-400',
  },
};

export const DIFFICULTY_BADGE_VARIANT: Record<Difficulty, BadgeVariant> = {
  Básico: 'emerald',
  Intermedio: 'amber',
  Avanzado: 'rose',
};

export const ACCENT_BAR_CLASS: Record<PhaseAccent, string> = {
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  indigo: 'bg-indigo-400',
};

export const ACCENT_SELECTED_RING: Record<PhaseAccent, string> = {
  cyan: 'ring-1 ring-cyan-400/50 border-cyan-500/40',
  emerald: 'ring-1 ring-emerald-400/50 border-emerald-500/40',
  indigo: 'ring-1 ring-indigo-400/50 border-indigo-500/40',
};

export interface TopicNodeProps {
  topic: Topic;
  phaseAccent: PhaseAccent;
  topicProgress: TopicProgress;
  isSelected: boolean;
  isRecommendedNext?: boolean;
  pendingPrerequisites?: Topic[];
  onSelect: (topicId: string) => void;
}

export function TopicNode({
  topic,
  phaseAccent,
  topicProgress,
  isSelected,
  isRecommendedNext = false,
  pendingPrerequisites = [],
  onSelect,
}: TopicNodeProps) {
  const statusMeta = STATUS_META[topicProgress.status];
  const validSubSkillIds = new Set(topic.subSkills.map((skill) => skill.id));
  const completedCount = topicProgress.completedSubSkills.reduce(
    (count, skillId) => (validSubSkillIds.has(skillId) ? count + 1 : count),
    0,
  );
  const totalSubSkills = topic.subSkills.length;
  const subSkillPercent =
    totalSubSkills > 0 ? Math.round((completedCount / totalSubSkills) * 100) : 0;
  const hasNotes = topicProgress.notes.trim().length > 0;
  const studyGuide: TopicStudyGuide | undefined = getStudyGuideByTopicId(
    topic.id,
  );
  const stepLabel = String(topic.stepNumber).padStart(2, '0');
  const visibleTags = topic.tags.slice(0, 3);
  const extraTagCount = Math.max(0, topic.tags.length - visibleTags.length);
  const recommendedLabel =
    topic.stepNumber === 1 && topicProgress.status === 'pending'
      ? 'Empieza aquí'
      : 'Siguiente paso';

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(topic.id);
    }
  };

  return (
    <SpotlightCard
      accent={isRecommendedNext ? 'cyan' : phaseAccent}
      interactive
      role="button"
      tabIndex={0}
      aria-label={`Abrir Paso ${stepLabel}: ${topic.title}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(topic.id)}
      onKeyDown={handleKeyDown}
      className={`group h-full cursor-pointer rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
        isSelected
          ? ACCENT_SELECTED_RING[phaseAccent]
          : isRecommendedNext
            ? 'border-cyan-400/50 ring-1 ring-cyan-400/40 shadow-glow-cyan'
            : ''
      }`}
    >
      <div className="flex h-full flex-col p-4 sm:p-5">
      {/* Cabecera: paso + estado + nota */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex h-6 items-center justify-center rounded-md border px-2 font-mono text-[11px] font-semibold tabular-nums ${
              isRecommendedNext
                ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                : 'border-subtle bg-elevated text-zinc-200'
            }`}
          >
            Paso {stepLabel}
          </span>
          {isRecommendedNext && (
            <Badge variant="cyan" size="sm">
              {recommendedLabel}
            </Badge>
          )}
          <Badge variant={statusMeta.badgeVariant} size="sm">
            {topicProgress.status === 'mastered' ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : topicProgress.status === 'studying' ? (
              <BookOpen className="h-3 w-3" />
            ) : (
              <Circle className="h-2.5 w-2.5" />
            )}
            {statusMeta.label}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5">
          {hasNotes && (
            <span
              title="Tiene notas guardadas"
              aria-label="Tiene notas guardadas"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-amber-500/25 bg-amber-500/10 text-amber-300"
            >
              <StickyNote className="h-3 w-3" />
            </span>
          )}
          <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
        </div>
      </div>

      {/* Título y metadatos */}
      <h4 className="mt-3 text-sm font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-white sm:text-[15px]">
        {topic.title}
      </h4>

      {topic.officialCourse && (
        <p
          title={topic.officialCourse}
          className="mt-1 truncate font-mono text-[11px] text-zinc-500"
        >
          {topic.officialCourse}
        </p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <Badge variant={DIFFICULTY_BADGE_VARIANT[topic.difficulty]} size="sm">
          {topic.difficulty}
        </Badge>
        {topic.semester !== undefined && (
          <Badge variant="indigo" size="sm">
            Sem {topic.semester}
          </Badge>
        )}
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400">
          <Clock className="h-3 w-3 text-zinc-500" />
          {topic.estimatedHours}h
        </span>
        {studyGuide && (
          <span
            title={`Guía de estudio de ${studyGuide.readingMinutes} minutos`}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400/90"
          >
            <BookOpen className="h-3 w-3" />
            {studyGuide.readingMinutes} min
          </span>
        )}
      </div>

      {/* Aviso amigable de prerrequisitos pendientes (no bloqueante) */}
      {pendingPrerequisites.length > 0 &&
        topicProgress.status !== 'mastered' && (
          <p className="mt-2.5 text-[11px] leading-snug text-amber-300/80">
            Conviene ver antes:{' '}
            <span className="font-mono">
              {pendingPrerequisites
                .map((prereq) => `Paso ${String(prereq.stepNumber).padStart(2, '0')}`)
                .join(', ')}
            </span>
          </p>
        )}

      {/* Barra de sub-habilidades */}
      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-zinc-500">Sub-habilidades</span>
          <span className="font-mono text-zinc-300">
            {completedCount}/{totalSubSkills}
          </span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            initial={false}
            animate={{ width: `${subSkillPercent}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`h-full rounded-full ${
              topicProgress.status === 'mastered'
                ? 'bg-emerald-400'
                : ACCENT_BAR_CLASS[phaseAccent]
            }`}
          />
        </div>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-subtle bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
            >
              {tag}
            </span>
          ))}
          {extraTagCount > 0 && (
            <span className="rounded-md border border-subtle bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-500">
              +{extraTagCount}
            </span>
          )}
        </div>
      </div>
      </div>
    </SpotlightCard>
  );
}
