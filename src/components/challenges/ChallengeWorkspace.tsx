import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bug,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Code2,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  NotebookPen,
  Save,
  Target,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CHALLENGE_CATEGORY_META } from '../../data';
import type { Challenge, ChallengeCategory, ChallengeProgress, Difficulty } from '../../types';
import { Badge, CodeBlock, SpotlightCard } from '../ui';
import { HintReveal } from './HintReveal';

export interface ChallengeWorkspaceProps {
  challenge: Challenge;
  progress: ChallengeProgress;
  onRevealNextHint: () => void;
  onToggleChecklist: (itemId: string) => void;
  onChangeNotes: (notes: string) => void;
  onToggleSolved: () => void;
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

const CATEGORY_ACCENT: Record<ChallengeCategory, 'cyan' | 'emerald' | 'indigo'> = {
  'vanilla-js': 'cyan',
  'css-layout': 'indigo',
  debugging: 'cyan',
  'react-ts': 'emerald',
  'backend-db': 'indigo',
  'mobile-iot-cloud': 'emerald',
};

const CATEGORY_ICON: Record<ChallengeCategory, LucideIcon> = {
  'vanilla-js': Code2,
  'css-layout': LayoutGrid,
  debugging: Bug,
  'react-ts': Layers,
  'backend-db': Database,
  'mobile-iot-cloud': Cpu,
};

export function ChallengeWorkspace({
  challenge,
  progress,
  onRevealNextHint,
  onToggleChecklist,
  onChangeNotes,
  onToggleSolved,
}: ChallengeWorkspaceProps) {
  const categoryMeta = CHALLENGE_CATEGORY_META[challenge.category];
  const CategoryIcon = CATEGORY_ICON[challenge.category];
  const [draftNotes, setDraftNotes] = useState(progress.notes);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveTimerRef = useRef<number | null>(null);
  const draftNotesRef = useRef(progress.notes);
  const lastCommittedRef = useRef(progress.notes);
  const onChangeNotesRef = useRef(onChangeNotes);

  onChangeNotesRef.current = onChangeNotes;

  useEffect(() => {
    setDraftNotes(progress.notes);
    draftNotesRef.current = progress.notes;
    lastCommittedRef.current = progress.notes;
    setSaveStatus('idle');
  }, [challenge.id, progress.notes]);

  useEffect(() => {
    const commitForChallenge = onChangeNotesRef.current;
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
        if (draftNotesRef.current !== lastCommittedRef.current) {
          lastCommittedRef.current = draftNotesRef.current;
          commitForChallenge(draftNotesRef.current);
        }
      }
    };
  }, [challenge.id]);

  const flushNotes = (nextValue: string) => {
    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    draftNotesRef.current = nextValue;
    if (nextValue !== lastCommittedRef.current) {
      lastCommittedRef.current = nextValue;
      onChangeNotesRef.current(nextValue);
      setSaveStatus('saved');
    }
  };

  const handleNotesChange = (nextValue: string) => {
    setDraftNotes(nextValue);
    draftNotesRef.current = nextValue;
    setSaveStatus('saving');

    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = window.setTimeout(() => {
      lastCommittedRef.current = nextValue;
      onChangeNotesRef.current(nextValue);
      setSaveStatus('saved');
      saveTimerRef.current = null;
    }, 300);
  };

  const checkedCount = challenge.checklist.reduce(
    (acc, item) => (progress.checkedItems.includes(item.id) ? acc + 1 : acc),
    0,
  );
  const allChecked =
    challenge.checklist.length > 0 && checkedCount === challenge.checklist.length;

  return (
    <SpotlightCard
      accent={CATEGORY_ACCENT[challenge.category]}
      className="rounded-2xl p-5 sm:p-7"
    >
      <div className="space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={CATEGORY_BADGE[challenge.category]} size="sm">
                <CategoryIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                {categoryMeta.label}
              </Badge>
              <Badge variant={DIFFICULTY_BADGE[challenge.difficulty]} size="sm">
                {challenge.difficulty}
              </Badge>
              <Badge variant="neutral" size="sm">
                <Clock className="mr-1 h-3 w-3" aria-hidden="true" />
                {challenge.estimatedMinutes} min
              </Badge>
              {progress.solved && (
                <Badge variant="emerald" size="sm">
                  <CheckCircle2 className="mr-1 h-3 w-3" aria-hidden="true" />
                  Resuelto
                </Badge>
              )}
            </div>

            <h2 className="text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
              {challenge.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleSolved}
            aria-pressed={progress.solved}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
              progress.solved
                ? 'border-emerald-500/45 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                : 'border-cyan-500/40 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{progress.solved ? 'Resuelto' : 'Marcar como resuelto'}</span>
          </button>
        </header>

        {/* Technical objective */}
        <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.05] p-4">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Objetivo técnico</span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-200">{challenge.objective}</p>
        </div>

        {/* Prompt */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Enunciado
          </h3>
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
            {challenge.prompt}
          </p>
        </section>

        {/* Starter Code */}
        <section className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Código inicial
          </h3>
          <CodeBlock
            code={challenge.starterCode}
            language={challenge.language}
            title={`${challenge.id} · ${challenge.language.toUpperCase()}`}
            maxHeightClass="max-h-[460px]"
          />
        </section>

        {/* Edge cases */}
        {challenge.edgeCases.length > 0 && (
          <section className="rounded-xl border border-amber-500/15 bg-amber-500/[0.04] p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <h3>Casos borde a considerar</h3>
            </div>
            <ul className="space-y-2">
              {challenge.edgeCases.map((edgeCase, index) => (
                <li
                  key={`${challenge.id}-edge-${index}`}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80"
                  />
                  <span>{edgeCase}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Hints */}
        <HintReveal
          hints={challenge.hints}
          solutionExplanation={challenge.solutionExplanation}
          solutionCode={challenge.solutionCode}
          language={challenge.language}
          revealedHints={progress.revealedHints}
          onRevealNext={onRevealNextHint}
        />

        {/* Verification checklist */}
        <section className="rounded-xl border border-white/[0.08] bg-[#111115]/60 p-4 sm:p-5">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-zinc-100">
                Checklist de verificación autónoma
              </h3>
            </div>
            <Badge variant={allChecked ? 'emerald' : 'neutral'} size="sm">
              {checkedCount} / {challenge.checklist.length}
            </Badge>
          </div>

          <div className="space-y-2">
            {challenge.checklist.map((item) => {
              const checked = progress.checkedItems.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 transition-colors ${
                    checked
                      ? 'border-emerald-500/30 bg-emerald-500/[0.07] text-emerald-100'
                      : 'border-white/[0.06] bg-white/[0.02] text-zinc-300 hover:border-white/[0.14]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklist(item.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-emerald-400 bg-emerald-500 text-black'
                        : 'border-white/25 bg-black/40'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-sm leading-snug ${
                      checked ? 'line-through decoration-emerald-400/50 opacity-85' : ''
                    }`}
                  >
                    {item.label}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Personal notes */}
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`challenge-notes-${challenge.id}`}
              className="flex items-center gap-2 text-sm font-semibold text-zinc-100"
            >
              <NotebookPen className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>Notas propias y aprendizaje</span>
            </label>
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <Save className="h-3 w-3" aria-hidden="true" />
              {saveStatus === 'saving'
                ? 'Guardando...'
                : saveStatus === 'saved'
                  ? 'Guardado automáticamente'
                  : 'Autoguardado activo'}
            </span>
          </div>

          <textarea
            id={`challenge-notes-${challenge.id}`}
            value={draftNotes}
            onChange={(event) => handleNotesChange(event.target.value)}
            onBlur={(event) => flushNotes(event.target.value)}
            rows={4}
            placeholder="Documenta tu razonamiento, qué falló al principio, complejidad temporal o casos borde que descubriste..."
            className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#060608] px-3.5 py-3 font-mono text-xs leading-relaxed text-zinc-200 placeholder:text-zinc-600 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
          />
        </section>

        {/* Footer action */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
          <p className="text-xs text-zinc-500">
            {progress.solved && progress.solvedAt
              ? `Completado el ${new Intl.DateTimeFormat('es-ES', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                }).format(new Date(progress.solvedAt))}.`
              : 'Cuando tu solución supere los casos borde y tu verificación, marca el reto como resuelto.'}
          </p>

          <button
            type="button"
            onClick={onToggleSolved}
            aria-pressed={progress.solved}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
              progress.solved
                ? 'border-emerald-500/45 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                : 'border-cyan-500/40 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{progress.solved ? 'Resuelto' : 'Marcar como resuelto'}</span>
          </button>
        </div>
      </div>
    </SpotlightCard>
  );
}
