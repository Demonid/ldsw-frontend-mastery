import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Code2,
  CornerDownLeft,
  FolderGit2,
  LayoutDashboard,
  Map,
  PlusCircle,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import type { CapstoneProject, Challenge, NavView, Phase } from '../../types';
import { useBodyScrollLock } from '../../hooks';

export interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  phases: Phase[];
  challenges: Challenge[];
  projects: CapstoneProject[];
  onSelectTopic: (topicId: string) => void;
  onSelectChallenge: (challengeId: string) => void;
  onSelectProject: (projectId: string) => void;
  onNavigate: (view: NavView) => void;
  onLogStudySession: () => void;
  onLoadDemo: () => void;
  onOpenSettings: () => void;
}

type CommandGroup = 'Acciones rápidas' | 'Temas' | 'Retos' | 'Proyectos';

interface CommandItem {
  id: string;
  group: CommandGroup;
  title: string;
  subtitle: string;
  keywords: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  onExecute: () => void;
}

const GROUP_ORDER: CommandGroup[] = [
  'Acciones rápidas',
  'Temas',
  'Retos',
  'Proyectos',
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const CATEGORY_LABELS: Record<Challenge['category'], string> = {
  'vanilla-js': 'Vanilla JS',
  'css-layout': 'CSS Layout',
  debugging: 'Debugging',
  'react-ts': 'React + TS',
  'backend-db': 'Backend & BD',
  'mobile-iot-cloud': 'Móvil, IoT & Cloud',
};

export function CommandPalette({
  isOpen,
  onClose,
  phases,
  challenges,
  projects,
  onSelectTopic,
  onSelectChallenge,
  onSelectProject,
  onNavigate,
  onLogStudySession,
  onLoadDemo,
  onOpenSettings,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const allItems = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: 'action-dashboard',
        group: 'Acciones rápidas',
        title: 'Ir a Dashboard',
        subtitle: 'Métricas globales, radar de habilidades y racha',
        keywords: 'inicio dashboard resumen metricas kpi',
        badge: 'Navegar',
        icon: LayoutDashboard,
        accentClass: 'text-cyan-400',
        onExecute: () => onNavigate('dashboard'),
      },
      {
        id: 'action-roadmap',
        group: 'Acciones rápidas',
        title: 'Ir a Mapa de Ruta',
        subtitle: 'Explorar fases, semestres y materias de UDGVirtual',
        keywords: 'roadmap mapa ruta fases semestres materias temas curriculum udg',
        badge: 'Navegar',
        icon: Map,
        accentClass: 'text-cyan-400',
        onExecute: () => onNavigate('roadmap'),
      },
      {
        id: 'action-challenges',
        group: 'Acciones rápidas',
        title: 'Ir a Código Propio',
        subtitle: 'Retos prácticos de toda la carrera sin atajos ni IA',
        keywords: 'retos challenges codigo propio practica backend mysql mongodb iot',
        badge: 'Navegar',
        icon: Code2,
        accentClass: 'text-emerald-400',
        onExecute: () => onNavigate('challenges'),
      },
      {
        id: 'action-projects',
        group: 'Acciones rápidas',
        title: 'Ir a Proyectos',
        subtitle: 'Proyectos integradores I–VIII y rúbricas técnicas',
        keywords: 'proyectos capstone portafolio rubrica integrador',
        badge: 'Navegar',
        icon: FolderGit2,
        accentClass: 'text-indigo-400',
        onExecute: () => onNavigate('projects'),
      },
      {
        id: 'action-log-session',
        group: 'Acciones rápidas',
        title: 'Registrar sesión de estudio hoy',
        subtitle: 'Suma +1 actividad al heatmap y mantiene tu racha',
        keywords: 'registrar sesion estudio hoy actividad racha streak',
        badge: 'Acción',
        icon: PlusCircle,
        accentClass: 'text-emerald-400',
        onExecute: onLogStudySession,
      },
      {
        id: 'action-load-demo',
        group: 'Acciones rápidas',
        title: 'Cargar progreso demo',
        subtitle: 'Poblar métricas y heatmap con datos de ejemplo',
        keywords: 'demo ejemplo cargar datos prueba',
        badge: 'Acción',
        icon: Sparkles,
        accentClass: 'text-amber-400',
        onExecute: onLoadDemo,
      },
      {
        id: 'action-settings',
        group: 'Acciones rápidas',
        title: 'Abrir Configuración / JSON',
        subtitle: 'Exportar, importar o reiniciar tu progreso',
        keywords: 'configuracion settings json exportar importar respaldo reset',
        badge: 'Sistema',
        icon: Settings,
        accentClass: 'text-zinc-300',
        onExecute: onOpenSettings,
      },
    ];

    const topicItems: CommandItem[] = phases.flatMap((phase) =>
      phase.topics.map((topic) => ({
        id: `topic-${topic.id}`,
        group: 'Temas' as const,
        title: topic.title,
        subtitle: [
          `Fase ${phase.number} · ${phase.shortTitle}`,
          topic.officialCourse ? topic.officialCourse : null,
          `${topic.difficulty} · ${topic.estimatedHours}h`,
        ]
          .filter(Boolean)
          .join(' · '),
        keywords: [
          topic.title,
          topic.summary,
          topic.tags.join(' '),
          topic.officialCourse ?? '',
          topic.formationArea ?? '',
          topic.semester !== undefined ? `sem ${topic.semester} semestre ${topic.semester}` : '',
          phase.title,
          phase.shortTitle,
          `fase ${phase.number}`,
          topic.difficulty,
        ].join(' '),
        badge: topic.semester !== undefined ? `Sem ${topic.semester}` : topic.difficulty,
        icon: BookOpen,
        accentClass:
          phase.accent === 'emerald'
            ? 'text-emerald-400'
            : phase.accent === 'indigo'
              ? 'text-indigo-400'
              : 'text-cyan-400',
        onExecute: () => onSelectTopic(topic.id),
      })),
    );

    const challengeItems: CommandItem[] = challenges.map((challenge) => ({
      id: `challenge-${challenge.id}`,
      group: 'Retos' as const,
      title: challenge.title,
      subtitle: `${CATEGORY_LABELS[challenge.category]} · ${challenge.objective}`,
      keywords: [
        challenge.title,
        challenge.category,
        CATEGORY_LABELS[challenge.category],
        challenge.objective,
        challenge.difficulty,
        challenge.language,
      ].join(' '),
      badge: CATEGORY_LABELS[challenge.category],
      icon: Code2,
      accentClass: 'text-emerald-400',
      onExecute: () => onSelectChallenge(challenge.id),
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Proyectos' as const,
      title: project.title,
      subtitle: `${project.ldswEquivalent} · ${project.allowedStack.slice(0, 3).join(', ')}`,
      keywords: [
        project.title,
        project.tagline,
        project.ldswEquivalent,
        project.allowedStack.join(' '),
        project.difficulty,
      ].join(' '),
      badge: `P${project.number}`,
      icon: FolderGit2,
      accentClass: 'text-indigo-400',
      onExecute: () => onSelectProject(project.id),
    }));

    return [...actions, ...topicItems, ...challengeItems, ...projectItems];
  }, [
    challenges,
    onLoadDemo,
    onLogStudySession,
    onNavigate,
    onOpenSettings,
    onSelectChallenge,
    onSelectProject,
    onSelectTopic,
    phases,
    projects,
  ]);

  const filteredItems = useMemo<CommandItem[]>(() => {
    const normalized = normalizeText(query.trim());
    if (!normalized) {
      const actions = allItems.filter((item) => item.group === 'Acciones rápidas');
      const topics = allItems.filter((item) => item.group === 'Temas').slice(0, 5);
      const challengeSlice = allItems.filter((item) => item.group === 'Retos').slice(0, 4);
      const projectSlice = allItems.filter((item) => item.group === 'Proyectos').slice(0, 4);
      return [...actions, ...topics, ...challengeSlice, ...projectSlice];
    }

    const tokens = normalized.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      const haystack = normalizeText(`${item.title} ${item.subtitle} ${item.keywords}`);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [allItems, query]);

  const groupedSections = useMemo(() => {
    let runningIndex = 0;
    return GROUP_ORDER.map((group) => {
      const entries = filteredItems
        .filter((item) => item.group === group)
        .map((item) => {
          const flatIndex = runningIndex;
          runningIndex += 1;
          return { item, flatIndex };
        });
      return { group, entries };
    }).filter((section) => section.entries.length > 0);
  }, [filteredItems]);

  const orderedItems = useMemo(
    () => groupedSections.flatMap((section) => section.entries.map((entry) => entry.item)),
    [groupedSections],
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleGlobalKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => {
      window.removeEventListener('keydown', handleGlobalKey);
    };
  }, [isOpen]);

  useEffect(() => {
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  const executeItem = (item: CommandItem | undefined) => {
    if (!item) return;
    onClose();
    item.onExecute();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (orderedItems.length === 0) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + orderedItems.length) % orderedItems.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      executeItem(orderedItems[activeIndex]);
    }
  };

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="command-palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: 'none' }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Paleta de comandos"
        >
          <motion.div
            key="command-palette-panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0A0A0C] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.95)]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-cyan-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Busca temas, retos, proyectos o acciones..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 outline-none"
                aria-label="Buscar comandos"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200"
                  aria-label="Limpiar búsqueda"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
              <kbd className="hidden shrink-0 rounded border border-white/[0.1] bg-[#111115] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 sm:inline-block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {groupedSections.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Search className="mb-2.5 h-6 w-6 text-zinc-600" />
                  <p className="text-sm font-medium text-zinc-300">
                    Sin resultados para &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Prueba con un tag, nombre de fase, categoría de reto o tecnología.
                  </p>
                </div>
              ) : (
                groupedSections.map((section) => (
                  <div key={section.group} className="mb-2 last:mb-0">
                    <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                      {section.group}
                    </p>
                    <div className="space-y-0.5">
                      {section.entries.map(({ item, flatIndex }) => {
                        const Icon = item.icon;
                        const isActive = flatIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[flatIndex] = el;
                            }}
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            onClick={() => executeItem(item)}
                            className={[
                              'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                              isActive
                                ? 'bg-white/[0.07] text-zinc-50'
                                : 'text-zinc-300 hover:bg-white/[0.04]',
                            ].join(' ')}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={[
                                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border',
                                  isActive
                                    ? 'border-white/[0.12] bg-[#111115]'
                                    : 'border-white/[0.06] bg-white/[0.02]',
                                  item.accentClass,
                                ].join(' ')}
                              >
                                <Icon className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-zinc-100">
                                  {item.title}
                                </p>
                                <p className="truncate text-xs text-zinc-500">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            <div className="flex shrink-0 items-center gap-2">
                              {item.badge ? (
                                <span className="hidden rounded border border-white/[0.08] bg-[#111115] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
                                  {item.badge}
                                </span>
                              ) : null}
                              {isActive ? (
                                <CornerDownLeft className="h-3.5 w-3.5 text-cyan-400" />
                              ) : null}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#111115]/60 px-4 py-2 font-mono text-[10px] text-zinc-500">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/[0.1] bg-black/50 px-1 py-0.5 text-zinc-400">
                    ↑↓
                  </kbd>
                  Navegar
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/[0.1] bg-black/50 px-1 py-0.5 text-zinc-400">
                    ↵
                  </kbd>
                  Ejecutar
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/[0.1] bg-black/50 px-1 py-0.5 text-zinc-400">
                    ESC
                  </kbd>
                  Cerrar
                </span>
              </div>
              <span className="tabular-nums">
                {orderedItems.length}{' '}
                {orderedItems.length === 1 ? 'resultado' : 'resultados'}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
