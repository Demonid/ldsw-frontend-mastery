import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListChecks,
  Maximize2,
  Minimize2,
  NotebookPen,
  Save,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { getStudyGuideByTopicId } from '../../data';
import { useBodyScrollLock } from '../../hooks';
import { Badge, CodeBlock } from '../ui';
import type { BadgeVariant } from '../ui';
import type {
  MilestoneEvent,
  Phase,
  StudyResource,
  Topic,
  TopicProgress,
  TopicStatus,
  TopicStudyGuide,
} from '../../types';
import { ACCENT_BAR_CLASS, DIFFICULTY_BADGE_VARIANT } from './TopicNode';

type DrawerTab = 'guide' | 'practice' | 'notes';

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

const RESOURCE_TYPE_META: Record<
  StudyResource['type'],
  { label: string; variant: BadgeVariant }
> = {
  docs: { label: 'Docs', variant: 'cyan' },
  guide: { label: 'Guía', variant: 'emerald' },
  spec: { label: 'Spec', variant: 'indigo' },
  interactive: { label: 'Interactivo', variant: 'amber' },
};

function isSafeExternalUrl(url: string): boolean {
  return url.startsWith('https://') || url.startsWith('http://');
}

function buildNotesTemplate(topic: Topic): string {
  return [
    `# ${topic.title}`,
    '',
    '## Resumen con mis palabras',
    '- ',
    '',
    '## Conceptos clave y ejemplos',
    '- ',
    '',
    '## Dudas o puntos por reforzar',
    '- ',
    '',
    '## Avance del mini-reto / referencias',
    '- ',
  ].join('\n');
}

export interface TopicPrerequisiteItem {
  topic: Topic;
  isMastered: boolean;
}

