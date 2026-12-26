import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronsDownUp, ChevronsUpDown, FolderKanban, Sparkles, Trophy } from 'lucide-react';
import type { UseProgressResult } from '../hooks/useProgress';
import type { CapstoneProject, MilestoneEvent, Phase } from '../types';
import { ProjectCard } from '../components/projects';
import { Badge, ProgressRing, SpotlightCard } from '../components/ui';

export interface ProjectsViewProps {
  projects: CapstoneProject[];
  phases: Phase[];
  progress: UseProgressResult;
  highlightedProjectId: string | null;
  onClearHighlight: () => void;
  onMilestones: (events: MilestoneEvent[]) => void;
}

export function ProjectsView({
  projects,
  phases,
  progress,
  highlightedProjectId,
  onClearHighlight,
  onMilestones,
}: ProjectsViewProps) {
  const sortedProjects = useMemo(
    () => [...projects].sort((a, b) => a.number - b.number),
    [projects],
  );

  const phaseLookup = useMemo(() => {
    const map = new Map<string, Phase>();
    for (const phase of phases) {
      map.set(phase.id, phase);
    }
    return map;
  }, [phases]);

  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => {
    const firstIncomplete = sortedProjects.find((project) => {
      const projProgress = progress.getProjectProgress(project.id);
      const completedSet = new Set(projProgress.completedRubric);
      return (
        project.rubric.length === 0 ||
        !project.rubric.every((item) => completedSet.has(item.id))
      );
    });
    const initialId = firstIncomplete?.id ?? sortedProjects[0]?.id;
    return initialId ? new Set([initialId]) : new Set();
  });

  const [activeHighlightId, setActiveHighlightId] = useState<string | null>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!highlightedProjectId) {
      return;
    }

    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(highlightedProjectId);
      return next;
    });
    setActiveHighlightId(highlightedProjectId);

    const scrollFrame = window.requestAnimationFrame(() => {
      const el = cardRefs.current.get(highlightedProjectId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setActiveHighlightId(null);
      highlightTimerRef.current = null;
    }, 2800);

    onClearHighlight();

    return () => {
      window.cancelAnimationFrame(scrollFrame);
    };
  }, [highlightedProjectId, onClearHighlight]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const summary = useMemo(() => {
    let completedProjects = 0;
    let fulfilledRubric = 0;
    let totalRubric = 0;
    let fulfilledBonus = 0;
    let totalBonus = 0;

    for (const project of sortedProjects) {
      const projProgress = progress.getProjectProgress(project.id);
      const rubricSet = new Set(projProgress.completedRubric);
      const bonusSet = new Set(projProgress.completedBonus);

      const doneRubric = project.rubric.reduce(
        (acc, item) => (rubricSet.has(item.id) ? acc + 1 : acc),
        0,
      );
      const doneBonus = project.bonusChallenges.reduce(
        (acc, item) => (bonusSet.has(item.id) ? acc + 1 : acc),
        0,
      );

      totalRubric += project.rubric.length;
      fulfilledRubric += doneRubric;
      totalBonus += project.bonusChallenges.length;
      fulfilledBonus += doneBonus;

      if (project.rubric.length > 0 && doneRubric === project.rubric.length) {
        completedProjects += 1;
      }
    }

    const overallPercentage =
      totalRubric > 0 ? Math.round((fulfilledRubric / totalRubric) * 100) : 0;

    return {
      completedProjects,
      fulfilledRubric,
      totalRubric,
      fulfilledBonus,
      totalBonus,
      overallPercentage,
    };
  }, [sortedProjects, progress]);

  const allExpanded =
    sortedProjects.length > 0 &&
    sortedProjects.every((project) => expandedIds.has(project.id));

  const toggleExpand = (projectId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(sortedProjects.map((project) => project.id)));
    }
  };

  const handleToggleRubric = (projectId: string, itemId: string) => {
    const events = progress.toggleProjectRubric(projectId, itemId);
    if (events.length > 0) {
      onMilestones(events);
    }
  };

  return (
    <div className="space-y-6">
      {/* Global Header */}
      <SpotlightCard accent="emerald" className="rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="emerald" size="sm">
                <FolderKanban className="mr-1 h-3 w-3" aria-hidden="true" />
                Proyecto I – VIII
              </Badge>
              <Badge variant="neutral" size="sm">
                {sortedProjects.length} entregables integradores · {sortedProjects.length} semestres
              </Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Proyectos Integradores
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
              Proyecto I – VIII alineados a los 8 semestres de la LDSW UDGVirtual. Cada entrega
              integra una etapa real (web semántica, UX, backend MySQL, frontend, cloud/CMS, móvil
              NoSQL, IoT/Big Data y titulación) con rúbrica verificable y enlaces de despliegue.
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
            <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#111115]/85 px-4 py-3">
              <ProgressRing
                percentage={summary.overallPercentage}
                size={60}
                strokeWidth={6}
                accent="emerald"
              />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Proyectos
                </p>
                <p className="font-mono text-xl font-bold text-zinc-50">
                  {summary.completedProjects}
                  <span className="text-sm font-normal text-zinc-500">
                    {' '}
                    / {sortedProjects.length}
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111115]/70 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                <Trophy className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>Rúbrica total</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-zinc-50">
                {summary.fulfilledRubric}
                <span className="text-sm font-normal text-zinc-500">
                  {' '}
                  / {summary.totalRubric}
                </span>
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111115]/70 px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Retos bonus</span>
              </div>
              <p className="mt-1 font-mono text-xl font-bold text-zinc-50">
                {summary.fulfilledBonus}
                <span className="text-sm font-normal text-zinc-500">
                  {' '}
                  / {summary.totalBonus}
                </span>
              </p>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Hoja de proyectos escalonados ({sortedProjects.length})
        </p>
        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0A0A0C] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-zinc-50"
        >
          {allExpanded ? (
            <>
              <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Contraer todos</span>
            </>
          ) : (
            <>
              <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Expandir todos</span>
            </>
          )}
        </button>
      </div>

      {/* Staggered List */}
      <div className="space-y-4">
        {sortedProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: Math.min(index * 0.05, 0.25),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProjectCard
              ref={(el) => {
                cardRefs.current.set(project.id, el);
              }}
              project={project}
              phase={phaseLookup.get(project.phaseId)}
              progress={progress.getProjectProgress(project.id)}
              isExpanded={expandedIds.has(project.id)}
              isHighlighted={activeHighlightId === project.id}
              onToggleExpand={() => toggleExpand(project.id)}
              onToggleRubric={(itemId) => handleToggleRubric(project.id, itemId)}
              onToggleBonus={(itemId) => progress.toggleProjectBonus(project.id, itemId)}
              onChangeUrls={(urls) => progress.setProjectUrls(project.id, urls)}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
