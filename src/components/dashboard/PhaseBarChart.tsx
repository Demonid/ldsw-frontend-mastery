import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SpotlightCard } from '../../components/ui';
import type { PhaseAccent, PhaseProgressDatum } from '../../types';

export interface PhaseBarChartProps {
  data: PhaseProgressDatum[];
}

const ACCENT_HEX: Record<PhaseAccent, string> = {
  cyan: '#06b6d4',
  emerald: '#10b981',
  indigo: '#6366f1',
};

interface PhaseChartDatum extends PhaseProgressDatum {
  axisLabel: string;
}

interface BarTooltipPayloadItem {
  payload?: PhaseChartDatum;
}

interface CustomBarTooltipProps {
  active?: boolean;
  payload?: BarTooltipPayloadItem[];
}

function CustomBarTooltip({ active, payload }: CustomBarTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const datum = payload[0]?.payload;
  if (!datum) {
    return null;
  }

  const accentColor = ACCENT_HEX[datum.accent];

  return (
    <div className="max-w-[230px] rounded-lg border border-white/10 bg-[#111115]/95 px-3 py-2.5 shadow-xl backdrop-blur-md">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <p className="text-xs font-semibold leading-snug text-zinc-100">
          Fase {datum.phaseNumber}: {datum.shortTitle}
        </p>
      </div>
      <div className="mt-2 space-y-1 text-[11px]">
        <div className="flex items-center justify-between gap-4">
          <span className="text-zinc-400">Avance</span>
          <span className="font-mono font-semibold" style={{ color: accentColor }}>
            {datum.percentage}%
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-zinc-400">Dominados</span>
          <span className="font-mono text-emerald-400">{datum.mastered}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-zinc-400">Estudiando</span>
          <span className="font-mono text-cyan-300">{datum.studying}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-1">
          <span className="text-zinc-400">Total temas</span>
          <span className="font-mono text-zinc-200">{datum.total}</span>
        </div>
      </div>
    </div>
  );
}

export function PhaseBarChart({ data }: PhaseBarChartProps) {
  const chartData: PhaseChartDatum[] = data.map((item) => ({
    ...item,
    axisLabel: `F${item.phaseNumber}`,
  }));

  return (
    <SpotlightCard accent="indigo" className="flex h-full flex-col rounded-xl p-5">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            Progreso por Fase
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Avance ponderado en las {data.length} {data.length === 1 ? 'fase' : 'fases'} de la Carrera Completa LDSW (8 semestres · 336 créditos)
          </p>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">0% – 100%</span>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{ top: 14, right: 12, left: -14, bottom: 8 }}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="axisLabel"
              axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
              tickLine={false}
              tick={{
                fill: '#a1a1aa',
                fontSize: 12,
                fontFamily: 'JetBrains Mono, ui-monospace, monospace',
              }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value: number) => `${value}%`}
              tick={{
                fill: '#71717a',
                fontSize: 11,
                fontFamily: 'JetBrains Mono, ui-monospace, monospace',
              }}
            />
            <Tooltip
              content={<CustomBarTooltip />}
              cursor={{ fill: 'rgba(255,255,255,0.04)', radius: 6 }}
            />
            <Bar
              dataKey="percentage"
              radius={[6, 6, 0, 0]}
              maxBarSize={54}
              background={{ fill: 'rgba(255,255,255,0.03)', radius: 6 }}
              isAnimationActive
              animationDuration={650}
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.phaseId}
                  fill={ACCENT_HEX[entry.accent]}
                  fillOpacity={entry.percentage > 0 ? 0.9 : 0.35}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.06] pt-3 text-[11px]">
        {chartData.map((entry) => (
          <div key={entry.phaseId} className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-sm"
              style={{ backgroundColor: ACCENT_HEX[entry.accent] }}
            />
            <span className="font-mono text-zinc-400">{entry.axisLabel}</span>
            <span className="text-zinc-300">{entry.shortTitle}</span>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}
