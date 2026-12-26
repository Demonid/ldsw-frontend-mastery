import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Cpu, Database, FilterX, Terminal } from 'lucide-react';
import type { UseProgressResult } from '../hooks/useProgress';
import type { Challenge, ChallengeCategory, MilestoneEvent } from '../types';
import { ChallengeCard, ChallengeWorkspace } from '../components/challenges';
import { Badge, ProgressRing, SpotlightCard } from '../components/ui';

export interface ChallengesViewProps {
  challenges: Challenge[];
  progress: UseProgressResult;
  selectedChallengeId: string | null;
  onSelectChallenge: (challengeId: string | null) => void;
  onMilestones: (events: MilestoneEvent[]) => void;
}

type CategoryFilter = 'all' | ChallengeCategory;
type StatusFilter = 'all' | 'pending' | 'solved';

const CATEGORY_FILTERS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'vanilla-js', label: 'Vanilla JS & DOM' },
  { id: 'css-layout', label: 'CSS Layout' },
  { id: 'debugging', label: 'Debugging' },
  { id: 'react-ts', label: 'React + TS' },
  { id: 'backend-db', label: 'Backend & BD' },
  { id: 'mobile-iot-cloud', label: 'Móvil, IoT & Cloud' },
];

const STATUS_FILTERS: ReadonlyArray<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'pending', label: 'Pendientes' },
  { id: 'solved', label: 'Resueltos' },
];

