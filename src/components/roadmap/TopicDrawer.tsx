import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  GraduationCap,
  Save,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { Badge } from '../ui';
import type {
  MilestoneEvent,
  Phase,
  Topic,
  TopicProgress,
  TopicStatus,
} from '../../types';
import {
  ACCENT_BAR_CLASS,
  DIFFICULTY_BADGE_VARIANT,
} from './TopicNode';

const STATUS_OPTIONS: ReadonlyArray<{
  value: TopicStatus;
  label: string;
  activeBg: string;
}> = [
  {
    value: 'pending',
    label: 'Pendiente',
    activeBg: 'border-zinc-500/40 bg-zinc-800/80',
  },
  {
    value: 'studying',
    label: 'Estudiando',
    activeBg: 'border-cyan-500/40 bg-cyan-500/20',
  },
  {
    value: 'mastered',
    label: 'Dominado',
    activeBg: 'border-emerald-500/40 bg-emerald-500/20',
  },
];

export interface TopicDrawerProps {
  topic: Topic | null;
  phase: Phase | null;
  topicProgress: TopicProgress | null;
  previousTopic: Topic | null;
  nextTopic: Topic | null;
  onClose: () => void;
  onNavigateTopic: (topicId: string) => void;
  onSetStatus: (topicId: string, status: TopicStatus) => MilestoneEvent[];
  onToggleSubSkill: (topicId: string, subSkillId: string) => MilestoneEvent[];
  onSetNotes: (topicId: string, notes: string) => void;
  onMilestones: (events: MilestoneEvent[]) => void;
}