export interface TopicDrawerProps {
  topic: Topic | null;
  phase: Phase | null;
  topicProgress: TopicProgress | null;
  previousTopic: Topic | null;
  nextTopic: Topic | null;
  prerequisites?: TopicPrerequisiteItem[];
  totalTopicsCount?: number;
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
  prerequisites = [],
  totalTopicsCount = 24,
  onClose,
  onNavigateTopic,
  onSetStatus,
  onToggleSubSkill,
  onSetNotes,
  onMilestones,
}: TopicDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('guide');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>(
    {},
  );
  const [saveStamp, setSaveStamp] = useState<'idle' | 'saved'>('idle');
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const isOpen = Boolean(topic && phase && topicProgress);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    setSaveStamp('idle');
    setRevealedAnswers({});
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [topic?.id]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeTab]);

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

  const handleCompleteAndNext = () => {
    if (!topic || !nextTopic) return;
    const events = onSetStatus(topic.id, 'mastered');
    if (events.length > 0) {
      onMilestones(events);
    }
    onNavigateTopic(nextTopic.id);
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

  const handleInsertTemplate = () => {
    if (!topic) return;
    handleNotesChange(buildNotesTemplate(topic));
  };

  const handleToggleAnswer = (index: number) => {
    setRevealedAnswers((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleScrollToSection = (sectionIndex: number) => {
    if (!topic) return;
    const target = document.getElementById(
      `study-section-${topic.id}-${sectionIndex}`,
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const studyGuide: TopicStudyGuide | undefined = topic
    ? getStudyGuideByTopicId(topic.id)
    : undefined;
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
  const hasNotes = Boolean(topicProgress && topicProgress.notes.trim().length > 0);

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {topic && phase && topicProgress && (
        <motion.div
          key="topic-drawer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-drawer-title"
        >
          {/* Modal de estudio: vista centrada 80% o pantalla completa real */}
          <motion.div
            key="topic-drawer-panel"
            initial={{ opacity: 0, scale: 0.985, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className={`relative z-10 flex flex-col overflow-hidden bg-[#060608] transition-[width,height,border-radius] duration-300 ease-out ${
              isFullscreen
                ? 'h-screen w-screen max-w-none rounded-none border-0'
                : 'h-[92vh] w-[94vw] max-w-[1440px] rounded-2xl border border-white/[0.1] shadow-2xl md:w-[86vw] xl:w-[80vw]'
            }`}
          >
            {/* Cabecera fija */}
            <header className="shrink-0 border-b border-subtle bg-surface/95 px-6 pt-4 backdrop-blur sm:px-8">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-md border border-cyan-500/30 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-cyan-200 tabular-nums">
                      Paso {String(topic.stepNumber).padStart(2, '0')} de{' '}
                      {totalTopicsCount}
                    </span>
                    <Badge variant={phase.accent} size="sm">
                      Fase {phase.number} · {phase.shortTitle}
                    </Badge>
                    {topic.semester !== undefined && (
                      <Badge variant="indigo" size="sm">
                        Semestre {topic.semester}
                      </Badge>
                    )}
                    <Badge
                      variant={DIFFICULTY_BADGE_VARIANT[topic.difficulty]}
                      size="sm"
                    >
                      {topic.difficulty}
                    </Badge>
                    <span className="inline-flex items-center gap-1 rounded-md border border-subtle bg-elevated px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      <Clock className="h-3 w-3 text-zinc-500" />
                      {topic.estimatedHours}h
                    </span>
                    {studyGuide && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                        <BookOpen className="h-3 w-3" />
                        {studyGuide.readingMinutes} min de lectura
                      </span>
                    )}
                  </div>

                  <h2
                    id="topic-drawer-title"
                    className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl"
                  >
                    {topic.title}
                  </h2>
                </div>

                {/* Controles de cabecera: Pantalla completa + Cerrar */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((prev) => !prev)}
                    className="hidden items-center gap-1.5 rounded-lg border border-subtle bg-elevated px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-subtle-hover hover:text-white sm:inline-flex"
                    aria-label={
                      isFullscreen
                        ? 'Cambiar a vista 80%'
                        : 'Expandir a pantalla completa'
                    }
                  >
                    {isFullscreen ? (
                      <>
                        <Minimize2 className="h-3.5 w-3.5" />
                        <span>Vista 80%</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Pantalla completa</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar panel del tema"
                    className="rounded-lg border border-subtle bg-elevated p-2 text-zinc-400 transition-colors hover:border-subtle-hover hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Selector de estado + Pestañas */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* 3 Pestañas animadas */}
                <nav
                  aria-label="Secciones del tema"
                  className="-mb-px flex items-center gap-1 overflow-x-auto"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'guide'}
                    onClick={() => setActiveTab('guide')}
                    className={`relative inline-flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                      activeTab === 'guide'
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Guía de Estudio</span>
                    {activeTab === 'guide' && (
                      <motion.span
                        layoutId="drawerStudyTab"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-cyan-400"
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'practice'}
                    onClick={() => setActiveTab('practice')}
                    className={`relative inline-flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                      activeTab === 'practice'
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <ListChecks className="h-4 w-4" />
                    <span>Práctica y Checklist</span>
                    <span className="rounded-md border border-subtle bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-zinc-300 tabular-nums">
                      {completedSubSkills.length}/{totalSubSkills}
                    </span>
                    {activeTab === 'practice' && (
                      <motion.span
                        layoutId="drawerStudyTab"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-emerald-400"
                      />
                    )}
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'notes'}
                    onClick={() => setActiveTab('notes')}
                    className={`relative inline-flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                      activeTab === 'notes'
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <NotebookPen className="h-4 w-4" />
                    <span>Mis Notas</span>
                    {hasNotes && (
                      <span
                        title="Tiene notas guardadas"
                        aria-label="Tiene notas guardadas"
                        className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
                      />
                    )}
                    {activeTab === 'notes' && (
                      <motion.span
                        layoutId="drawerStudyTab"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-indigo-400"
                      />
                    )}
                  </button>
                </nav>

                {/* Selector de estado compacto en cabecera */}
                <div
                  className="mb-2.5 grid shrink-0 grid-cols-3 gap-1 rounded-xl border border-subtle bg-[#0a0a0d] p-1 sm:mb-2"
                  role="group"
                  aria-label="Estado de dominio del tema"
                >
                  {STATUS_OPTIONS.map((option) => {
                    const isActive = topicProgress.status === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleStatusChange(option.value)}
                        className={`relative rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 ${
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
              </div>
            </header>

            {/* Cuerpo desplazable del workspace */}
            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-6 py-6 sm:px-8"
            >
              <div
                className={`mx-auto w-full ${
                  isFullscreen ? 'max-w-5xl' : 'max-w-4xl'
                }`}
              >
                <AnimatePresence mode="wait">
                  {activeTab === 'guide' && (
                    <motion.div
                      key={`tab-guide-${topic.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-8 pb-6"
                    >
                      {/* En palabras simples + Piénsalo así (arriba de todo) */}
                      {studyGuide &&
                        (studyGuide.simpleExplanation ||
                          studyGuide.realLifeAnalogy) && (
                          <section className="rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/[0.08] via-[#0b1014] to-emerald-500/[0.06] p-5 sm:p-6">
                            {studyGuide.simpleExplanation && (
                              <div>
                                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                                  <BookOpen className="h-3.5 w-3.5" />
                                  En palabras simples
                                </div>
                                <p className="mt-2.5 text-[15.5px] leading-7 text-zinc-100">
                                  {studyGuide.simpleExplanation}
                                </p>
                              </div>
                            )}

                            {studyGuide.realLifeAnalogy && (
                              <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-4">
                                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                                  <Lightbulb className="h-3.5 w-3.5" />
                                  Piénsalo así
                                </div>
                                <p className="mt-1.5 text-[14.5px] leading-6 text-zinc-200">
                                  {studyGuide.realLifeAnalogy}
                                </p>
                              </div>
                            )}
                          </section>
                        )}

                      {/* Chips de prerrequisitos (clickeables para navegar) */}
                      {prerequisites.length > 0 && (
                        <section className="rounded-2xl border border-subtle bg-[#0a0a0d] px-5 py-4">
                          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                            Antes de este tema conviene ver:
                          </div>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {prerequisites.map((prereq) => (
                              <button
                                key={prereq.topic.id}
                                type="button"
                                onClick={() => onNavigateTopic(prereq.topic.id)}
                                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                                  prereq.isMastered
                                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                                    : 'border-subtle bg-elevated text-zinc-200 hover:border-cyan-500/35 hover:text-white'
                                }`}
                              >
                                {prereq.isMastered && (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                )}
                                <span className="font-mono text-[11px] opacity-80">
                                  Paso{' '}
                                  {String(prereq.topic.stepNumber).padStart(
                                    2,
                                    '0',
                                  )}
                                </span>
                                <span className="opacity-50">·</span>
                                <span className="max-w-[240px] truncate">
                                  {prereq.topic.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        </section>
                      )}

                      {/* Resumen + Tags */}
                      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                            Resumen ejecutivo
                          </span>
                          {studyGuide && (
                            <Badge variant="cyan" size="sm">
                              <Clock className="h-3 w-3" />
                              {studyGuide.readingMinutes} min de lectura
                            </Badge>
                          )}
                        </div>
                        <p className="mt-3 text-[15px] leading-7 text-zinc-200">
                          {topic.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {topic.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-subtle bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </section>

                      {/* Conexión LDSW + Contexto en la industria (2 columnas en desktop) */}
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <section className="flex flex-col rounded-2xl border border-cyan-500/20 bg-cyan-500/[0.04] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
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
                            <div className="mt-3 space-y-1.5 rounded-xl border border-cyan-500/15 bg-black/30 px-3.5 py-2.5 text-xs">
                              {topic.officialCourse && (
                                <div>
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/75">
                                    Materia oficial:{' '}
                                  </span>
                                  <span className="text-zinc-200">
                                    {topic.officialCourse}
                                  </span>
                                </div>
                              )}
                              {topic.formationArea && (
                                <div>
                                  <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/75">
                                    Área de formación:{' '}
                                  </span>
                                  <span className="text-zinc-300">
                                    {topic.formationArea}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          <p className="mt-3 text-[14px] leading-6 text-zinc-300">
                            {topic.ldswConnection}
                          </p>
                        </section>

                        <section className="flex flex-col rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.04] p-5">
                          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300">
                            <Briefcase className="h-4 w-4" />
                            Contexto en la industria
                          </div>
                          <p className="mt-3 text-[14px] leading-6 text-zinc-300">
                            {topic.industryContext}
                          </p>
                        </section>
                      </div>

                      {studyGuide ? (
                        <>
                          {/* Índice rápido clickable */}
                          {studyGuide.sections.length > 0 && (
                            <nav
                              aria-label="Índice de la guía de estudio"
                              className="rounded-2xl border border-subtle bg-[#0a0a0d] p-5"
                            >
                              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                                <BookMarked className="h-3.5 w-3.5 text-cyan-400" />
                                Contenido de esta guía
                              </div>
                              <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {studyGuide.sections.map((section, index) => (
                                  <li key={`${topic.id}-toc-${index}`}>
                                    <button
                                      type="button"
                                      onClick={() => handleScrollToSection(index)}
                                      className="flex w-full items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-left text-sm text-zinc-300 transition-colors hover:border-subtle hover:bg-white/[0.03] hover:text-white"
                                    >
                                      <span className="font-mono text-[11px] text-cyan-400/90 tabular-nums">
                                        {String(index + 1).padStart(2, '0')}
                                      </span>
                                      <span className="line-clamp-1">
                                        {section.heading}
                                      </span>
                                    </button>
                                  </li>
                                ))}
                              </ol>
                            </nav>
                          )}

                          {/* Secciones numeradas */}
                          <div className="space-y-8">
                            {studyGuide.sections.map((section, index) => {
                              const paragraphs = section.body
                                .split(/\n{2,}/)
                                .map((p) => p.trim())
                                .filter((p) => p.length > 0);

                              return (
                                <section
                                  key={`${topic.id}-section-${index}`}
                                  id={`study-section-${topic.id}-${index}`}
                                  className="scroll-mt-6 rounded-2xl border border-subtle bg-surface p-5 sm:p-7"
                                >
                                  <div className="flex items-baseline gap-3">
                                    <span className="inline-flex h-7 min-w-[32px] shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2 font-mono text-xs font-semibold text-cyan-300 tabular-nums">
                                      {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                                      {section.heading}
                                    </h3>
                                  </div>

                                  <div className="mt-4 space-y-4">
                                    {paragraphs.map((paragraph, pIndex) => (
                                      <p
                                        key={pIndex}
                                        className="text-[15px] leading-7 text-zinc-200"
                                      >
                                        {paragraph}
                                      </p>
                                    ))}
                                  </div>

                                  {section.keyPoints &&
                                    section.keyPoints.length > 0 && (
                                      <div className="mt-5 rounded-xl border border-subtle bg-[#0d0d11] p-4 sm:p-5">
                                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300/90">
                                          <Lightbulb className="h-3.5 w-3.5" />
                                          Puntos clave
                                        </div>
                                        <ul className="mt-3 space-y-2.5">
                                          {section.keyPoints.map(
                                            (point, pointIdx) => (
                                              <li
                                                key={pointIdx}
                                                className="flex items-start gap-2.5 text-[14.5px] leading-6 text-zinc-200"
                                              >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                                                <span>{point}</span>
                                              </li>
                                            ),
                                          )}
                                        </ul>
                                      </div>
                                    )}

                                  {section.codeExample && (
                                    <div className="mt-5">
                                      <CodeBlock
                                        title={section.codeExample.title}
                                        language={section.codeExample.language}
                                        code={section.codeExample.code}
                                        maxHeightClass="max-h-[460px]"
                                      />
                                    </div>
                                  )}
                                </section>
                              );
                            })}
                          </div>

                          {/* Errores comunes y cómo evitarlos */}
                          {studyGuide.commonMistakes.length > 0 && (
                            <section className="space-y-4">
                              <div className="flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4 text-amber-400" />
                                <h3 className="text-lg font-semibold tracking-tight text-white">
                                  Errores comunes y cómo evitarlos
                                </h3>
                              </div>

                              <div className="grid grid-cols-1 gap-3.5">
                                {studyGuide.commonMistakes.map((item, idx) => (
                                  <div
                                    key={`${topic.id}-mistake-${idx}`}
                                    className="grid grid-cols-1 overflow-hidden rounded-2xl border border-subtle bg-surface md:grid-cols-2"
                                  >
                                    <div className="border-b border-subtle bg-rose-500/[0.04] p-4 sm:p-5 md:border-b-0 md:border-r">
                                      <span className="font-mono text-[10px] uppercase tracking-wider text-rose-300">
                                        Error frecuente
                                      </span>
                                      <p className="mt-2 text-[14.5px] leading-6 text-zinc-200">
                                        {item.mistake}
                                      </p>
                                    </div>
                                    <div className="bg-emerald-500/[0.04] p-4 sm:p-5">
                                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                                        Solución recomendada
                                      </span>
                                      <p className="mt-2 text-[14.5px] leading-6 text-zinc-200">
                                        {item.fix}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>
                          )}

                          {/* Glosario clave */}
                          {studyGuide.keyTerms.length > 0 && (
                            <section className="space-y-4">
                              <div className="flex items-center gap-2">
                                <BookMarked className="h-4 w-4 text-indigo-400" />
                                <h3 className="text-lg font-semibold tracking-tight text-white">
                                  Glosario clave
                                </h3>
                              </div>

                              <dl className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                                {studyGuide.keyTerms.map((entry, idx) => (
                                  <div
                                    key={`${topic.id}-term-${idx}`}
                                    className="rounded-2xl border border-subtle bg-surface p-4 sm:p-5"
                                  >
                                    <dt className="font-mono text-sm font-semibold text-cyan-300">
                                      {entry.term}
                                    </dt>
                                    <dd className="mt-1.5 text-[14px] leading-6 text-zinc-300">
                                      {entry.definition}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </section>
                          )}

                          {/* Recursos recomendados */}
                          {studyGuide.resources.length > 0 && (
                            <section className="space-y-4">
                              <div className="flex items-center gap-2">
                                <ExternalLink className="h-4 w-4 text-cyan-400" />
                                <h3 className="text-lg font-semibold tracking-tight text-white">
                                  Recursos recomendados
                                </h3>
                              </div>

                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {studyGuide.resources.map((resource, idx) => {
                                  const typeMeta =
                                    RESOURCE_TYPE_META[resource.type];
                                  if (!isSafeExternalUrl(resource.url)) {
                                    return null;
                                  }
                                  return (
                                    <a
                                      key={`${topic.id}-res-${idx}`}
                                      href={resource.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="group flex items-center justify-between gap-3 rounded-xl border border-subtle bg-surface p-4 transition-colors hover:border-cyan-500/35 hover:bg-elevated"
                                    >
                                      <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                          <Badge
                                            variant={typeMeta.variant}
                                            size="sm"
                                          >
                                            {typeMeta.label}
                                          </Badge>
                                        </div>
                                        <div className="mt-2 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                                          {resource.title}
                                        </div>
                                      </div>
                                      <ExternalLink className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-cyan-300" />
                                    </a>
                                  );
                                })}
                              </div>
                            </section>
                          )}

                          {/* CTA para pasar a práctica */}
                          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5 sm:flex-row sm:items-center">
                            <div>
                              <h4 className="text-sm font-semibold text-white">
                                ¿Terminaste la lectura?
                              </h4>
                              <p className="mt-0.5 text-xs text-zinc-400">
                                Verifica tus sub-habilidades, revisa el mini-reto
                                y pon a prueba tu dominio con las flashcards de
                                autoevaluación.
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveTab('practice')}
                              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25 hover:text-white"
                            >
                              <ClipboardCheck className="h-4 w-4" />
                              Ir a Práctica y Checklist
                            </button>
                          </div>
                        </>
                      ) : (
                        <section className="rounded-2xl border border-dashed border-subtle bg-surface px-6 py-10 text-center">
                          <BookOpen className="mx-auto h-6 w-6 text-zinc-500" />
                          <p className="mt-3 text-sm text-zinc-300">
                            La guía extendida de este tema aún no está disponible.
                            Puedes continuar con la pestaña de Práctica y
                            Checklist o registrar tus apuntes en Mis Notas.
                          </p>
                        </section>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'practice' && (
                    <motion.div
                      key={`tab-practice-${topic.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-8 pb-6"
                    >
                      {/* Sub-habilidades verificables */}
                      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="text-lg font-semibold tracking-tight text-white">
                              Sub-habilidades verificables
                            </h3>
                            <p className="mt-1 text-sm text-zinc-400">
                              Marca cada competencia cuando puedas demostrarla en
                              código o explicarla con claridad.
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {topicProgress.status === 'mastered' && (
                              <Badge variant="emerald" size="sm">
                                <CheckCircle2 className="h-3 w-3" />
                                Dominado
                              </Badge>
                            )}
                            <span className="font-mono text-sm font-semibold text-zinc-200 tabular-nums">
                              {completedSubSkills.length}/{totalSubSkills} (
                              {subSkillPercent}%)
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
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

                        <ul className="mt-5 space-y-2.5">
                          {topic.subSkills.map((skill) => {
                            const isChecked = completedSubSkills.includes(
                              skill.id,
                            );
                            return (
                              <li key={skill.id}>
                                <label
                                  className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                                    isChecked
                                      ? 'border-emerald-500/30 bg-emerald-500/[0.06]'
                                      : 'border-subtle bg-[#0a0a0d] hover:border-subtle-hover'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() =>
                                      handleSubSkillToggle(skill.id)
                                    }
                                    className="sr-only"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                      isChecked
                                        ? 'border-emerald-400 bg-emerald-500 text-black'
                                        : 'border-zinc-600 bg-elevated'
                                    }`}
                                  >
                                    {isChecked && (
                                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                                    )}
                                  </span>
                                  <span
                                    className={`text-[14.5px] leading-6 ${
                                      isChecked
                                        ? 'text-zinc-100'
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
                      <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.04] p-5 sm:p-6">
                        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                          <Sparkles className="h-4 w-4" />
                          Mini-reto práctico
                        </div>
                        <h3 className="mt-2.5 text-lg font-semibold text-white">
                          {topic.miniChallenge.title}
                        </h3>
                        <p className="mt-2 text-[15px] leading-7 text-zinc-200">
                          {topic.miniChallenge.description}
                        </p>

                        <div className="mt-5 border-t border-emerald-500/15 pt-4">
                          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300/85">
                            <Target className="h-3.5 w-3.5" />
                            Criterios de aceptación
                          </div>
                          <ul className="mt-3 space-y-2.5">
                            {topic.miniChallenge.acceptanceCriteria.map(
                              (criterion, index) => (
                                <li
                                  key={`${topic.id}-criteria-${index}`}
                                  className="flex items-start gap-2.5 text-[14px] leading-6 text-zinc-200"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                                  <span>{criterion}</span>
                                </li>
                              ),
                            )}
                          </ul>
                        </div>
                      </section>

                      {/* Autoevaluación interactiva (flashcards) */}
                      {studyGuide && studyGuide.selfCheck.length > 0 && (
                        <section className="space-y-4">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <HelpCircle className="h-4 w-4 text-cyan-400" />
                              <h3 className="text-lg font-semibold tracking-tight text-white">
                                Autoevaluación interactiva
                              </h3>
                            </div>
                            <span className="font-mono text-xs text-zinc-500">
                              {studyGuide.selfCheck.length} flashcards
                            </span>
                          </div>

                          <div className="space-y-3">
                            {studyGuide.selfCheck.map((item, idx) => {
                              const isRevealed = Boolean(revealedAnswers[idx]);
                              return (
                                <div
                                  key={`${topic.id}-selfcheck-${idx}`}
                                  className="overflow-hidden rounded-2xl border border-subtle bg-surface"
                                >
                                  <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0 flex-1">
                                      <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                                        Pregunta {String(idx + 1).padStart(2, '0')}
                                      </span>
                                      <p className="mt-1.5 text-[15px] font-medium leading-6 text-zinc-100">
                                        {item.question}
                                      </p>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => handleToggleAnswer(idx)}
                                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                                        isRevealed
                                          ? 'border-cyan-500/35 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
                                          : 'border-subtle bg-elevated text-zinc-200 hover:border-subtle-hover hover:text-white'
                                      }`}
                                    >
                                      {isRevealed ? (
                                        <>
                                          <EyeOff className="h-3.5 w-3.5" />
                                          Ocultar respuesta
                                        </>
                                      ) : (
                                        <>
                                          <Eye className="h-3.5 w-3.5" />
                                          Revelar respuesta
                                        </>
                                      )}
                                    </button>
                                  </div>

                                  <AnimatePresence initial={false}>
                                    {isRevealed && (
                                      <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{
                                          duration: 0.25,
                                          ease: 'easeOut',
                                        }}
                                        className="overflow-hidden"
                                      >
                                        <div className="border-t border-cyan-500/15 bg-cyan-500/[0.04] px-5 py-4">
                                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                                            Respuesta técnica
                                          </span>
                                          <p className="mt-1.5 text-[14.5px] leading-7 text-zinc-200">
                                            {item.answer}
                                          </p>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'notes' && (
                    <motion.div
                      key={`tab-notes-${topic.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 pb-6"
                    >
                      <section className="rounded-2xl border border-subtle bg-surface p-5 sm:p-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <label
                              htmlFor="topic-personal-notes"
                              className="text-lg font-semibold tracking-tight text-white"
                            >
                              Mis Notas Personales
                            </label>
                            <p className="mt-0.5 text-sm text-zinc-400">
                              Tus apuntes se guardan localmente en este navegador
                              mientras escribes.
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {!hasNotes && (
                              <button
                                type="button"
                                onClick={handleInsertTemplate}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/15 px-3 py-1.5 text-xs font-medium text-indigo-200 transition-colors hover:bg-indigo-500/25 hover:text-white"
                              >
                                <FilePlus2 className="h-3.5 w-3.5" />
                                Insertar plantilla de apuntes
                              </button>
                            )}
                            <span
                              className={`inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors ${
                                saveStamp === 'saved'
                                  ? 'text-emerald-400'
                                  : 'text-zinc-500'
                              }`}
                            >
                              <Save className="h-3.5 w-3.5" />
                              Guardado automáticamente
                            </span>
                          </div>
                        </div>

                        <textarea
                          id="topic-personal-notes"
                          rows={14}
                          value={topicProgress.notes}
                          onChange={(event) =>
                            handleNotesChange(event.target.value)
                          }
                          placeholder="Escribe aquí tus apuntes, resúmenes propios, dudas, comandos útiles o snippets clave de este tema..."
                          className="mt-4 w-full resize-y rounded-xl border border-subtle bg-[#0a0a0d] p-4 font-mono text-[13.5px] leading-7 text-zinc-100 placeholder:font-sans placeholder:text-zinc-500 transition-colors focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
                        />

                        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                          <span>Markdown libre soportado visualmente</span>
                          <span>
                            {topicProgress.notes.length.toLocaleString('es-MX')}{' '}
                            caracteres
                          </span>
                        </div>
                      </section>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer fijo con navegación anterior / siguiente */}
            <footer className="shrink-0 border-t border-subtle bg-surface/95 px-6 py-3.5 backdrop-blur sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  disabled={!previousTopic}
                  onClick={() =>
                    previousTopic && onNavigateTopic(previousTopic.id)
                  }
                  className="inline-flex min-w-0 max-w-[44%] items-center gap-2 rounded-xl border border-subtle bg-elevated px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-subtle-hover hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:max-w-[30%]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {previousTopic
                      ? `Paso ${String(previousTopic.stepNumber).padStart(2, '0')} · ${previousTopic.title}`
                      : 'Anterior'}
                  </span>
                </button>

                {topicProgress.status !== 'mastered' && nextTopic && (
                  <button
                    type="button"
                    onClick={handleCompleteAndNext}
                    className="order-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/30 hover:text-white sm:order-none sm:w-auto"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span>
                      Marcar aprendido y pasar al Paso{' '}
                      {String(nextTopic.stepNumber).padStart(2, '0')} →
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={!nextTopic}
                  onClick={() => nextTopic && onNavigateTopic(nextTopic.id)}
                  className="inline-flex min-w-0 max-w-[44%] items-center gap-2 rounded-xl border border-subtle bg-elevated px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-subtle-hover hover:text-white disabled:cursor-not-allowed disabled:opacity-35 sm:max-w-[30%]"
                >
                  <span className="truncate">
                    {nextTopic
                      ? `Paso ${String(nextTopic.stepNumber).padStart(2, '0')} · ${nextTopic.title}`
                      : 'Siguiente'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
