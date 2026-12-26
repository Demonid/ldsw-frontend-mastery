import type { Phase, PhaseAccent, Topic, TopicStatus } from './curriculum';

export interface TopicProgress {
  status: TopicStatus;
  completedSubSkills: string[];
  notes: string;
  updatedAt: string;
}

export interface ChallengeProgress {
  solved: boolean;
  revealedHints: number;
  checkedItems: string[];
  notes: string;
  solvedAt?: string;
}

export interface ProjectProgress {
  completedRubric: string[];
  completedBonus: string[];
  repoUrl: string;
  liveUrl: string;
  notes?: string;
  updatedAt: string;
}

export type ActivityLog = Record<string, number>;

export interface ProgressState {
  version: number;
  topics: Record<string, TopicProgress>;
  challenges: Record<string, ChallengeProgress>;
  projects: Record<string, ProjectProgress>;
  activity: ActivityLog;
  updatedAt: string;
}

export type NavView = 'dashboard' | 'roadmap' | 'challenges' | 'projects';

export type ToastType = 'info' | 'success' | 'celebration' | 'error';

export interface ToastItem {
  id: string;
  type: ToastType;
  title: string;
  description?: string;
  duration?: number;
}

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  label: string;
  isFuture: boolean;
}

export interface HeatmapWeek {
  weekIndex: number;
  days: HeatmapDay[];
}

export interface RadarDatum {
  axis: string;
  phaseId: string;
  score: number;
  fullMark: 100;
  mastered: number;
  total: number;
}

export interface PhaseProgressDatum {
  phaseId: string;
  phaseNumber: number;
  name: string;
  shortTitle: string;
  accent: PhaseAccent;
  percentage: number;
  mastered: number;
  studying: number;
  total: number;
}

export interface MilestoneEvent {
  kind:
    | 'topic-mastered'
    | 'phase-completed'
    | 'challenge-solved'
    | 'project-completed';
  id: string;
  title: string;
  subtitle?: string;
}

export interface ProgressMetrics {
  globalPercentage: number;
  masteredTopics: number;
  studyingTopics: number;
  totalTopics: number;
  currentPhase: Phase | null;
  currentPhaseNumber: number;
  estimatedHoursInvested: number;
  totalEstimatedHours: number;
  currentStreak: number;
  longestStreak: number;
  solvedChallenges: number;
  totalChallenges: number;
  completedProjects: number;
  totalProjects: number;
  radarData: RadarDatum[];
  phaseProgress: PhaseProgressDatum[];
  heatmapWeeks: HeatmapWeek[];
  totalActiveDays: number;
  totalActivities: number;
  recommendedNextTopic: Topic | null;
}

export type ImportResult = { ok: true } | { ok: false; error: string };