export function TopicDrawer({
  topic,
  phase,
  topicProgress,
  previousTopic,
  nextTopic,
  onClose,
  onNavigateTopic,
  onSetStatus,
  onToggleSubSkill,
  onSetNotes,
  onMilestones,
}: TopicDrawerProps) {
  const [saveStamp, setSaveStamp] = useState<'idle' | 'saved'>('idle');
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!topic) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [topic, onClose]);

  useEffect(() => {
    setSaveStamp('idle');
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  useEffect(() => {
    if (saveStamp !== 'saved') {
      return;
    }
    const timer = window.setTimeout(() => setSaveStamp('idle'), 1600);
    return () => window.clearTimeout(timer);
  }, [saveStamp]);

  const handleStatusChange = (status: TopicStatus) => {
    if (!topic) return;
    const events = onSetStatus(topic.id, status);
    if (events.length > 0) {
      onMilestones(events);
    }
  };

  const handleSubSkillToggle = (subSkillId: string) => {
    if (!topic) return;
    const events = onToggleSubSkill(topic.id, subSkillId);
    if (events.length > 0) {
      onMilestones(events);
    }
  };

  const handleNotesChange = (value: string) => {
    if (!topic) return;
    onSetNotes(topic.id, value);
    setSaveStamp('saved');
  };

  const validSubSkillIds = new Set(
    topic ? topic.subSkills.map((skill) => skill.id) : [],
  );
  const completedSubSkills = topicProgress
    ? topicProgress.completedSubSkills.filter((id) => validSubSkillIds.has(id))
    : [];
  const totalSubSkills = topic ? topic.subSkills.length : 0;
  const subSkillPercent =
    totalSubSkills > 0
      ? Math.round((completedSubSkills.length / totalSubSkills) * 100)
      : 0;

  return (
    <AnimatePresence>
      {topic && phase && topicProgress && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Panel lateral */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-subtle bg-[#070709] shadow-2xl"
          >
            {/* Cabecera fija */}
            <header className="shrink-0 border-b border-subtle bg-surface/95 px-5 py-4 backdrop-blur sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={phase.accent} size="sm">
                      Fase {phase.number} · {phase.shortTitle}
                    </Badge>
                    {topic.semester !== undefined && (
                      <Badge variant="indigo" size="sm">
                        Semestre {topic.semester}
                      </Badge>
                    )}
                    <span className="font-mono text-[11px] text-zinc-400">
                      Tema {String(topic.order).padStart(2, '0')}
                    </span>
                  </div>
                  <h2
                    id="topic-drawer-title"
                    className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl"
                  >
                    {topic.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar panel del tema"
                  className="shrink-0 rounded-lg border border-subtle bg-elevated p-2 text-zinc-400 transition-colors hover:border-subtle-hover hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge
                  variant={DIFFICULTY_BADGE_VARIANT[topic.difficulty]}
                  size="sm"
                >
                  {topic.difficulty}
                </Badge>
                <span className="inline-flex items-center gap-1 rounded-md border border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  <Clock className="h-3 w-3 text-zinc-500" />
                  {topic.estimatedHours}h estimadas
                </span>
                {topic.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-subtle bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            {/* Contenido desplazable */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-6"
            >
              <div className="space-y-6">
                {/* Selector de estado */}
                <section aria-label="Estado del tema">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Estado de dominio
                    </span>
                    {topicProgress.status === 'mastered' && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Tema completado
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-subtle bg-surface p-1">
                    {STATUS_OPTIONS.map((option) => {
                      const isActive = topicProgress.status === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => handleStatusChange(option.value)}
                          className={`relative rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                            isActive
                              ? 'text-white'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="drawerTopicStatus"
                              transition={{
                                type: 'spring',
                                stiffness: 420,
                                damping: 32,
                              }}
                              className={`absolute inset-0 rounded-lg border ${option.activeBg}`}
                            />
                          )}
                          <span className="relative z-10">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Resumen del concepto */}
                <section>
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Concepto clave
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {topic.summary}
                  </p>
                </section>

                {/* Conexión LDSW + Contexto Industria */}
                <div className="grid grid-cols-1 gap-3">
                  <section className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.04] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                        <GraduationCap className="h-4 w-4" />
                        Conexión con LDSW UDG
                      </div>
                      {topic.semester !== undefined && (
                        <Badge variant="cyan" size="sm">
                          Semestre {topic.semester}
                        </Badge>
                      )}
                    </div>

                    {(topic.officialCourse || topic.formationArea) && (
                      <div className="mt-2.5 flex flex-col gap-1 rounded-lg border border-cyan-500/15 bg-black/25 px-3 py-2 text-[11px]">
                        {topic.officialCourse && (
                          <div>
                            <span className="font-mono uppercase tracking-wider text-cyan-300/70">
                              Materia oficial:{' '}
                            </span>
                            <span className="text-zinc-200">
                              {topic.officialCourse}
                            </span>
                          </div>
                        )}
                        {topic.formationArea && (
                          <div>
                            <span className="font-mono uppercase tracking-wider text-cyan-300/70">
                              Área de formación:{' '}
                            </span>
                            <span className="text-zinc-300">
                              {topic.formationArea}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                      {topic.ldswConnection}
                    </p>
                  </section>

                  <section className="rounded-xl border border-indigo-500/20 bg-indigo-500/[0.04] p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-indigo-300">
                      <Briefcase className="h-4 w-4" />
                      Contexto en la industria
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-[13px]">
                      {topic.industryContext}
                    </p>
                  </section>
                </div>

                {/* Checklist de sub-habilidades */}
                <section>
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Sub-habilidades verificables
                    </h3>
                    <span className="font-mono text-xs text-zinc-300">
                      {completedSubSkills.length}/{totalSubSkills} ({subSkillPercent}%)
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${subSkillPercent}%` }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        subSkillPercent === 100
                          ? 'bg-emerald-400'
                          : ACCENT_BAR_CLASS[phase.accent]
                      }`}
                    />
                  </div>

                  <ul className="mt-3 space-y-2">
                    {topic.subSkills.map((skill) => {
                      const isChecked = completedSubSkills.includes(skill.id);
                      return (
                        <li key={skill.id}>
                          <label
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
                              isChecked
                                ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                                : 'border-subtle bg-surface hover:border-subtle-hover'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleSubSkillToggle(skill.id)}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                isChecked
                                  ? 'border-emerald-400 bg-emerald-500 text-black'
                                  : 'border-zinc-600 bg-elevated'
                              }`}
                            >
                              {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <span
                              className={`text-[13px] leading-relaxed ${
                                isChecked
                                  ? 'text-zinc-200'
                                  : 'text-zinc-300'
                              }`}
                            >
                              {skill.label}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* Mini-reto práctico */}
                <section className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                    <Sparkles className="h-4 w-4" />
                    Mini-reto práctico
                  </div>
                  <h4 className="mt-2 text-sm font-semibold text-white">
                    {topic.miniChallenge.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-300">
                    {topic.miniChallenge.description}
                  </p>
                  <div className="mt-3 border-t border-emerald-500/15 pt-3">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300/80">
                      <Target className="h-3 w-3" />
                      Criterios de aceptación
                    </div>
                    <ul className="mt-2 space-y-1.5">
                      {topic.miniChallenge.acceptanceCriteria.map(
                        (criterion, index) => (
                          <li
                            key={`${topic.id}-criteria-${index}`}
                            className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80" />
                            <span>{criterion}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </section>

                {/* Notas personales */}
                <section>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                      htmlFor="topic-personal-notes"
                      className="font-mono text-[11px] uppercase tracking-wider text-zinc-500"
                    >
                      Notas personales
                    </label>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] transition-colors ${
                        saveStamp === 'saved'
                          ? 'text-emerald-400'
                          : 'text-zinc-500'
                      }`}
                    >
                      <Save className="h-3 w-3" />
                      Guardado automáticamente
                    </span>
                  </div>
                  <textarea
                    id="topic-personal-notes"
                    rows={5}
                    value={topicProgress.notes}
                    onChange={(event) => handleNotesChange(event.target.value)}
                    placeholder="Escribe aquí tus apuntes, dudas, enlaces útiles o snippets clave de este tema..."
                    className="w-full resize-y rounded-xl border border-subtle bg-elevated p-3.5 text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
                  />
                </section>
              </div>
            </div>

            {/* Footer con navegación anterior / siguiente */}
            <footer className="shrink-0 border-t border-subtle bg-surface/95 px-5 py-3.5 backdrop-blur sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={!previousTopic}
                  onClick={() =>
                    previousTopic && onNavigateTopic(previousTopic.id)
                  }
                  className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-subtle bg-elevated px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-subtle-hover hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Tema anterior</span>
                </button>

                <button
                  type="button"
                  disabled={!nextTopic}
                  onClick={() => nextTopic && onNavigateTopic(nextTopic.id)}
                  className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-subtle bg-elevated px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-subtle-hover hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span className="truncate">Siguiente tema</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
