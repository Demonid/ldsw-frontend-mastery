import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Flame,
  FolderGit2,
  LayoutDashboard,
  Map,
  Search,
  Settings,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { NavView } from '../../types';

export interface NavItemConfig {
  id: NavView;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Inicio',
    icon: LayoutDashboard,
  },
  {
    id: 'roadmap',
    label: 'Mapa de Ruta',
    shortLabel: 'Ruta',
    icon: Map,
  },
  {
    id: 'challenges',
    label: 'Código Propio',
    shortLabel: 'Retos',
    icon: Code2,
  },
  {
    id: 'projects',
    label: 'Proyectos',
    shortLabel: 'Proyectos',
    icon: FolderGit2,
  },
];

export interface SidebarProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  globalPercentage: number;
  currentStreak: number;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
  onLoadDemo?: () => void;
  showQuickDemo?: boolean;
}

export function Sidebar({
  activeView,
  onNavigate,
  globalPercentage,
  currentStreak,
  onOpenCommandPalette,
  onOpenSettings,
  onLoadDemo,
  showQuickDemo = false,
}: SidebarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(globalPercentage)));

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-white/[0.08] bg-[#0A0A0C]/95 backdrop-blur-xl md:flex">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/[0.08] px-5">
        <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-gradient-to-br from-cyan-500/20 via-indigo-500/10 to-transparent text-cyan-300 shadow-[0_0_20px_-8px_rgba(6,182,212,0.55)]">
          <Terminal className="h-4 w-4" />
        </div>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold tracking-tight text-zinc-100">
            LDSW Mastery
          </p>
          <p className="truncate font-mono text-[9.5px] tracking-tight text-zinc-500">
            UDGVirtual · 8 Semestres · 336 cr.
          </p>
        </div>
      </div>

      {/* Command trigger */}
      <div className="px-3.5 pt-4 pb-2">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="group flex w-full items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#111115]/90 px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-white/[0.16] hover:bg-[#111115] hover:text-zinc-200"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-cyan-400" />
            <span>Buscar...</span>
          </span>
          <kbd className="rounded border border-white/[0.1] bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-3" aria-label="Navegación principal">
        <p className="mb-2 px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
          Workspace
        </p>
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={[
                    'relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-zinc-50'
                      : 'text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200',
                  ].join(' ')}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavDesktop"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-white/[0.1] bg-white/[0.06]"
                    >
                      <span
                        className="absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                        aria-hidden="true"
                      />
                    </motion.span>
                  ) : null}
                  <Icon
                    className={[
                      'relative z-10 h-4 w-4 shrink-0 transition-colors',
                      isActive ? 'text-cyan-400' : 'text-zinc-500',
                    ].join(' ')}
                  />
                  <span className="relative z-10 truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Progress & quick actions */}
      <div className="shrink-0 space-y-3 border-t border-white/[0.08] p-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#111115]/80 p-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400">Progreso global</span>
            <span className="font-mono font-semibold text-zinc-100 tabular-nums">
              {clamped}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-indigo-400"
              initial={{ width: 0 }}
              animate={{ width: `${clamped}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <Flame
                className={[
                  'h-3.5 w-3.5',
                  currentStreak > 0 ? 'text-amber-400' : 'text-zinc-600',
                ].join(' ')}
              />
              <span>Racha activa</span>
            </span>
            <span className="font-mono font-medium text-zinc-300 tabular-nums">
              {currentStreak} {currentStreak === 1 ? 'día' : 'días'}
            </span>
          </div>
        </div>

        {showQuickDemo && onLoadDemo ? (
          <button
            type="button"
            onClick={onLoadDemo}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-2 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/15"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Cargar demo rápido</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={onOpenSettings}
          className="flex w-full items-center gap-2.5 rounded-lg border border-transparent px-2.5 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-zinc-100"
        >
          <Settings className="h-4 w-4 shrink-0 text-zinc-500" />
          <span className="truncate">Configuración / JSON</span>
        </button>
      </div>
    </aside>
  );
}
