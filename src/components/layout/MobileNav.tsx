import { motion } from 'framer-motion';
import { Search, Settings, Terminal } from 'lucide-react';
import type { NavView } from '../../types';
import { NAV_ITEMS } from './Sidebar';

export interface MobileNavProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  globalPercentage: number;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
}

export function MobileNav({
  activeView,
  onNavigate,
  globalPercentage,
  onOpenCommandPalette,
  onOpenSettings,
}: MobileNavProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(globalPercentage)));

  return (
    <>
      {/* Top compact header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0A0A0C]/90 px-4 backdrop-blur-xl md:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
            <Terminal className="h-3.5 w-3.5" />
          </div>
          <span className="truncate text-sm font-semibold tracking-tight text-zinc-100">
            LDSW Frontend
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-md border border-white/[0.08] bg-[#111115] px-2 py-1 font-mono text-[11px] font-medium text-cyan-300 tabular-nums">
            {clamped}%
          </span>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#111115] text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-white"
            aria-label="Abrir buscador"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#111115] text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-white"
            aria-label="Abrir configuración"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Bottom fixed navigation */}
      <nav
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-white/[0.08] bg-[#0A0A0C]/95 backdrop-blur-xl md:hidden"
        aria-label="Navegación móvil"
      >
        <ul className="grid grid-cols-4 px-2 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={[
                    'relative flex w-full flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition-colors',
                    isActive ? 'text-cyan-300' : 'text-zinc-500 hover:text-zinc-300',
                  ].join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavMobile"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.08] bg-white/[0.05]"
                    >
                      <span
                        className="absolute top-0 right-5 left-5 h-[2px] rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                    </motion.span>
                  ) : null}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" />
                  <span className="relative z-10 leading-none">{item.shortLabel}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
