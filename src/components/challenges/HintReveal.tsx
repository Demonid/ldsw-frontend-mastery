import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  Lightbulb,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Badge, CodeBlock } from '../ui';

export interface HintRevealProps {
  hints: [string, string];
  solutionExplanation: string;
  solutionCode?: string;
  language: string;
  revealedHints: number;
  onRevealNext: () => void;
}

const STEP_LABELS = ['Pista 1', 'Pista 2', 'Solución'] as const;

export function HintReveal({
  hints,
  solutionExplanation,
  solutionCode,
  language,
  revealedHints,
  onRevealNext,
}: HintRevealProps) {
  const safeRevealed = Math.max(0, Math.min(3, Math.floor(revealedHints)));

  const nextActionLabel =
    safeRevealed === 0
      ? 'Revelar Pista 1'
      : safeRevealed === 1
        ? 'Revelar Pista 2'
        : 'Revelar explicación y solución';

  return (
    <section
      aria-label="Sistema progresivo de pistas"
      className="rounded-xl border border-white/[0.08] bg-[#111115]/70 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-300">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Pistas progresivas y solución
            </h3>
            <p className="text-xs text-zinc-400">
              Intenta resolverlo por tu cuenta antes de desbloquear cada nivel.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2" aria-label="Progreso de pistas reveladas">
          {STEP_LABELS.map((label, index) => {
            const isUnlocked = safeRevealed > index;
            return (
              <div
                key={label}
                className={`flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  isUnlocked
                    ? index === 2
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                    : 'border-white/[0.08] bg-white/[0.02] text-zinc-500'
                }`}
              >
                {isUnlocked ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                )}
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {safeRevealed > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3">
              {safeRevealed >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-lg border border-amber-500/20 bg-amber-500/[0.06] p-3.5"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <Badge variant="amber" size="sm">
                      Pista 1
                    </Badge>
                    <span className="text-xs text-amber-200/70">Enfoque inicial</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">{hints[0]}</p>
                </motion.div>
              )}

              {safeRevealed >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-lg border border-cyan-500/20 bg-cyan-500/[0.06] p-3.5"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <Badge variant="cyan" size="sm">
                      Pista 2
                    </Badge>
                    <span className="text-xs text-cyan-200/70">Clave técnica</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">{hints[1]}</p>
                </motion.div>
              )}

              {safeRevealed >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-3 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.05] p-4"
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="emerald" size="sm">
                      <Sparkles className="mr-1 h-3 w-3" aria-hidden="true" />
                      Explicación y solución
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">
                    {solutionExplanation}
                  </p>
                  {solutionCode && (
                    <CodeBlock
                      code={solutionCode}
                      language={language}
                      title="Solución de referencia"
                      maxHeightClass="max-h-[420px]"
                    />
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {safeRevealed < 3 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
          <p className="text-xs text-zinc-500">
            {safeRevealed === 0
              ? 'Todas las pistas están ocultas por defecto.'
              : safeRevealed === 1
                ? 'Has desbloqueado 1 de 2 pistas.'
                : 'Último paso: se revelará la explicación completa.'}
          </p>
          <button
            type="button"
            onClick={onRevealNext}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
              safeRevealed === 2
                ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{nextActionLabel}</span>
          </button>
        </div>
      )}
    </section>
  );
}
