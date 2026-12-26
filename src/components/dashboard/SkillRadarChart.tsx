import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Badge, SpotlightCard } from '../../components/ui';
import type { RadarDatum } from '../../types';

export interface SkillRadarChartProps {
  data: RadarDatum[];
}

interface RadarTooltipPayloadItem {
  payload?: RadarDatum;
}

interface CustomRadarTooltipProps {
  active?: boolean;
  payload?: RadarTooltipPayloadItem[];
}

function CustomRadarTooltip({ active, payload }: CustomRadarTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const datum = payload[0]?.payload;
  if (!datum) {
    return null;
  }

  return (
    <div className="rounded-lg border border-white/10 bg-[#111115]/95 px-3 py-2 shadow-xl backdrop-blur-md">
      <p className="text-xs font-semibold text-zinc-100">{datum.axis}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="font-mono text-sm font-semibold text-cyan-400">
          {datum.score}%
        </span>
        <span className="text-[11px] text-zinc-400">
          {datum.mastered} / {datum.total} dominados
        </span>
      </div>
    </div>
  );
}

export function SkillRadarChart({ data }: SkillRadarChartProps) {
  const allZero = data.every((item) => item.score === 0);

  return (
    <SpotlightCard accent="cyan" className="flex h-full flex-col rounded-xl p-5">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-zinc-100">
            Radar de Competencias
          </h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Balance técnico en los {data.length} {data.length === 1 ? 'eje' : 'ejes'} de la carrera LDSW (UDGVirtual)
          </p>
        </div>
        {allZero ? (
          <Badge variant="neutral" size="sm">
            En espera de datos
          </Badge>
        ) : (
          <Badge variant="cyan" size="sm">
            Activo · {data.length} {data.length === 1 ? 'eje' : 'ejes'}
          </Badge>
        )}
      </div>

      <div className="relative h-[300px] w-full">
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart
            cx="50%"
            cy="52%"
            outerRadius="72%"
            data={data}
            margin={{ top: 12, right: 24, bottom: 12, left: 24 }}
          >
            <PolarGrid stroke="rgba(255,255,255,0.09)" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{
                fill: '#a1a1aa',
                fontSize: 12,
                fontFamily: 'Inter, system-ui, sans-serif',
              }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tickCount={5}
              axisLine={false}
              tick={{
                fill: '#52525b',
                fontSize: 10,
                fontFamily: 'JetBrains Mono, ui-monospace, monospace',
              }}
            />
            <Radar
              name="Dominio"
              dataKey="score"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="#06b6d4"
              fillOpacity={0.22}
              dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#67e8f9', stroke: '#083344', strokeWidth: 2 }}
              isAnimationActive
              animationDuration={650}
            />
            <Tooltip content={<CustomRadarTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {allZero ? (
        <p className="mt-2 border-t border-white/[0.06] pt-3 text-center text-xs text-zinc-500">
          Marca temas como <span className="text-zinc-300">Estudiando</span> o{' '}
          <span className="text-zinc-300">Dominado</span> para proyectar tu perfil de
          habilidades.
        </p>
      ) : (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-[11px] text-zinc-400">
          {data.map((axis) => (
            <span key={axis.phaseId} className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
              <span className="text-zinc-400">{axis.axis}:</span>
              <span className="font-mono text-zinc-200">{axis.score}%</span>
            </span>
          ))}
        </div>
      )}
    </SpotlightCard>
  );
}