export function ChallengesView({
  challenges,
  progress,
  selectedChallengeId,
  onSelectChallenge,
  onMilestones,
}: ChallengesViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const solvedCount = useMemo(() => {
    return challenges.reduce(
      (acc, challenge) => (progress.getChallengeProgress(challenge.id).solved ? acc + 1 : acc),
      0,
    );
  }, [challenges, progress]);

  const solvedPercentage =
    challenges.length > 0 ? Math.round((solvedCount / challenges.length) * 100) : 0;

  const filteredChallenges = useMemo(() => {
    return challenges.filter((challenge) => {
      if (categoryFilter !== 'all' && challenge.category !== categoryFilter) {
        return false;
      }
      const isSolved = progress.getChallengeProgress(challenge.id).solved;
      if (statusFilter === 'pending' && isSolved) {
        return false;
      }
      if (statusFilter === 'solved' && !isSolved) {
        return false;
      }
      return true;
    });
  }, [challenges, categoryFilter, statusFilter, progress]);

  const activeChallenge = useMemo(() => {
    if (filteredChallenges.length === 0) {
      return null;
    }
    if (selectedChallengeId !== null) {
      const found = filteredChallenges.find((item) => item.id === selectedChallengeId);
      if (found) {
        return found;
      }
    }
    return filteredChallenges[0];
  }, [filteredChallenges, selectedChallengeId]);

  useEffect(() => {
    if (filteredChallenges.length === 0) {
      return;
    }
    const existsInFiltered =
      selectedChallengeId !== null &&
      filteredChallenges.some((item) => item.id === selectedChallengeId);

    if (!existsInFiltered) {
      onSelectChallenge(filteredChallenges[0].id);
    }
  }, [filteredChallenges, selectedChallengeId, onSelectChallenge]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, { total: number; solved: number }> = {
      all: { total: challenges.length, solved: solvedCount },
      'vanilla-js': { total: 0, solved: 0 },
      'css-layout': { total: 0, solved: 0 },
      debugging: { total: 0, solved: 0 },
      'react-ts': { total: 0, solved: 0 },
      'backend-db': { total: 0, solved: 0 },
      'mobile-iot-cloud': { total: 0, solved: 0 },
    };

    for (const challenge of challenges) {
      counts[challenge.category].total += 1;
      if (progress.getChallengeProgress(challenge.id).solved) {
        counts[challenge.category].solved += 1;
      }
    }

    return counts;
  }, [challenges, progress, solvedCount]);

  const handleClearFilters = () => {
    setCategoryFilter('all');
    setStatusFilter('all');
  };

  const handleToggleSolved = (challengeId: string) => {
    const events = progress.toggleChallengeSolved(challengeId);
    if (events.length > 0) {
      onMilestones(events);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <SpotlightCard accent="cyan" className="rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="cyan" size="sm">
                <Terminal className="mr-1 h-3 w-3" aria-hidden="true" />
                Laboratorio &ldquo;Código Propio&rdquo;
              </Badge>
              <Badge variant="neutral" size="sm">
                {challenges.length} retos prácticos
              </Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Retos de Código Propio
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
              Práctica deliberada en toda la carrera LDSW UDGVirtual (frontend, backend, MySQL,
              MongoDB, móvil, IoT y cloud): analiza el problema, considera casos borde y valida tu
              dominio con pistas progresivas solo si te bloqueas.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-4 rounded-xl border border-white/[0.08] bg-[#111115]/80 px-4 py-3">
            <ProgressRing
              percentage={solvedPercentage}
              size={64}
              strokeWidth={6}
              accent={solvedPercentage === 100 ? 'emerald' : 'cyan'}
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Resueltos
              </p>
              <p className="font-mono text-2xl font-bold text-zinc-50">
                {solvedCount}
                <span className="text-base font-normal text-zinc-500">
                  {' '}
                  / {challenges.length}
                </span>
              </p>
              <p className="text-xs text-zinc-400">
                {challenges.length - solvedCount} pendientes
              </p>
            </div>
          </div>
        </div>
      </SpotlightCard>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#0A0A0C] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filtrar retos por categoría"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isActive = categoryFilter === filter.id;
            const counts = categoryCounts[filter.id];
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setCategoryFilter(filter.id)}
                aria-pressed={isActive}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                  isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="challenge-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-cyan-500/35 bg-cyan-500/15"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {filter.id === 'backend-db' && (
                    <Database className="h-3 w-3" aria-hidden="true" />
                  )}
                  {filter.id === 'mobile-iot-cloud' && (
                    <Cpu className="h-3 w-3" aria-hidden="true" />
                  )}
                  {filter.label}
                </span>
                <span className="relative z-10 font-mono text-[10px] text-zinc-400">
                  {counts.solved}/{counts.total}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Filtrar retos por estado"
          className="flex items-center gap-1 rounded-xl border border-white/[0.06] bg-black/40 p-1"
        >
          {STATUS_FILTERS.map((filter) => {
            const isActive = statusFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setStatusFilter(filter.id)}
                aria-pressed={isActive}
                className={`relative rounded-lg px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                  isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="challenge-status-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg border border-white/[0.14] bg-white/[0.09]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Master-Detail Layout */}
      {filteredChallenges.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#0A0A0C] px-6 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-[#111115] text-zinc-400">
            <Code2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-semibold text-zinc-100">
            No hay retos que coincidan con tus filtros
          </h2>
          <p className="mt-1 max-w-md text-sm text-zinc-400">
            Prueba otra categoría o cambia el filtro de estado para seguir practicando.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20"
          >
            <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
          {/* Left list */}
          <aside
            aria-label="Lista de retos"
            className="space-y-2.5 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1"
          >
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Catálogo ({filteredChallenges.length})
              </span>
              {(categoryFilter !== 'all' || statusFilter !== 'all') && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs text-cyan-400 hover:text-cyan-300"
                >
                  Ver todos
                </button>
              )}
            </div>

            {filteredChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                progress={progress.getChallengeProgress(challenge.id)}
                isSelected={activeChallenge?.id === challenge.id}
                onSelect={() => onSelectChallenge(challenge.id)}
              />
            ))}
          </aside>

          {/* Right workspace */}
          <main className="min-w-0">
            <AnimatePresence mode="wait">
              {activeChallenge && (
                <motion.div
                  key={activeChallenge.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ChallengeWorkspace
                    challenge={activeChallenge}
                    progress={progress.getChallengeProgress(activeChallenge.id)}
                    onRevealNextHint={() => progress.revealNextHint(activeChallenge.id)}
                    onToggleChecklist={(itemId) =>
                      progress.toggleChallengeChecklist(activeChallenge.id, itemId)
                    }
                    onChangeNotes={(notes) =>
                      progress.setChallengeNotes(activeChallenge.id, notes)
                    }
                    onToggleSolved={() => handleToggleSolved(activeChallenge.id)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      )}
    </div>
  );
}
