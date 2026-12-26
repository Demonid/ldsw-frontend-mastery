import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Compass,
  FilterX,
  Map as MapIcon,
  RotateCcw,
} from 'lucide-react';
import { Badge, ProgressRing } from '../components/ui';
import {
  PhaseTrack,
  RoadmapFilters,
  TopicDrawer,
} from '../components/roadmap';
import type { RoadmapFiltersState } from '../components/roadmap';
import type { UseProgressResult } from '../hooks/useProgress';
import type { MilestoneEvent, Phase, PhaseAccent, Topic } from '../types';

export interface RoadmapViewProps {
  phases: Phase[];
  progress: UseProgressResult;
  selectedTopicId: string | null;
  onSelectTopic: (topicId: string | null) => void;
  onMilestones: (events: MilestoneEvent[]) => void;
}

type GroupMode = 'recommended' | 'semester';

const DEFAULT_FILTERS: RoadmapFiltersState = {
  phaseId: 'all',
  semester: 'all',
  status: 'all',
  difficulty: 'all',
  query: '',
};

const SEMESTER_ACCENTS: readonly PhaseAccent[] = ['cyan', 'emerald', 'indigo'];

const SEMESTER_TITLES: Record<number, { title: string; subtitle: string }> = {
  1: {
    title: 'Primer Semestre — Primer contacto con la web y la lógica',
    subtitle: 'Bases de Internet, HTML y tus primeros pasos programando.',
  },
  2: {
    title: 'Segundo Semestre — Diseño visual, experiencia y seguridad base',
    subtitle: 'Aprende a dar forma, usabilidad y protección a tus sitios.',
  },
  3: {
    title: 'Tercer Semestre — Medios, bases de datos y servidor',
    subtitle: 'Guarda información ordenada y crea tus primeros servicios web.',
  },
  4: {
    title: 'Cuarto Semestre — Interactividad moderna y frameworks',
    subtitle: 'Construye aplicaciones dinámicas e interactivas en el navegador.',
  },
  5: {
    title: 'Quinto Semestre — CMS, entornos profesionales y la Nube',
    subtitle: 'Publica tus proyectos y prepáralos para trabajar en equipo.',
  },
  6: {
    title: 'Sexto Semestre — Multidispositivo, NoSQL y apps móviles',
    subtitle: 'Adapta tus apps a celulares y maneja datos flexibles.',
  },
  7: {
    title: 'Séptimo Semestre — Big Data, servicios, IoT y calidad',
    subtitle: 'Analiza datos a escala, conecta dispositivos y prueba tu código.',
  },
  8: {
    title: 'Octavo Semestre — IoT real y salida al mundo laboral',
    subtitle: 'Integra sensores en vivo y prepárate para trabajar en la industria.',
  },
};

