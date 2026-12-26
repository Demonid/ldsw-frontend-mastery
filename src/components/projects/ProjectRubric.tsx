import { useMemo } from 'react';
import { Check, ClipboardList, Sparkles } from 'lucide-react';
import type {
  PhaseAccent,
  ProjectBonusChallenge,
  ProjectRubricItem,
} from '../../types';
import { Badge } from '../ui';

export interface ProjectRubricProps {
  rubric: ProjectRubricItem[];
  bonusChallenges: ProjectBonusChallenge[];
  completedRubric: string[];
  completedBonus: string[];
  accent: PhaseAccent;
  onToggleRubric: (itemId: string) => void;
  onToggleBonus: (itemId: string) => void;
}

const ACCENT_BAR_CLASS: Record<PhaseAccent, string> = {
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  indigo: 'bg-indigo-400',
};

const ACCENT_CHECK_CLASS: Record<PhaseAccent, string> = {
  cyan: 'border-cyan-400 bg-cyan-500 text-black',
  emerald: 'border-emerald-400 bg-emerald-500 text-black',
  indigo: 'border-indigo-400 bg-indigo-500 text-black',
};

const ACCENT_ROW_ACTIVE: Record<PhaseAccent, string> = {
  cyan: 'border-cyan-500/30 bg-cyan-500/[0.06] text-zinc-100',
  emerald: 'border-emerald-500/30 bg-emerald-500/[0.06] text-zinc-100',
  indigo: 'border-indigo-500/30 bg-indigo-500/[0.06] text-zinc-100',
};

export function ProjectRubric({
  rubric,
  bonusChallenges,
  completedRubric,
  completedBonus,
  accent,
  onToggleRubric,
  onToggleBonus,
}: ProjectRubricProps) {
  const groupedRubric = useMemo(() => {
    const groups: Array<{ category: string; items: ProjectRubricItem[] }> = [];
    const indexByCategory = new Map<string, number>();

    for (const item of rubric) {
      const existingIndex = indexByCategory.get(item.category);
      if (existingIndex === undefined) {
        indexByCategory.set(item.category, groups.length);
        groups.push({ category: item.category, items: [item] });
      } else {
        groups[existingIndex].items.push(item);
      }
    }

    return groups;
  }, [rubric]);

  const completedRubricSet = useMemo(() => new Set(completedRubric), [completedRubric]);
  const completedBonusSet = useMemo(() => new Set(completedBonus), [completedBonus]);

  const rubricDoneCount = rubric.reduce(
    (acc, item) => (completedRubricSet.has(item.id) ? acc + 1 : acc),
    0,
  );
  const bonusDoneCount = bonusChallenges.reduce(
    (acc, item) => (completedBonusSet.has(item.id) ? acc + 1 : acc),
    0,
  );

  return (
    <div className="space-y-5">
      {/* Rubric grouped by category */}
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            <h4 className="text-sm font-semibold text-zinc-100">
              Rúbrica de evaluación
            </h4>
          </div>
          <Badge
            variant={rubric.length > 0 && rubricDoneCount === rubric.length ? 'emerald' : 'neutral'}
            size="sm"
          >
            {rubricDoneCount} / {rubric.length} criterios
          </Badge>
        </div>

        <div className="space-y-3">
          {groupedRubric.map((group) => {
            const doneInGroup = group.items.reduce(
              (acc, item) => (completedRubricSet.has(item.id) ? acc + 1 : acc),
              0,
            );
            const pct =
              group.items.length > 0
                ? Math.round((doneInGroup / group.items.length) * 100)
                : 0;

            return (
              <div
                key={group.category}
                className="rounded-xl border border-white/[0.08] bg-[#111115]/55 p-3.5 sm:p-4"
              >
                <div className="mb-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      {group.category}
                    </h5>
                    <span className="font-mono text-xs text-zinc-400">
                      {doneInGroup}/{group.items.length}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct === 100 ? 'bg-emerald-400' : ACCENT_BAR_CLASS[accent]
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  {group.items.map((item) => {
                    const checked = completedRubricSet.has(item.id);
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                          checked
                            ? ACCENT_ROW_ACTIVE[accent]
                            : 'border-white/[0.05] bg-black/25 text-zinc-300 hover:border-white/[0.14]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleRubric(item.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            checked
                              ? ACCENT_CHECK_CLASS[accent]
                              : 'border-white/25 bg-black/50'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span className="text-sm leading-relaxed">{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bonus Challenges */}
      {bonusChallenges.length > 0 && (
        <section className="rounded-xl border border-amber-500/20 bg-amber-500/[0.04] p-3.5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <h4 className="text-sm font-semibold text-amber-100">
                Retos bonus (opcionales)
              </h4>
            </div>
            <Badge variant="amber" size="sm">
              {bonusDoneCount} / {bonusChallenges.length}
            </Badge>
          </div>

          <div className="space-y-2">
            {bonusChallenges.map((bonus) => {
              const checked = completedBonusSet.has(bonus.id);
              return (
                <label
                  key={bonus.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                    checked
                      ? 'border-amber-400/35 bg-amber-500/10 text-amber-50'
                      : 'border-white/[0.06] bg-black/25 text-zinc-300 hover:border-amber-500/25'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBonus(bonus.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-amber-400 bg-amber-400 text-black'
                        : 'border-white/25 bg-black/50'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <span className="text-sm leading-relaxed">{bonus.label}</span>
                </label>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
