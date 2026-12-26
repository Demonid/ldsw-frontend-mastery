import {
  Bug,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  Lightbulb,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CHALLENGE_CATEGORY_META } from '../../data';
import type { Challenge, ChallengeCategory, ChallengeProgress, Difficulty } from '../../types';
import { Badge } from '../ui';

export interface ChallengeCardProps {
  challenge: Challenge;
  progress: ChallengeProgress;
  isSelected: boolean;
  onSelect: () => void;
}

const DIFFICULTY_BADGE: Record<Difficulty, 'emerald' | 'amber' | 'rose'> = {
  Básico: 'emerald',
  Intermedio: 'amber',
  Avanzado: 'rose',
};

const CATEGORY_BADGE: Record<ChallengeCategory, 'cyan' | 'indigo' | 'amber' | 'emerald'> = {
  'vanilla-js': 'cyan',
  'css-layout': 'indigo',
  debugging: 'amber',
  'react-ts': 'emerald',
  'backend-db': 'indigo',
  'mobile-iot-cloud': 'cyan',
};

const CATEGORY_ICON: Record<ChallengeCategory, LucideIcon> = {
  'vanilla-js': Code2,
  'css-layout': LayoutGrid,
  debugging: Bug,
  'react-ts': Layers,
  'backend-db': Database,
  'mobile-iot-cloud': Cpu,
};

export function ChallengeCard({
  challenge,
  progress,
  isSelected,
  onSelect,
}: ChallengeCardProps) {
  const categoryMeta = CHALLENGE_CATEGORY_META[challenge.category];
  const CategoryIcon = CATEGORY_ICON[challenge.category];
  const checkedCount = challenge.checklist.reduce(
    (acc, item) => (progress.checkedItems.includes(item.id) ? acc + 1 : acc),
    0,
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group relative w-full rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
        isSelected
          ? 'border-cyan-400/45 bg-[#111115] shadow-[0_0_24px_-12px_rgba(6,182,212,0.5)]'
          : 'border-white/[0.08] bg-[#0A0A0C] hover:border-white/[0.16] hover:bg-[#111115]/70'
      }`}
    >
      {isSelected && (
        <span
          aria-hidden="true"
          className="absolute inset-y-3 left-0 w-0.5 rounded-r bg-cyan-400"
        />
      )}

      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0">
          {progress.solved ? (
            <CheckCircle2
              className="h-4 w-4 text-emerald-400"
              aria-label="Reto resuelto"
            />
          ) : (
            <Circle
              className={`h-4 w-4 transition-colors ${
                isSelected
                  ? 'text-cyan-400/80'
                  : 'text-zinc-600 group-hover:text-zinc-400'
              }`}
              aria-label="Reto pendiente"
            />
          )}
        </span>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <Badge variant={CATEGORY_BADGE[challenge.category]} size="sm">
              <CategoryIcon className="mr-1 h-3 w-3" aria-hidden="true" />
              {categoryMeta.shortLabel}
            </Badge>
            <Badge variant={DIFFICULTY_BADGE[challenge.difficulty]} size="sm">
              {challenge.difficulty}
            </Badge>
          </div>

          <h3
            className={`text-sm font-semibold leading-snug transition-colors ${
              isSelected
                ? 'text-zinc-50'
                : progress.solved
                  ? 'text-zinc-200'
                  : 'text-zinc-300 group-hover:text-zinc-100'
            }`}
          >
            {challenge.title}
          </h3>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {challenge.estimatedMinutes} min
            </span>

            {checkedCount > 0 && (
              <span className="inline-flex items-center gap-1 text-emerald-400/90">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                {checkedCount}/{challenge.checklist.length}
              </span>
            )}

            {progress.revealedHints > 0 && (
              <span className="inline-flex items-center gap-1 text-amber-300/80">
                <Lightbulb className="h-3 w-3" aria-hidden="true" />
                {progress.revealedHints >= 3
                  ? 'Solución vista'
                  : `${progress.revealedHints}/2 pistas`}
              </span>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}
