import { forwardRef, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Ban,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
  Save,
  ShieldCheck,
} from 'lucide-react';
import type {
  CapstoneProject,
  Difficulty,
  Phase,
  PhaseAccent,
  ProjectProgress,
} from '../../types';
import { Badge, ProgressRing, SpotlightCard } from '../ui';
import { ProjectRubric } from './ProjectRubric';

export interface ProjectCardProps {
  project: CapstoneProject;
  phase?: Phase;
  progress: ProjectProgress;
  isExpanded: boolean;
  isHighlighted: boolean;
  onToggleExpand: () => void;
  onToggleRubric: (itemId: string) => void;
  onToggleBonus: (itemId: string) => void;
  onChangeUrls: (urls: { repoUrl?: string; liveUrl?: string }) => void;
}

const DIFFICULTY_BADGE: Record<Difficulty, 'emerald' | 'amber' | 'rose'> = {
  Básico: 'emerald',
  Intermedio: 'amber',
  Avanzado: 'rose',
};

const HIGHLIGHT_RING_CLASS: Record<PhaseAccent, string> = {
  cyan: 'ring-2 ring-cyan-400/70 shadow-[0_0_48px_-10px_rgba(6,182,212,0.55)]',
  emerald: 'ring-2 ring-emerald-400/70 shadow-[0_0_48px_-10px_rgba(16,185,129,0.55)]',
  indigo: 'ring-2 ring-indigo-400/70 shadow-[0_0_48px_-10px_rgba(99,102,241,0.55)]',
};

function isSafeHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(
  function ProjectCard(
    {
      project,
      phase,
      progress,
      isExpanded,
      isHighlighted,
      onToggleExpand,
      onToggleRubric,
      onToggleBonus,
      onChangeUrls,
    },
    ref,
  ) {
    const accent: PhaseAccent = phase?.accent ?? 'cyan';
    const completedSet = new Set(progress.completedRubric);
    const rubricCompletedCount = project.rubric.reduce(
      (acc, item) => (completedSet.has(item.id) ? acc + 1 : acc),
      0,
    );
    const percentage =
      project.rubric.length > 0
        ? Math.round((rubricCompletedCount / project.rubric.length) * 100)
        : 0;
    const isCompleted =
      project.rubric.length > 0 && rubricCompletedCount === project.rubric.length;

    const [repoDraft, setRepoDraft] = useState(progress.repoUrl);
    const [liveDraft, setLiveDraft] = useState(progress.liveUrl);
    const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
    const timerRef = useRef<number | null>(null);
    const draftUrlsRef = useRef({
      repoUrl: progress.repoUrl,
      liveUrl: progress.liveUrl,
    });
    const onChangeUrlsRef = useRef(onChangeUrls);
    const lastCommittedRef = useRef({
      repoUrl: progress.repoUrl,
      liveUrl: progress.liveUrl,
    });

    onChangeUrlsRef.current = onChangeUrls;

    useEffect(() => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setRepoDraft(progress.repoUrl);
      setLiveDraft(progress.liveUrl);
      draftUrlsRef.current = {
        repoUrl: progress.repoUrl,
        liveUrl: progress.liveUrl,
      };
      lastCommittedRef.current = {
        repoUrl: progress.repoUrl,
        liveUrl: progress.liveUrl,
      };
    }, [progress.repoUrl, progress.liveUrl]);

    useEffect(() => {
      return () => {
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
          const pending = draftUrlsRef.current;
          if (
            pending.repoUrl !== lastCommittedRef.current.repoUrl ||
            pending.liveUrl !== lastCommittedRef.current.liveUrl
          ) {
            lastCommittedRef.current = { ...pending };
            onChangeUrlsRef.current({ ...pending });
          }
        }
      };
    }, []);

    const scheduleSave = (nextRepo: string, nextLive: string) => {
      draftUrlsRef.current = { repoUrl: nextRepo, liveUrl: nextLive };
      setSaveState('saving');
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        lastCommittedRef.current = { repoUrl: nextRepo, liveUrl: nextLive };
        onChangeUrlsRef.current({ repoUrl: nextRepo, liveUrl: nextLive });
        setSaveState('saved');
        timerRef.current = null;
      }, 280);
    };

    const flushSave = (nextRepo: string, nextLive: string) => {
      draftUrlsRef.current = { repoUrl: nextRepo, liveUrl: nextLive };
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (
        nextRepo !== lastCommittedRef.current.repoUrl ||
        nextLive !== lastCommittedRef.current.liveUrl
      ) {
        lastCommittedRef.current = { repoUrl: nextRepo, liveUrl: nextLive };
        onChangeUrlsRef.current({ repoUrl: nextRepo, liveUrl: nextLive });
        setSaveState('saved');
      }
    };

    const repoTrimmed = repoDraft.trim();
    const liveTrimmed = liveDraft.trim();
    const repoIsSafe = isSafeHttpUrl(repoTrimmed);
    const liveIsSafe = isSafeHttpUrl(liveTrimmed);

    return (
      <div ref={ref} className="scroll-mt-6">
        <SpotlightCard
          accent={accent}
          className={`rounded-2xl transition-all duration-300 ${
            isHighlighted ? HIGHLIGHT_RING_CLASS[accent] : ''
          }`}
        >
          {/* Card Header */}
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button
                type="button"
                onClick={onToggleExpand}
                aria-expanded={isExpanded}
                className="group min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0C]"
              >
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <Badge variant={accent} size="sm">
                    Proyecto {project.number}
                  </Badge>
                  <Badge variant="neutral" size="sm">
                    {project.ldswEquivalent}
                  </Badge>
                  {phase && (
                    <Badge variant={phase.accent} size="sm">
                      <Layers className="mr-1 h-3 w-3" aria-hidden="true" />
                      Fase {phase.number} · {phase.shortTitle}
                    </Badge>
                  )}
                  <Badge variant={DIFFICULTY_BADGE[project.difficulty]} size="sm">
                    {project.difficulty}
                  </Badge>
                  <Badge variant="neutral" size="sm">
                    <Clock className="mr-1 h-3 w-3" aria-hidden="true" />
                    {project.estimatedHours} h
                  </Badge>
                  {isCompleted && (
                    <Badge variant="emerald" size="sm">
                      <CheckCircle2 className="mr-1 h-3 w-3" aria-hidden="true" />
                      Completado
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-bold tracking-tight text-zinc-50 transition-colors group-hover:text-white sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                  {project.tagline}
                </p>
              </button>

              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/[0.06] pt-3 md:justify-end md:border-t-0 md:pt-0">
                <div className="flex items-center gap-3">
                  <ProgressRing
                    percentage={percentage}
                    size={54}
                    strokeWidth={5}
                    accent={isCompleted ? 'emerald' : accent}
                  />
                  <div className="text-left">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                      Rúbrica
                    </p>
                    <p className="font-mono text-sm font-semibold text-zinc-100">
                      {rubricCompletedCount} / {project.rubric.length}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onToggleExpand}
                  aria-expanded={isExpanded}
                  aria-label={isExpanded ? 'Contraer proyecto' : 'Expandir proyecto'}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111115] text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* External quick links when collapsed */}
            {!isExpanded && (repoIsSafe || liveIsSafe) && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                {repoIsSafe && (
                  <a
                    href={repoTrimmed}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-cyan-500/35 hover:text-cyan-200"
                  >
                    <GitBranch className="h-3 w-3" aria-hidden="true" />
                    <span>Repositorio</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {liveIsSafe && (
                  <a
                    href={liveTrimmed}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-emerald-500/35 hover:text-emerald-200"
                  >
                    <Globe className="h-3 w-3" aria-hidden="true" />
                    <span>Demo en vivo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Expandable Details */}
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-white/[0.08]"
              >
                <div className="space-y-6 bg-[#070709]/60 p-5 sm:p-6">
                  {/* Description */}
                  <section className="space-y-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Descripción y alcance
                    </h4>
                    <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                      {project.description}
                    </p>
                  </section>

                  {/* Allowed Stack & Forbidden Shortcuts */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <section className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Stack permitido</span>
                      </div>
                      <ul className="space-y-1.5">
                        {project.allowedStack.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-zinc-200"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {project.forbiddenShortcuts && project.forbiddenShortcuts.length > 0 && (
                      <section className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
                        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                          <Ban className="h-4 w-4" aria-hidden="true" />
                          <span>Atajos prohibidos</span>
                        </div>
                        <ul className="space-y-1.5">
                          {project.forbiddenShortcuts.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-zinc-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400/90"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    )}
                  </div>

                  {/* Rubric + Bonus */}
                  <ProjectRubric
                    rubric={project.rubric}
                    bonusChallenges={project.bonusChallenges}
                    completedRubric={progress.completedRubric}
                    completedBonus={progress.completedBonus}
                    accent={accent}
                    onToggleRubric={onToggleRubric}
                    onToggleBonus={onToggleBonus}
                  />

                  {/* Repository & Live URLs */}
                  <section className="rounded-xl border border-white/[0.08] bg-[#0A0A0C] p-4 sm:p-5">
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-100">
                          Evidencia de entrega
                        </h4>
                        <p className="text-xs text-zinc-500">
                          Guarda tus enlaces de GitHub y demo desplegada.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                        <Save className="h-3 w-3" aria-hidden="true" />
                        {saveState === 'saving'
                          ? 'Guardando...'
                          : saveState === 'saved'
                            ? 'Guardado'
                            : 'Autoguardado activo'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {/* GitHub Repo URL */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor={`repo-url-${project.id}`}
                          className="flex items-center gap-1.5 text-xs font-medium text-zinc-300"
                        >
                          <GitBranch className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                          <span>URL de repositorio GitHub</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id={`repo-url-${project.id}`}
                            type="url"
                            value={repoDraft}
                            onChange={(event) => {
                              const next = event.target.value;
                              setRepoDraft(next);
                              scheduleSave(next, liveDraft);
                            }}
                            onBlur={(event) => flushSave(event.target.value, liveDraft)}
                            placeholder="https://github.com/usuario/mi-proyecto"
                            className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-[#050507] px-3 py-2 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                          />
                          {repoIsSafe && (
                            <a
                              href={repoTrimmed}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Abrir repositorio en una pestaña nueva"
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/35 bg-cyan-500/10 text-cyan-200 transition-colors hover:bg-cyan-500/20"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        {repoTrimmed.length > 0 && !repoIsSafe && (
                          <p className="text-[11px] text-amber-400">
                            Para habilitar el enlace externo, la URL debe iniciar con http:// o https://
                          </p>
                        )}
                      </div>

                      {/* Live Demo URL */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor={`live-url-${project.id}`}
                          className="flex items-center gap-1.5 text-xs font-medium text-zinc-300"
                        >
                          <Globe className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>URL de demo en vivo</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id={`live-url-${project.id}`}
                            type="url"
                            value={liveDraft}
                            onChange={(event) => {
                              const next = event.target.value;
                              setLiveDraft(next);
                              scheduleSave(repoDraft, next);
                            }}
                            onBlur={(event) => flushSave(repoDraft, event.target.value)}
                            placeholder="https://usuario.github.io/mi-proyecto/"
                            className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-[#050507] px-3 py-2 font-mono text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-emerald-400/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                          />
                          {liveIsSafe && (
                            <a
                              href={liveTrimmed}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Abrir demo en vivo en una pestaña nueva"
                              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-200 transition-colors hover:bg-emerald-500/20"
                            >
                              <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        {liveTrimmed.length > 0 && !liveIsSafe && (
                          <p className="text-[11px] text-amber-400">
                            Para habilitar el enlace externo, la URL debe iniciar con http:// o https://
                          </p>
                        )}
                      </div>
                    </div>
                  </section>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </div>
    );
  },
);
