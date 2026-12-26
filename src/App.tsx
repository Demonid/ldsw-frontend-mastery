import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CAPSTONE_PROJECTS,
  CHALLENGES,
  CURRICULUM_PHASES,
  createDemoProgressState,
} from './data';
import { useKeyboardShortcut, useProgress, useToast } from './hooks';
import type { MilestoneEvent, NavView } from './types';
import { AppShell } from './components/layout';
import { CommandPalette } from './components/command/CommandPalette';
import { SettingsModal } from './components/settings/SettingsModal';
import { ToastContainer } from './components/ui';
import { DashboardView } from './views/DashboardView';
import { RoadmapView } from './views/RoadmapView';
import { ChallengesView } from './views/ChallengesView';
import { ProjectsView } from './views/ProjectsView';

const VALID_VIEWS: ReadonlySet<NavView> = new Set([
  'dashboard',
  'roadmap',
  'challenges',
  'projects',
]);

function readViewFromHash(): NavView {
  if (typeof window === 'undefined') {
    return 'dashboard';
  }
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_VIEWS.has(raw as NavView) ? (raw as NavView) : 'dashboard';
}

const MILESTONE_LABELS: Record<MilestoneEvent['kind'], string> = {
  'topic-mastered': 'Tema dominado',
  'phase-completed': '¡Fase completada!',
  'challenge-solved': 'Reto resuelto',
  'project-completed': '¡Proyecto completado!',
};

export default function App() {
  const [activeView, setActiveView] = useState<NavView>(readViewFromHash);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedChallengeId, setSelectedChallengeId] = useState<string | null>(null);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const progress = useProgress(
    CURRICULUM_PHASES,
    CHALLENGES,
    CAPSTONE_PROJECTS,
    createDemoProgressState,
  );
  const toast = useToast();

  // Sincronización con hash para navegación sin romper base './' en GitHub Pages
  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(readViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleNavigate = useCallback((view: NavView) => {
    if (view !== 'roadmap') {
      setSelectedTopicId(null);
    }
    setActiveView(view);
    if (typeof window !== 'undefined' && window.location.hash !== `#${view}`) {
      window.history.replaceState(null, '', `#${view}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Atajo global Ctrl+K / Cmd+K para CommandPalette
  useKeyboardShortcut(
    {
      key: 'k',
      ctrlOrMeta: true,
      allowInInputs: true,
      preventDefault: true,
    },
    () => {
      setIsSettingsOpen(false);
      setIsCommandPaletteOpen((open) => !open);
    },
  );

  const handleMilestones = useCallback(
    (events: MilestoneEvent[]) => {
      for (const event of events) {
        toast.showToast({
          type: 'celebration',
          title: MILESTONE_LABELS[event.kind],
          description: event.subtitle
            ? `${event.title} · ${event.subtitle}`
            : event.title,
        });
      }
    },
    [toast],
  );

  const handleOpenTopic = useCallback(
    (topicId: string) => {
      setSelectedTopicId(topicId);
      handleNavigate('roadmap');
    },
    [handleNavigate],
  );

  const handleOpenChallenge = useCallback(
    (challengeId: string) => {
      setSelectedChallengeId(challengeId);
      handleNavigate('challenges');
    },
    [handleNavigate],
  );

  const handleOpenProject = useCallback(
    (projectId: string) => {
      setHighlightedProjectId(projectId);
      handleNavigate('projects');
    },
    [handleNavigate],
  );

  const handleLogStudySession = useCallback(() => {
    progress.logStudySession();
    toast.showToast({
      type: 'success',
      title: 'Sesión registrada',
      description: 'Se sumó actividad al mapa de calor de hoy.',
    });
  }, [progress, toast]);

  const handleLoadDemo = useCallback(() => {
    const loaded = progress.loadDemoProgress();
    if (loaded) {
      toast.showToast({
        type: 'celebration',
        title: 'Progreso demo cargado',
        description: 'Explora el dashboard, mapa de ruta, retos y proyectos con datos reales.',
      });
    } else {
      toast.showToast({
        type: 'error',
        title: 'No se pudo cargar el progreso demo',
        description: 'No se encontró el generador de datos de demostración.',
      });
    }
  }, [progress, toast]);

  const handleOpenSettings = useCallback(() => {
    setIsCommandPaletteOpen(false);
    setIsSettingsOpen(true);
  }, []);

  const handleCloseCommandPalette = useCallback(() => {
    setIsCommandPaletteOpen(false);
  }, []);

  const handleCloseSettings = useCallback(() => {
    setIsSettingsOpen(false);
  }, []);

  const showQuickDemo =
    progress.metrics.globalPercentage === 0 && progress.metrics.totalActivities === 0;

  return (
    <>
      <AppShell
        activeView={activeView}
        onNavigate={handleNavigate}
        globalPercentage={progress.metrics.globalPercentage}
        currentStreak={progress.metrics.currentStreak}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenSettings={handleOpenSettings}
        onLoadDemo={handleLoadDemo}
        showQuickDemo={showQuickDemo}
      >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          {activeView === 'dashboard' && (
            <DashboardView
              phases={CURRICULUM_PHASES}
              progress={progress}
              onOpenTopic={handleOpenTopic}
              onNavigate={handleNavigate}
              onLogStudySession={handleLogStudySession}
              onLoadDemo={handleLoadDemo}
            />
          )}

          {activeView === 'roadmap' && (
            <RoadmapView
              phases={CURRICULUM_PHASES}
              progress={progress}
              selectedTopicId={selectedTopicId}
              onSelectTopic={setSelectedTopicId}
              onMilestones={handleMilestones}
            />
          )}

          {activeView === 'challenges' && (
            <ChallengesView
              challenges={CHALLENGES}
              progress={progress}
              selectedChallengeId={selectedChallengeId}
              onSelectChallenge={setSelectedChallengeId}
              onMilestones={handleMilestones}
            />
          )}

          {activeView === 'projects' && (
            <ProjectsView
              projects={CAPSTONE_PROJECTS}
              phases={CURRICULUM_PHASES}
              progress={progress}
              highlightedProjectId={highlightedProjectId}
              onClearHighlight={() => setHighlightedProjectId(null)}
              onMilestones={handleMilestones}
            />
          )}
        </motion.div>
      </AnimatePresence>
      </AppShell>

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={handleCloseCommandPalette}
        phases={CURRICULUM_PHASES}
        challenges={CHALLENGES}
        projects={CAPSTONE_PROJECTS}
        onSelectTopic={handleOpenTopic}
        onSelectChallenge={handleOpenChallenge}
        onSelectProject={handleOpenProject}
        onNavigate={handleNavigate}
        onLogStudySession={handleLogStudySession}
        onLoadDemo={handleLoadDemo}
        onOpenSettings={handleOpenSettings}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={handleCloseSettings}
        progress={progress}
        onNotify={toast.showToast}
      />

      <ToastContainer
        toasts={toast.toasts}
        celebrationCount={toast.celebrationCount}
        onDismiss={toast.dismissToast}
      />
    </>
  );
}
