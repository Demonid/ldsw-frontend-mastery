import { RotateCcw, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Difficulty, Phase, TopicStatus } from '../../types';

export type StatusFilter = 'all' | TopicStatus;
export type DifficultyFilter = 'all' | Difficulty;
export type SemesterFilter = 'all' | number;

export interface RoadmapFiltersState {
  phaseId: string;
  semester: SemesterFilter;
  status: StatusFilter;
  difficulty: DifficultyFilter;
  query: string;
}

export interface RoadmapFiltersProps {
  phases: Phase[];
  filters: RoadmapFiltersState;
  visibleCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onChange: (next: Partial<RoadmapFiltersState>) => void;
  onReset: () => void;
}

const STATUS_OPTIONS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'studying', label: 'En progreso' },
  { value: 'mastered', label: 'Dominados' },
];

const DIFFICULTY_OPTIONS: ReadonlyArray<{
  value: DifficultyFilter;
  label: string;
}> = [
  { value: 'all', label: 'Todas' },
  { value: 'Básico', label: 'Básico' },
  { value: 'Intermedio', label: 'Intermedio' },
  { value: 'Avanzado', label: 'Avanzado' },
];

const SEMESTER_OPTIONS: ReadonlyArray<{
  value: SemesterFilter;
  label: string;
}> = [
  { value: 'all', label: 'Todos' },
  { value: 1, label: '1.º' },
  { value: 2, label: '2.º' },
  { value: 3, label: '3.º' },
  { value: 4, label: '4.º' },
  { value: 5, label: '5.º' },
  { value: 6, label: '6.º' },
  { value: 7, label: '7.º' },
  { value: 8, label: '8.º' },
];

export function RoadmapFilters({
  phases,
  filters,
  visibleCount,
  totalCount,
  hasActiveFilters,
  onChange,
  onReset,
}: RoadmapFiltersProps) {
  const sortedPhases = [...phases].sort((a, b) => a.number - b.number);

  return (
    <section
      aria-label="Filtros del mapa de ruta"
      className="rounded-2xl border border-subtle bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Buscar por título, materia oficial, resumen o tag..."
            aria-label="Buscar temas del mapa de ruta"
            className="w-full rounded-xl border border-subtle bg-elevated py-2 pl-9 pr-9 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30"
          />
          {filters.query.length > 0 && (
            <button
              type="button"
              onClick={() => onChange({ query: '' })}
              aria-label="Borrar búsqueda"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-zinc-400">
            <span className="text-zinc-100">{visibleCount}</span> / {totalCount}{' '}
            temas
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-subtle bg-elevated px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-subtle-hover hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3.5 border-t border-subtle pt-4">
        {/* Filtro de Fase */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Fase
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por fase">
            <button
              type="button"
              onClick={() => onChange({ phaseId: 'all' })}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filters.phaseId === 'all'
                  ? 'text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {filters.phaseId === 'all' && (
                <motion.span
                  layoutId="roadmapPhaseFilter"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg border border-cyan-500/30 bg-cyan-500/15"
                />
              )}
              <span className="relative z-10">Todas</span>
            </button>

            {sortedPhases.map((phase) => {
              const isActive = filters.phaseId === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => onChange({ phaseId: phase.id })}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmapPhaseFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-lg border ${
                        phase.accent === 'emerald'
                          ? 'border-emerald-500/35 bg-emerald-500/15'
                          : phase.accent === 'indigo'
                            ? 'border-indigo-500/35 bg-indigo-500/15'
                            : 'border-cyan-500/35 bg-cyan-500/15'
                      }`}
                    />
                  )}
                  <span className="relative z-10">Fase {phase.number}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtro de Semestre */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Semestre
          </span>
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filtrar por semestre"
          >
            {SEMESTER_OPTIONS.map((option) => {
              const isActive = filters.semester === option.value;
              return (
                <button
                  key={String(option.value)}
                  type="button"
                  onClick={() => onChange({ semester: option.value })}
                  className={`relative rounded-lg px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmapSemesterFilter"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg border border-indigo-500/35 bg-indigo-500/15"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Estado y Dificultad */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Estado
            </span>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filtrar por estado"
            >
              {STATUS_OPTIONS.map((option) => {
                const isActive = filters.status === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange({ status: option.value })}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="roadmapStatusFilter"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg border border-white/15 bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Dificultad
            </span>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filtrar por dificultad"
            >
              {DIFFICULTY_OPTIONS.map((option) => {
                const isActive = filters.difficulty === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange({ difficulty: option.value })}
                    className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="roadmapDifficultyFilter"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg border border-white/15 bg-white/10"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