export function RoadmapView({
  phases,
  progress,
  selectedTopicId,
  onSelectTopic,
  onMilestones,
}: RoadmapViewProps) {
  const [filters, setFilters] = useState<RoadmapFiltersState>(DEFAULT_FILTERS);
  const [groupMode, setGroupMode] = useState<GroupMode>('recommended');

  const sortedPhases = useMemo(
    () =>
      [...phases]
        .sort((a, b) => a.number - b.number)
        .map((phase) => ({
          ...phase,
          topics: [...phase.topics].sort((a, b) => a.stepNumber - b.stepNumber),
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
    return list.sort((a, b) => a.topic.stepNumber - b.topic.stepNumber);
  }, [sortedPhases]);

  const topicById = useMemo(() => {
    const map = new Map<string, Topic>();
    for (const entry of orderedTopics) {
      map.set(entry.topic.id, entry.topic);
    }
    return map;
  }, [orderedTopics]);

  const recommendedEntry = useMemo(() => {
    const firstStudying = orderedTopics.find(
      (entry) => progress.getTopicProgress(entry.topic.id).status === 'studying',
    );
    if (firstStudying) {
      return firstStudying;
    }
    return (
      orderedTopics.find(
        (entry) =>
          progress.getTopicProgress(entry.topic.id).status !== 'mastered',
      ) ?? null
    );
  }, [orderedTopics, progress]);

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

  const groupedTracks = useMemo((): Array<{
    phase: Phase;
    percentage: number;
    mastered: number;
    total: number;
  }> => {
    if (groupMode === 'recommended') {
      return sortedPhases.map((phase) => {
        const stat = phaseMetricsMap.get(phase.id);
        return {
          phase,
          percentage: stat?.percentage ?? 0,
          mastered: stat?.mastered ?? 0,
          total: stat?.total ?? phase.topics.length,
        };
      });
    }

    const bySemester = new Map<number, Topic[]>();
    for (const { topic } of orderedTopics) {
      const sem = topic.semester ?? 1;
      const list = bySemester.get(sem) ?? [];
      list.push(topic);
      bySemester.set(sem, list);
    }

    return Array.from(bySemester.entries())
      .sort(([a], [b]) => a - b)
      .map(([semester, topics]) => {
        const sortedSemTopics = [...topics].sort(
          (a, b) => a.stepNumber - b.stepNumber,
        );
        const mastered = sortedSemTopics.filter(
          (t) => progress.getTopicProgress(t.id).status === 'mastered',
        ).length;
        const ratioSum = sortedSemTopics.reduce((sum, topic) => {
          const p = progress.getTopicProgress(topic.id);
          if (p.status === 'mastered') return sum + 1;
          const valid = new Set(topic.subSkills.map((s) => s.id));
          const done = p.completedSubSkills.filter((id) => valid.has(id)).length;
          const subRatio =
            topic.subSkills.length > 0 ? done / topic.subSkills.length : 0;
          return sum + (p.status === 'studying' ? Math.max(0.25, subRatio) : subRatio);
        }, 0);
        const percentage =
          sortedSemTopics.length > 0
            ? Math.round((ratioSum / sortedSemTopics.length) * 100)
            : 0;
        const meta = SEMESTER_TITLES[semester] ?? {
          title: `Semestre ${semester}`,
          subtitle: 'Materias del plan oficial LDSW UDGVirtual.',
        };
        const accent = SEMESTER_ACCENTS[(semester - 1) % SEMESTER_ACCENTS.length];

        const virtualPhase: Phase = {
          id: `semester-${semester}`,
          number: semester,
          title: meta.title,
          shortTitle: `Semestre ${semester}`,
          subtitle: meta.subtitle,
          ldswArea: 'Plan oficial UDGVirtual',
          radarAxis: `Sem ${semester}`,
          accent,
          description: meta.subtitle,
          semestersRange: `${sortedSemTopics.length} temas`,
          topics: sortedSemTopics,
        };

        return {
          phase: virtualPhase,
          percentage,
          mastered,
          total: sortedSemTopics.length,
        };
      });
  }, [groupMode, sortedPhases, phaseMetricsMap, orderedTopics, progress]);

  const normalizedQuery = filters.query.trim().toLowerCase();
  const hasActiveFilters =
    filters.phaseId !== 'all' ||
    filters.semester !== 'all' ||
    filters.status !== 'all' ||
    filters.difficulty !== 'all' ||
    normalizedQuery.length > 0;

  const filteredTracks = useMemo(() => {
    return groupedTracks
      .filter((track) => {
        if (
          groupMode === 'recommended' &&
          filters.phaseId !== 'all' &&
          track.phase.id !== filters.phaseId
        ) {
          return false;
        }
        return true;
      })
      .map((track) => {
        const visibleTopics = track.phase.topics.filter((topic) => {
          const topicProgress = progress.getTopicProgress(topic.id);
          if (
            groupMode === 'semester' &&
            filters.phaseId !== 'all' &&
            topic.phaseId !== filters.phaseId
          ) {
            return false;
          }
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
              `paso ${topic.stepNumber}`,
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

        return { ...track, visibleTopics };
      })
      .filter((entry) => entry.visibleTopics.length > 0);
  }, [
    groupedTracks,
    groupMode,
    filters.phaseId,
    filters.semester,
    filters.status,
    filters.difficulty,
    normalizedQuery,
    progress,
  ]);

  const visibleTopicsCount = filteredTracks.reduce(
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

  const selectedPrerequisites = useMemo(() => {
    if (!selectedEntry?.topic.prerequisiteIds) {
      return [];
    }
    return selectedEntry.topic.prerequisiteIds
      .map((id) => topicById.get(id))
      .filter((item): item is Topic => item !== undefined)
      .map((topic) => ({
        topic,
        isMastered: progress.getTopicProgress(topic.id).status === 'mastered',
      }));
  }, [selectedEntry, topicById, progress]);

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

  const recommendedStepLabel = recommendedEntry
    ? String(recommendedEntry.topic.stepNumber).padStart(2, '0')
    : '';
  const isStartingFresh =
    recommendedEntry !== null &&
    recommendedEntry.topic.stepNumber === 1 &&
    progress.metrics.masteredTopics === 0 &&
    progress.metrics.studyingTopics === 0;

  return (
    <div className="space-y-6 pb-8">
      {/* Cabecera de la vista */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="cyan" size="sm">
              <span className="inline-flex items-center gap-1">
                <MapIcon className="h-3 w-3" />
                Ruta guiada
              </span>
            </Badge>
            <span className="font-mono text-xs text-zinc-500">
              {sortedPhases.length} etapas · {orderedTopics.length} pasos ·{' '}
              {progress.metrics.totalEstimatedHours}h
            </span>
          </div>
          <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Mapa de Ruta LDSW
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-zinc-400">
            Avanza paso a paso desde cero siguiendo el orden recomendado (Paso
            01 → Paso {String(orderedTopics.length).padStart(2, '0')}), o cambia
            a la vista por semestre oficial de UDGVirtual.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-subtle bg-surface px-4 py-3">
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Aprendidos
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

      {/* Banner "Por dónde seguir" */}
      {recommendedEntry ? (
        <section
          aria-label="Por dónde seguir"
          className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/[0.1] via-surface to-emerald-500/[0.06] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="cyan" size="sm">
                  <Compass className="h-3 w-3" />
                  {isStartingFresh
                    ? `Empieza aquí · Paso ${recommendedStepLabel}`
                    : `Tu siguiente paso · Paso ${recommendedStepLabel}`}
                </Badge>
                <span className="font-mono text-[11px] text-zinc-400">
                  {recommendedEntry.phase.shortTitle} ·{' '}
                  {recommendedEntry.topic.estimatedHours}h estimadas
                </span>
              </div>
              <h2 className="mt-2.5 text-lg font-semibold tracking-tight text-white sm:text-xl">
                {recommendedEntry.topic.title}
              </h2>
              <p className="mt-1 line-clamp-2 max-w-3xl text-sm text-zinc-300">
                {recommendedEntry.topic.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleNavigateTopic(recommendedEntry.topic.id)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/30 hover:text-white"
            >
              <span>Abrir Paso {recommendedStepLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : (
        <section
          aria-label="Ruta completada"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.08] p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
            <div>
              <h2 className="text-base font-semibold text-white">
                ¡Completaste los {orderedTopics.length} pasos de la carrera!
              </h2>
              <p className="mt-0.5 text-sm text-zinc-300">
                Puedes repasar cualquier guía, reto práctico o tus notas cuando
                lo necesites.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Selector de agrupación: Ruta recomendada vs Por Semestre */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-xl border border-subtle bg-surface p-1"
          role="group"
          aria-label="Modo de agrupación del mapa de ruta"
        >
          <button
            type="button"
            onClick={() => setGroupMode('recommended')}
            className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              groupMode === 'recommended'
                ? 'text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {groupMode === 'recommended' && (
              <motion.span
                layoutId="roadmapGroupMode"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg border border-cyan-500/35 bg-cyan-500/15"
              />
            )}
            <Compass className="relative z-10 h-4 w-4" />
            <span className="relative z-10">
              Ruta recomendada (Paso 1 → {orderedTopics.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setGroupMode('semester')}
            className={`relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
              groupMode === 'semester'
                ? 'text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {groupMode === 'semester' && (
              <motion.span
                layoutId="roadmapGroupMode"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg border border-indigo-500/35 bg-indigo-500/15"
              />
            )}
            <CalendarDays className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Por Semestre (1.º → 8.º)</span>
          </button>
        </div>

        <span className="text-xs text-zinc-500">
          {groupMode === 'recommended'
            ? 'Orden sugerido para aprender sin atorarte.'
            : 'Agrupado según el plan oficial de 8 semestres UDGVirtual.'}
        </span>
      </div>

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
      {filteredTracks.length > 0 ? (
        <section aria-label="Fases del mapa de ruta" className="pt-2">
          {filteredTracks.map(
            ({ phase, visibleTopics, percentage, mastered, total }, index) => (
              <PhaseTrack
                key={phase.id}
                phase={phase}
                visibleTopics={visibleTopics}
                percentage={percentage}
                masteredCount={mastered}
                totalTopicsCount={total}
                isLast={index === filteredTracks.length - 1}
                selectedTopicId={selectedTopicId}
                recommendedTopicId={recommendedEntry?.topic.id ?? null}
                allTopicsById={topicById}
                phaseLabelPrefix={
                  groupMode === 'semester' ? 'Semestre' : 'Etapa'
                }
                getTopicProgress={progress.getTopicProgress}
                onSelectTopic={onSelectTopic}
              />
            ),
          )}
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
            visualizar los {orderedTopics.length} pasos completos.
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

      {/* Workspace de estudio portaleado */}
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
        prerequisites={selectedPrerequisites}
        totalTopicsCount={orderedTopics.length}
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
