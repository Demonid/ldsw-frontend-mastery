import { useMemo, useState } from 'react';
import { CalendarDays, Plus } from 'lucide-react';
import { SpotlightCard } from '../../components/ui';
import type { HeatmapDay, HeatmapWeek } from '../../types';

export interface ActivityHeatmapProps {
  weeks: HeatmapWeek[];
  totalActiveDays: number;
  totalActivities: number;
  currentStreak: number;
  onLogStudySession: () => void;
}

const DAY_LABELS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const;

const LEVEL_CLASSES: Record<HeatmapDay['level'], string> = {
  0: 'bg-white/[0.04] border-white/[0.05]',
  1: 'bg-emerald-950/90 border-emerald-500/30',
  2: 'bg-emerald-700/75 border-emerald-400/40',
  3: 'bg-emerald-500/85 border-emerald-300/50',
  4: 'bg-cyan-400 border-cyan-200/70 shadow-[0_0_10px_rgba(34,211,238,0.38)]',
};

const monthFormatter = new Intl.DateTimeFormat('es-ES', { month: 'short' });

function getMonthLabel(dateKey: string): string {
  const [yearStr, monthStr, dayStr] = dateKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return '';
  }
  return monthFormatter.format(new Date(year, month - 1, day)).replace('.', '');
}

export function ActivityHeatmap({
  weeks,
  totalActiveDays,
  totalActivities,
  currentStreak,
  onLogStudySession,
}: ActivityHeatmapProps) {
  const [activeDay, setActiveDay] = useState<HeatmapDay | null>(null);

  const monthHeaders = useMemo(() => {
    let lastMonth = '';
    return weeks.map((week) => {
      const firstDay = week.days[0];
      if (!firstDay) return '';
      const month = firstDay.date.slice(0, 7);
      if (month !== lastMonth) {
        lastMonth = month;
        return getMonthLabel(firstDay.date);
      }
      return '';
    });
  }, [weeks]);

  return (
    <SpotlightCard accent="emerald" className="rounded-xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <h2 className="text-base font-semibold tracking-tight text-zinc-100">
              Actividad de Estudio
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-zinc-400">
            Constancia registrada durante las últimas 16 semanas
          </p>
        </div>

        <button
          type="button"
          onClick={onLogStudySession}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Registrar sesión de hoy
        </button>
      </div>

      {/* Heatmap grid */}
      <div className="mt-5 overflow-x-auto pb-1">
        <div className="inline-flex min-w-max flex-col gap-1.5">
          {/* Month labels */}
          <div className="flex items-center gap-1.5 pl-6">
            {monthHeaders.map((label, index) => (
              <div
                key={`month-${weeks[index]?.weekIndex ?? index}`}
                className="w-4 shrink-0 text-[10px] capitalize text-zinc-500 sm:w-[18px]"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Grid rows */}
          <div className="flex gap-1.5">
            {/* Weekday labels */}
            <div className="flex w-4 shrink-0 flex-col justify-between py-0.5 text-[10px] text-zinc-500">
              {DAY_LABELS.map((dayLabel, idx) => (
                <span
                  key={dayLabel}
                  className="flex h-4 items-center justify-end pr-0.5 sm:h-[18px]"
                >
                  {idx % 2 === 0 ? dayLabel : ''}
                </span>
              ))}
            </div>

            {/* 16 week columns */}
            <div
              className="flex gap-1.5"
              role="grid"
              aria-label="Mapa de calor de actividad de estudio de las últimas 16 semanas"
            >
              {weeks.map((week) => (
                <div
                  key={week.weekIndex}
                  role="row"
                  className="flex flex-col gap-1.5"
                >
                  {week.days.map((day) => {
                    const isSelected = activeDay?.date === day.date;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        disabled={day.isFuture}
                        title={day.label}
                        aria-label={day.label}
                        onMouseEnter={() => {
                          if (!day.isFuture) setActiveDay(day);
                        }}
                        onMouseLeave={() => setActiveDay(null)}
                        onFocus={() => {
                          if (!day.isFuture) setActiveDay(day);
                        }}
                        onBlur={() => setActiveDay(null)}
                        className={`h-4 w-4 rounded-[4px] border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 sm:h-[18px] sm:w-[18px] ${
                          LEVEL_CLASSES[day.level]
                        } ${
                          day.isFuture
                            ? 'cursor-default opacity-20'
                            : 'cursor-pointer hover:scale-110'
                        } ${isSelected ? 'scale-110 ring-1 ring-white/50' : ''}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer stats + live hover/focus tooltip readout + legend */}
      <div className="mt-4 flex flex-col gap-3 border-t border-white/[0.06] pt-3.5 text-xs md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-zinc-400">
          <span>
            Días activos:{' '}
            <strong className="font-mono font-medium text-zinc-200">
              {totalActiveDays}
            </strong>
          </span>
          <span>
            Registros totales:{' '}
            <strong className="font-mono font-medium text-zinc-200">
              {totalActivities}
            </strong>
          </span>
          <span>
            Racha:{' '}
            <strong className="font-mono font-medium text-emerald-400">
              {currentStreak} {currentStreak === 1 ? 'día' : 'días'}
            </strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 md:justify-end">
          <p
            aria-live="polite"
            className="min-h-[1rem] font-mono text-[11px] text-zinc-300"
          >
            {activeDay ? (
              <span>{activeDay.label}</span>
            ) : (
              <span className="text-zinc-500">
                Pasa el cursor o enfoca un día para ver el detalle
              </span>
            )}
          </p>

          <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
            <span>Menos</span>
            {([0, 1, 2, 3, 4] as const).map((level) => (
              <span
                key={level}
                className={`h-3 w-3 rounded-[3px] border ${LEVEL_CLASSES[level]}`}
                aria-hidden="true"
              />
            ))}
            <span>Más</span>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
