import { useCallback, useMemo, useState } from 'react';
import { FilterX, Map as MapIcon, RotateCcw } from 'lucide-react';
import { Badge, ProgressRing } from '../components/ui';
import {
  PhaseTrack,
  RoadmapFilters,
  TopicDrawer,
} from '../components/roadmap';
import type { RoadmapFiltersState } from '../components/roadmap';
import type { UseProgressResult } from '../hooks/useProgress';
import type { MilestoneEvent, Phase, Topic } from '../types';

export interface RoadmapViewProps {
  phases: Phase[];
  progress: UseProgressResult;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  onMilestones: (events: MilestoneEvent[]) => void;
}

const DEFAULT_FILTERS: RoadmapFiltersState = {
  phaseId: 'all',
  semester: 'all',
  status: 'all',
  difficulty: 'all',
  query: '',
};

export function RoadmapView({
  phases,
  progress,
  selectedTopicId,
  onSelectTopic,
  onMilestones,
}: RoadmapViewProps) {
  const [filters, setFilters] = useState<RoadmapFiltersState>(DEFAULT_FILTERS);

  const sortedPhases = useMemo(
    () =>
      [...phases]
        .sort((a, b) => a.number - b.number)
        .map((phase) => ({
          ...phase,
          topics: [...phase.topics].sort((a, b) => a.order - b.order),
        })),
    [phases],
  );

  const orderedTopics = useMemo(() => {
    const list: Array<{ topic: Topic; phase: Phase }> = [];
    for (const phase of sortedPhases) {
      for (const topic of phase.topics) {
        list.push({ topic, phase });
      }
    }
    return list;
  }, [sortedPhases]);

  const phaseMetricsMap = useMemo(() => {
    const map = new Map<
      string,
      { percentage: number; mastered: number; total: number }
    >();
    for (const entry of progress.metrics.phaseProgress) {
      map.set(entry.phaseId, {
        percentage: entry.percentage,
        mastered: entry.mastered,
        total: entry.total,
      });
    }
    return map;
  }, [progress.metrics.phaseProgress]);

  const normalizedQuery = filters.query.trim().toLowerCase();
  const hasActiveFilters =
    filters.phaseId !== 'all' ||
    filters.semester !== 'all' ||
    filters.status !== 'all' ||
    filters.difficulty !== 'all' ||
    normalizedQuery.length > 0;

  const filteredPhases = useMemo(() => {
    return sortedPhases
      .filter((phase) => filters.phaseId === 'all' || phase.id === filters.phaseId)
      .map((phase) => {
        const visibleTopics = phase.topics.filter((topic) => {
          const topicProgress = progress.getTopicProgress(topic.id);
          if (
            filters.semester !== 'all' &&
            topic.semester !== filters.semester
          ) {
            return false;
          }
          if (
            filters.status !== 'all' &&
            topicProgress.status !== filters.status
          ) {
            return false;
          }
          if (
            filters.difficulty !== 'all' &&
            topic.difficulty !== filters.difficulty
          ) {
            return false;
          }
          if (normalizedQuery.length > 0) {
            const haystack = [
              topic.title,
              topic.officialCourse ?? '',
              topic.summary,
              ...topic.tags,
            ]
              .join(' ')
              .toLowerCase();
            if (!haystack.includes(normalizedQuery)) {
              return false;
            }
          }
          return true;
        });

        return { phase, visibleTopics };
      })
      .filter((entry) => entry.visibleTopics.length > 0);
  }, [
    sortedPhases,
    filters.phaseId,
    filters.semester,
    filters.status,
    filters.difficulty,
    normalizedQuery,
    progress,
  ]);

  const visibleTopicsCount = filteredPhases.reduce(
    (sum, entry) => sum + entry.visibleTopics.length,
    0,
  );

  const selectedEntryIndex = selectedTopicId
    ? orderedTopics.findIndex((entry) => entry.topic.id === selectedTopicId)
    : -1;
  const selectedEntry =
    selectedEntryIndex >= 0 ? orderedTopics[selectedEntryIndex] : null;
  const previousTopic =
    selectedEntryIndex > 0 ? orderedTopics[selectedEntryIndex - 1].topic : null;
  const nextTopic =
    selectedEntryIndex >= 0 && selectedEntryIndex < orderedTopics.length - 1
      ? orderedTopics[selectedEntryIndex + 1].topic
      : null;

  const handleFilterChange = (next: Partial<RoadmapFiltersState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const handleCloseDrawer = useCallback(() => {
    onSelectTopic(null);
  }, [onSelectTopic]);

  const handleNavigateTopic = useCallback(
    (topicId: string) => {
      onSelectTopic(topicId);
    },
    [onSelectTopic],
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Cabecera de la vista */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              <span className="inline-flex items-center gap-1">
                <MapIcon className="h-3 w-3" />
                Skill Tree
              </span>
            </Badge>
            <span className="font-mono text-xs text-zinc-500">
              {sortedPhases.length} fases · {orderedTopics.length} temas ·{' '}
              {progress.metrics.totalEstimatedHours}h
            </span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Mapa de Ruta LDSW
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-zinc-400">
            Recorre las {sortedPhases.length} fases del plan integral de la
            carrera LDSW UDGVirtual (8 semestres · 336 créditos), marca
            sub-habilidades verificables y registra notas técnicas por cada tema.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-subtle bg-surface px-4 py-3">
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Dominados
            </div>
            <div className="mt-0.5 font-mono text-sm font-semibold text-white">
              {progress.metrics.masteredTopics} / {progress.metrics.totalTopics}
            </div>
          </div>
          <ProgressRing
            percentage={progress.metrics.globalPercentage}
            size={48}
            strokeWidth={4}
            accent="cyan"
            label="Progreso global del mapa de ruta"
          />
        </div>
      </header>

      {/* Barra de filtros */}
      <RoadmapFilters
        phases={sortedPhases}
        filters={filters}
        visibleCount={visibleTopicsCount}
        totalCount={orderedTopics.length}
        hasActiveFilters={hasActiveFilters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {/* Skill Tree o Estado Vacío */}
      {filteredPhases.length > 0 ? (
        <section aria-label="Fases del mapa de ruta" className="pt-2">
          {filteredPhases.map(({ phase, visibleTopics }, index) => {
            const phaseStat = phaseMetricsMap.get(phase.id);
            return (
              <PhaseTrack
                key={phase.id}
                phase={phase}
                visibleTopics={visibleTopics}
                percentage={phaseStat?.percentage ?? 0}
                masteredCount={phaseStat?.mastered ?? 0}
                totalTopicsCount={phaseStat?.total ?? phase.topics.length}
                isLast={index === filteredPhases.length - 1}
                selectedTopicId={selectedTopicId}
                getTopicProgress={progress.getTopicProgress}
                onSelectTopic={onSelectTopic}
              />
            );
          })}
        </section>
      ) : (
        <section
          aria-label="Sin resultados"
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-subtle bg-surface px-6 py-16 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-subtle bg-elevated text-zinc-400">
            <FilterX className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-white">
            Ningún tema coincide con los filtros actuales
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-zinc-400">
            Prueba con otra búsqueda o restablece los filtros para volver a
            visualizar las {sortedPhases.length} fases completas.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/15 px-4 py-2 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/25 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Limpiar filtros
          </button>
        </section>
      )}

      {/* Drawer lateral de detalle de tema */}
      <TopicDrawer
        topic={selectedEntry?.topic ?? null}
        phase={selectedEntry?.phase ?? null}
        topicProgress={
          selectedEntry
            ? progress.getTopicProgress(selectedEntry.topic.id)
            : null
        }
        previousTopic={previousTopic}
        nextTopic={nextTopic}
        onClose={handleCloseDrawer}
        onNavigateTopic={handleNavigateTopic}
        onSetStatus={progress.setTopicStatus}
        onToggleSubSkill={progress.toggleSubSkill}
        onSetNotes={progress.setTopicNotes}
        onMilestones={onMilestones}
      />
    </div>
  );
}
