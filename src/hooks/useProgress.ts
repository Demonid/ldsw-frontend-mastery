import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ActivityLog,
  CapstoneProject,
  Challenge,
  ChallengeProgress,
  HeatmapDay,
  HeatmapWeek,
  ImportResult,
  MilestoneEvent,
  Phase,
  PhaseProgressDatum,
  ProgressMetrics,
  ProgressState,
  ProjectProgress,
  RadarDatum,
  Topic,
  TopicProgress,
  TopicStatus,
} from '../types';

export const STORAGE_KEY = 'ldsw-frontend-mastery:progress:v1';
export const PROGRESS_SCHEMA_VERSION = 1;

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const VALID_TOPIC_STATUSES: ReadonlySet<TopicStatus> = new Set<TopicStatus>([
  'pending',
  'studying',
  'mastered',
]);
const MS_PER_DAY = 86_400_000;

const heatmapDateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeLocalDate(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addLocalDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function parseDateKey(key: string): Date | null {
  if (!DATE_KEY_PATTERN.test(key)) {
    return null;
  }

  const [yearStr, monthStr, dayStr] = key.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }

  const parsed = new Date(year, month - 1, day);
  if (getTodayKey(parsed) !== key) {
    return null;
  }

  return parsed;
}

function diffDaysBetweenKeys(earlierKey: string, laterKey: string): number | null {
  const earlier = parseDateKey(earlierKey);
  const later = parseDateKey(laterKey);
  if (!earlier || !later) {
    return null;
  }

  const earlierUtc = Date.UTC(
    earlier.getFullYear(),
    earlier.getMonth(),
    earlier.getDate(),
  );
  const laterUtc = Date.UTC(
    later.getFullYear(),
    later.getMonth(),
    later.getDate(),
  );

  return Math.round((laterUtc - earlierUtc) / MS_PER_DAY);
}

function toHeatmapLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 5) return 3;
  return 4;
}

function deduplicateStrings(items: string[]): string[] {
  return Array.from(new Set(items));
}

function validateStringArray(
  value: unknown,
  fieldPath: string,
): { ok: true; value: string[] } | { ok: false; error: string } {
  if (!Array.isArray(value)) {
    return { ok: false, error: `El campo "${fieldPath}" debe ser un arreglo.` };
  }

  const result: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') {
      return {
        ok: false,
        error: `Todos los elementos de "${fieldPath}" deben ser texto.`,
      };
    }
    result.push(item);
  }

  return { ok: true, value: deduplicateStrings(result) };
}

function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

function createDefaultTopicProgress(now: string): TopicProgress {
  return {
    status: 'pending',
    completedSubSkills: [],
    notes: '',
    updatedAt: now,
  };
}

function createDefaultChallengeProgress(): ChallengeProgress {
  return {
    solved: false,
    revealedHints: 0,
    checkedItems: [],
    notes: '',
  };
}

function createDefaultProjectProgress(now: string): ProjectProgress {
  return {
    completedRubric: [],
    completedBonus: [],
    repoUrl: '',
    liveUrl: '',
    updatedAt: now,
  };
}

function incrementActivity(activity: ActivityLog, dateKey: string): ActivityLog {
  const current =
    typeof activity[dateKey] === 'number' && Number.isFinite(activity[dateKey])
      ? Math.max(0, Math.floor(activity[dateKey]))
      : 0;
  return {
    ...activity,
    [dateKey]: current + 1,
  };
}

function sortPhasesAndTopics(phases: Phase[]): Phase[] {
  return [...phases]
    .sort((a, b) => a.number - b.number)
    .map((phase) => ({
      ...phase,
      topics: [...phase.topics].sort((a, b) => a.order - b.order),
    }));
}

function computeTopicCompletionRatio(
  topic: Topic,
  progress: TopicProgress | undefined,
): number {
  if (!progress) {
    return 0;
  }

  if (progress.status === 'mastered') {
    return 1;
  }

  const validSubSkillIds = new Set(topic.subSkills.map((sub) => sub.id));
  const completedCount = progress.completedSubSkills.reduce((acc, id) => {
    return validSubSkillIds.has(id) ? acc + 1 : acc;
  }, 0);
  const subRatio =
    topic.subSkills.length > 0 ? completedCount / topic.subSkills.length : 0;

  if (progress.status === 'studying') {
    return Math.min(1, Math.max(0.25, subRatio));
  }

  return Math.min(1, Math.max(0, subRatio));
}

function isPhaseFullyMastered(
  phase: Phase,
  topicsProgress: Record<string, TopicProgress>,
): boolean {
  return (
    phase.topics.length > 0 &&
    phase.topics.every((topic) => topicsProgress[topic.id]?.status === 'mastered')
  );
}

function isProjectFullyCompleted(
  project: CapstoneProject,
  progress: ProjectProgress | undefined,
): boolean {
  if (!progress || project.rubric.length === 0) {
    return false;
  }

  const completedSet = new Set(progress.completedRubric);
  return project.rubric.every((item) => completedSet.has(item.id));
}

export function createEmptyProgressState(): ProgressState {
  return {
    version: PROGRESS_SCHEMA_VERSION,
    topics: {},
    challenges: {},
    projects: {},
    activity: {},
    updatedAt: new Date().toISOString(),
  };
}

export function getTodayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateStreaks(
  activity: ActivityLog,
  today: Date = new Date(),
): { currentStreak: number; longestStreak: number } {
  const todayNormalized = normalizeLocalDate(today);
  const todayKey = getTodayKey(todayNormalized);

  const activeKeysSet = new Set<string>();
  for (const [key, count] of Object.entries(activity)) {
    if (
      typeof count === 'number' &&
      Number.isFinite(count) &&
      count > 0 &&
      parseDateKey(key) !== null &&
      key <= todayKey
    ) {
      activeKeysSet.add(key);
    }
  }

  if (activeKeysSet.size === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const yesterdayKey = getTodayKey(addLocalDays(todayNormalized, -1));
  let currentStreak = 0;
  let cursorDate: Date | null = null;

  if (activeKeysSet.has(todayKey)) {
    cursorDate = todayNormalized;
  } else if (activeKeysSet.has(yesterdayKey)) {
    cursorDate = addLocalDays(todayNormalized, -1);
  }

  while (cursorDate !== null) {
    const key = getTodayKey(cursorDate);
    if (!activeKeysSet.has(key)) {
      break;
    }
    currentStreak += 1;
    cursorDate = addLocalDays(cursorDate, -1);
  }

  const sortedKeys = Array.from(activeKeysSet).sort();
  let longestStreak = 0;
  let runLength = 0;
  let previousKey: string | null = null;

  for (const key of sortedKeys) {
    if (previousKey !== null && diffDaysBetweenKeys(previousKey, key) === 1) {
      runLength += 1;
    } else {
      runLength = 1;
    }

    if (runLength > longestStreak) {
      longestStreak = runLength;
    }
    previousKey = key;
  }

  return { currentStreak, longestStreak };
}

export function buildHeatmapWeeks(
  activity: ActivityLog,
  weeks = 16,
  today: Date = new Date(),
): HeatmapWeek[] {
  const safeWeeks = Math.max(1, Math.floor(weeks));
  const todayNormalized = normalizeLocalDate(today);
  const todayKey = getTodayKey(todayNormalized);
  const mondayOffset = (todayNormalized.getDay() + 6) % 7;
  const currentWeekMonday = addLocalDays(todayNormalized, -mondayOffset);
  const startDate = addLocalDays(currentWeekMonday, -(safeWeeks - 1) * 7);

  const result: HeatmapWeek[] = [];

  for (let weekIndex = 0; weekIndex < safeWeeks; weekIndex += 1) {
    const days: HeatmapDay[] = [];

    for (let dayOffset = 0; dayOffset < 7; dayOffset += 1) {
      const currentDate = addLocalDays(startDate, weekIndex * 7 + dayOffset);
      const dateKey = getTodayKey(currentDate);
      const isFuture = dateKey > todayKey;
      const rawCount = isFuture ? 0 : activity[dateKey];
      const count =
        typeof rawCount === 'number' && Number.isFinite(rawCount) && rawCount > 0
          ? Math.floor(rawCount)
          : 0;
      const formattedDate = heatmapDateFormatter.format(currentDate);
      const label =
        count === 0
          ? `Sin actividad · ${formattedDate}`
          : count === 1
            ? `1 actividad · ${formattedDate}`
            : `${count} actividades · ${formattedDate}`;

      days.push({
        date: dateKey,
        count,
        level: isFuture ? 0 : toHeatmapLevel(count),
        label,
        isFuture,
      });
    }

    result.push({ weekIndex, days });
  }

  return result;
}

export function calculateMetrics(
  state: ProgressState,
  phases: Phase[],
  challenges: Challenge[],
  projects: CapstoneProject[],
): ProgressMetrics {
  const sortedPhases = sortPhasesAndTopics(phases);

  let masteredTopics = 0;
  let studyingTopics = 0;
  let totalTopics = 0;
  let totalCompletionRatio = 0;
  let estimatedHoursInvested = 0;
  let totalEstimatedHours = 0;
  let currentPhase: Phase | null = null;

  const radarData: RadarDatum[] = [];
  const phaseProgress: PhaseProgressDatum[] = [];

  for (const phase of sortedPhases) {
    let phaseMastered = 0;
    let phaseStudying = 0;
    let phaseRatioSum = 0;

    for (const topic of phase.topics) {
      const topicProgress = state.topics[topic.id];
      const status: TopicStatus = topicProgress?.status ?? 'pending';
      const ratio = computeTopicCompletionRatio(topic, topicProgress);

      totalTopics += 1;
      totalCompletionRatio += ratio;
      phaseRatioSum += ratio;
      totalEstimatedHours += topic.estimatedHours;
      estimatedHoursInvested += topic.estimatedHours * ratio;

      if (status === 'mastered') {
        masteredTopics += 1;
        phaseMastered += 1;
      } else if (status === 'studying') {
        studyingTopics += 1;
        phaseStudying += 1;
      }
    }

    const phaseTotal = phase.topics.length;
    const phasePercentage =
      phaseTotal > 0 ? Math.round((phaseRatioSum / phaseTotal) * 100) : 0;

    if (currentPhase === null && phaseMastered < phaseTotal) {
      currentPhase = phase;
    }

    radarData.push({
      axis: phase.radarAxis,
      phaseId: phase.id,
      score: phasePercentage,
      fullMark: 100,
      mastered: phaseMastered,
      total: phaseTotal,
    });

    phaseProgress.push({
      phaseId: phase.id,
      phaseNumber: phase.number,
      name: phase.title,
      shortTitle: phase.shortTitle,
      accent: phase.accent,
      percentage: phasePercentage,
      mastered: phaseMastered,
      studying: phaseStudying,
      total: phaseTotal,
    });
  }

  if (currentPhase === null && sortedPhases.length > 0) {
    currentPhase = sortedPhases[sortedPhases.length - 1];
  }

  const globalPercentage =
    totalTopics > 0 ? Math.round((totalCompletionRatio / totalTopics) * 100) : 0;

  const solvedChallenges = challenges.reduce((acc, challenge) => {
    return state.challenges[challenge.id]?.solved === true ? acc + 1 : acc;
  }, 0);

  const completedProjects = projects.reduce((acc, project) => {
    return isProjectFullyCompleted(project, state.projects[project.id])
      ? acc + 1
      : acc;
  }, 0);

  const { currentStreak, longestStreak } = calculateStreaks(state.activity);
  const heatmapWeeks = buildHeatmapWeeks(state.activity, 16);

  let totalActiveDays = 0;
  let totalActivities = 0;
  for (const [key, count] of Object.entries(state.activity)) {
    if (
      parseDateKey(key) !== null &&
      typeof count === 'number' &&
      Number.isFinite(count) &&
      count > 0
    ) {
      totalActiveDays += 1;
      totalActivities += Math.floor(count);
    }
  }

  const allTopicsByStep = sortedPhases
    .flatMap((phase) => phase.topics)
    .sort((a, b) => a.stepNumber - b.stepNumber);

  const recommendedNextTopic =
    allTopicsByStep.find((topic) => state.topics[topic.id]?.status === 'studying') ??
    allTopicsByStep.find(
      (topic) => (state.topics[topic.id]?.status ?? 'pending') === 'pending',
    ) ??
    null;

  return {
    globalPercentage,
    masteredTopics,
    studyingTopics,
    totalTopics,
    currentPhase,
    currentPhaseNumber: currentPhase ? currentPhase.number : 1,
    estimatedHoursInvested: roundToOneDecimal(estimatedHoursInvested),
    totalEstimatedHours: roundToOneDecimal(totalEstimatedHours),
    currentStreak,
    longestStreak,
    solvedChallenges,
    totalChallenges: challenges.length,
    completedProjects,
    totalProjects: projects.length,
    radarData,
    phaseProgress,
    heatmapWeeks,
    totalActiveDays,
    totalActivities,
    recommendedNextTopic,
  };
}

export function validateProgressImport(
  raw: unknown,
): { ok: true; state: ProgressState } | { ok: false; error: string } {
  if (!isPlainRecord(raw)) {
    return { ok: false, error: 'El respaldo debe ser un objeto JSON válido.' };
  }

  const version = raw.version;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    return {
      ok: false,
      error: 'El campo "version" debe ser un número entero válido.',
    };
  }

  if (version > PROGRESS_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Versión de respaldo no compatible (v${version}). Se admite hasta v${PROGRESS_SCHEMA_VERSION}.`,
    };
  }

  if (
    !isPlainRecord(raw.topics) ||
    !isPlainRecord(raw.challenges) ||
    !isPlainRecord(raw.projects) ||
    !isPlainRecord(raw.activity)
  ) {
    return {
      ok: false,
      error:
        'El respaldo debe incluir los objetos "topics", "challenges", "projects" y "activity".',
    };
  }

  const now = new Date().toISOString();
  const normalizedTopics: Record<string, TopicProgress> = {};

  for (const [topicId, entry] of Object.entries(raw.topics)) {
    if (!isPlainRecord(entry)) {
      return { ok: false, error: `Progreso de tema inválido: "${topicId}".` };
    }

    if (
      typeof entry.status !== 'string' ||
      !VALID_TOPIC_STATUSES.has(entry.status as TopicStatus)
    ) {
      return { ok: false, error: `Estado inválido en tema "${topicId}".` };
    }

    const subSkillsResult = validateStringArray(
      entry.completedSubSkills,
      `topics.${topicId}.completedSubSkills`,
    );
    if (!subSkillsResult.ok) {
      return subSkillsResult;
    }

    if (typeof entry.notes !== 'string') {
      return { ok: false, error: `Las notas del tema "${topicId}" deben ser texto.` };
    }

    if (entry.updatedAt !== undefined && typeof entry.updatedAt !== 'string') {
      return {
        ok: false,
        error: `La fecha "updatedAt" del tema "${topicId}" debe ser texto.`,
      };
    }

    normalizedTopics[topicId] = {
      status: entry.status as TopicStatus,
      completedSubSkills: subSkillsResult.value,
      notes: entry.notes,
      updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : now,
    };
  }

  const normalizedChallenges: Record<string, ChallengeProgress> = {};

  for (const [challengeId, entry] of Object.entries(raw.challenges)) {
    if (!isPlainRecord(entry)) {
      return { ok: false, error: `Progreso de reto inválido: "${challengeId}".` };
    }

    if (typeof entry.solved !== 'boolean') {
      return {
        ok: false,
        error: `El campo "solved" del reto "${challengeId}" debe ser booleano.`,
      };
    }

    if (
      typeof entry.revealedHints !== 'number' ||
      !Number.isFinite(entry.revealedHints) ||
      entry.revealedHints < 0
    ) {
      return {
        ok: false,
        error: `El campo "revealedHints" del reto "${challengeId}" debe ser un número >= 0.`,
      };
    }

    const checkedResult = validateStringArray(
      entry.checkedItems,
      `challenges.${challengeId}.checkedItems`,
    );
    if (!checkedResult.ok) {
      return checkedResult;
    }

    if (typeof entry.notes !== 'string') {
      return {
        ok: false,
        error: `Las notas del reto "${challengeId}" deben ser texto.`,
      };
    }

    if (entry.solvedAt !== undefined && typeof entry.solvedAt !== 'string') {
      return {
        ok: false,
        error: `El campo "solvedAt" del reto "${challengeId}" debe ser texto.`,
      };
    }

    normalizedChallenges[challengeId] = {
      solved: entry.solved,
      revealedHints: Math.min(3, Math.floor(entry.revealedHints)),
      checkedItems: checkedResult.value,
      notes: entry.notes,
      ...(typeof entry.solvedAt === 'string' ? { solvedAt: entry.solvedAt } : {}),
    };
  }

  const normalizedProjects: Record<string, ProjectProgress> = {};

  for (const [projectId, entry] of Object.entries(raw.projects)) {
    if (!isPlainRecord(entry)) {
      return { ok: false, error: `Progreso de proyecto inválido: "${projectId}".` };
    }

    const rubricResult = validateStringArray(
      entry.completedRubric,
      `projects.${projectId}.completedRubric`,
    );
    if (!rubricResult.ok) {
      return rubricResult;
    }

    const bonusResult = validateStringArray(
      entry.completedBonus,
      `projects.${projectId}.completedBonus`,
    );
    if (!bonusResult.ok) {
      return bonusResult;
    }

    if (typeof entry.repoUrl !== 'string' || typeof entry.liveUrl !== 'string') {
      return {
        ok: false,
        error: `Las URLs del proyecto "${projectId}" deben ser texto.`,
      };
    }

    if (entry.notes !== undefined && typeof entry.notes !== 'string') {
      return {
        ok: false,
        error: `Las notas del proyecto "${projectId}" deben ser texto.`,
      };
    }

    if (entry.updatedAt !== undefined && typeof entry.updatedAt !== 'string') {
      return {
        ok: false,
        error: `La fecha "updatedAt" del proyecto "${projectId}" debe ser texto.`,
      };
    }

    normalizedProjects[projectId] = {
      completedRubric: rubricResult.value,
      completedBonus: bonusResult.value,
      repoUrl: entry.repoUrl,
      liveUrl: entry.liveUrl,
      ...(typeof entry.notes === 'string' ? { notes: entry.notes } : {}),
      updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : now,
    };
  }

  const normalizedActivity: ActivityLog = {};

  for (const [dateKey, value] of Object.entries(raw.activity)) {
    if (parseDateKey(dateKey) === null) {
      return {
        ok: false,
        error: `Fecha inválida en el registro de actividad: "${dateKey}".`,
      };
    }

    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
      return {
        ok: false,
        error: `Cantidad de actividad inválida para la fecha "${dateKey}".`,
      };
    }

    const count = Math.floor(value);
    if (count > 0) {
      normalizedActivity[dateKey] = count;
    }
  }

  if (raw.updatedAt !== undefined && typeof raw.updatedAt !== 'string') {
    return { ok: false, error: 'El campo "updatedAt" debe ser texto.' };
  }

  return {
    ok: true,
    state: {
      version: PROGRESS_SCHEMA_VERSION,
      topics: normalizedTopics,
      challenges: normalizedChallenges,
      projects: normalizedProjects,
      activity: normalizedActivity,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now,
    },
  };
}

function loadInitialProgressState(): ProgressState {
  if (typeof window === 'undefined') {
    return createEmptyProgressState();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createEmptyProgressState();
    }

    const parsed: unknown = JSON.parse(raw);
    const validated = validateProgressImport(parsed);
    if (validated.ok) {
      return validated.state;
    }
  } catch {
    // Fallback cleanly to empty state when storage is unavailable or corrupted.
  }

  return createEmptyProgressState();
}

function persistProgressState(state: ProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted-mode errors safely.
  }
}

export interface UseProgressResult {
  state: ProgressState;
  metrics: ProgressMetrics;
  getTopicProgress: (topicId: string) => TopicProgress;
  getChallengeProgress: (challengeId: string) => ChallengeProgress;
  getProjectProgress: (projectId: string) => ProjectProgress;
  setTopicStatus: (topicId: string, status: TopicStatus) => MilestoneEvent[];
  toggleSubSkill: (topicId: string, subSkillId: string) => MilestoneEvent[];
  setTopicNotes: (topicId: string, notes: string) => void;
  toggleChallengeSolved: (challengeId: string) => MilestoneEvent[];
  revealNextHint: (challengeId: string) => void;
  toggleChallengeChecklist: (challengeId: string, itemId: string) => void;
  setChallengeNotes: (challengeId: string, notes: string) => void;
  toggleProjectRubric: (projectId: string, itemId: string) => MilestoneEvent[];
  toggleProjectBonus: (projectId: string, itemId: string) => void;
  setProjectUrls: (
    projectId: string,
    urls: { repoUrl?: string; liveUrl?: string },
  ) => void;
  logStudySession: () => void;
  exportProgressJson: () => string;
  downloadProgressJson: (filename?: string) => void;
  importProgressJson: (rawJson: string) => ImportResult;
  loadDemoProgress: () => boolean;
  resetProgress: () => void;
}

export function useProgress(
  phases: Phase[],
  challenges: Challenge[],
  projects: CapstoneProject[],
  createDemoState?: () => ProgressState,
): UseProgressResult {
  const [state, setState] = useState<ProgressState>(loadInitialProgressState);
  const stateRef = useRef<ProgressState>(state);

  useEffect(() => {
    stateRef.current = state;
    persistProgressState(state);
  }, [state]);

  const commitState = useCallback((nextState: ProgressState) => {
    stateRef.current = nextState;
    setState(nextState);
  }, []);

  const topicLookup = useMemo(() => {
    const map = new Map<string, { topic: Topic; phase: Phase }>();
    for (const phase of phases) {
      for (const topic of phase.topics) {
        map.set(topic.id, { topic, phase });
      }
    }
    return map;
  }, [phases]);

  const challengeLookup = useMemo(() => {
    const map = new Map<string, Challenge>();
    for (const challenge of challenges) {
      map.set(challenge.id, challenge);
    }
    return map;
  }, [challenges]);

  const projectLookup = useMemo(() => {
    const map = new Map<string, CapstoneProject>();
    for (const project of projects) {
      map.set(project.id, project);
    }
    return map;
  }, [projects]);

  const metrics = useMemo(
    () => calculateMetrics(state, phases, challenges, projects),
    [state, phases, challenges, projects],
  );

  const getTopicProgress = useCallback(
    (topicId: string): TopicProgress => {
      return state.topics[topicId] ?? createDefaultTopicProgress(state.updatedAt);
    },
    [state.topics, state.updatedAt],
  );

  const getChallengeProgress = useCallback(
    (challengeId: string): ChallengeProgress => {
      return state.challenges[challengeId] ?? createDefaultChallengeProgress();
    },
    [state.challenges],
  );

  const getProjectProgress = useCallback(
    (projectId: string): ProjectProgress => {
      return state.projects[projectId] ?? createDefaultProjectProgress(state.updatedAt);
    },
    [state.projects, state.updatedAt],
  );

  const setTopicStatus = useCallback(
    (topicId: string, status: TopicStatus): MilestoneEvent[] => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const todayKey = getTodayKey();
      const prevEntry = prev.topics[topicId] ?? createDefaultTopicProgress(now);

      if (prevEntry.status === status) {
        return [];
      }

      const nextTopics: Record<string, TopicProgress> = {
        ...prev.topics,
        [topicId]: {
          ...prevEntry,
          status,
          updatedAt: now,
        },
      };

      const milestones: MilestoneEvent[] = [];
      let nextActivity = prev.activity;
      const entryMeta = topicLookup.get(topicId);

      if (status === 'mastered') {
        nextActivity = incrementActivity(nextActivity, todayKey);
        milestones.push({
          kind: 'topic-mastered',
          id: topicId,
          title: entryMeta ? `¡Tema dominado: ${entryMeta.topic.title}!` : '¡Tema dominado!',
          subtitle: entryMeta ? `Fase ${entryMeta.phase.number} · ${entryMeta.phase.shortTitle}` : undefined,
        });

        if (
          entryMeta &&
          !isPhaseFullyMastered(entryMeta.phase, prev.topics) &&
          isPhaseFullyMastered(entryMeta.phase, nextTopics)
        ) {
          milestones.push({
            kind: 'phase-completed',
            id: entryMeta.phase.id,
            title: `¡Fase ${entryMeta.phase.number} completada!`,
            subtitle: entryMeta.phase.title,
          });
        }
      } else if (status === 'studying' && prevEntry.status === 'pending') {
        nextActivity = incrementActivity(nextActivity, todayKey);
      }

      commitState({
        ...prev,
        topics: nextTopics,
        activity: nextActivity,
        updatedAt: now,
      });

      return milestones;
    },
    [commitState, topicLookup],
  );

  const toggleSubSkill = useCallback(
    (topicId: string, subSkillId: string): MilestoneEvent[] => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const todayKey = getTodayKey();
      const prevEntry = prev.topics[topicId] ?? createDefaultTopicProgress(now);
      const entryMeta = topicLookup.get(topicId);

      const hasSubSkill = prevEntry.completedSubSkills.includes(subSkillId);
      const nextCompleted = hasSubSkill
        ? prevEntry.completedSubSkills.filter((id) => id !== subSkillId)
        : deduplicateStrings([...prevEntry.completedSubSkills, subSkillId]);

      let nextStatus: TopicStatus = prevEntry.status;
      const milestones: MilestoneEvent[] = [];
      let nextActivity = prev.activity;

      const allSubSkillsCompleted =
        entryMeta !== undefined &&
        entryMeta.topic.subSkills.length > 0 &&
        entryMeta.topic.subSkills.every((sub) => nextCompleted.includes(sub.id));

      if (!hasSubSkill) {
        nextActivity = incrementActivity(nextActivity, todayKey);
        if (allSubSkillsCompleted) {
          nextStatus = 'mastered';
        } else if (prevEntry.status === 'pending') {
          nextStatus = 'studying';
        }
      } else if (prevEntry.status === 'mastered' && !allSubSkillsCompleted) {
        nextStatus = 'studying';
      }

      const nextTopics: Record<string, TopicProgress> = {
        ...prev.topics,
        [topicId]: {
          ...prevEntry,
          status: nextStatus,
          completedSubSkills: nextCompleted,
          updatedAt: now,
        },
      };

      if (prevEntry.status !== 'mastered' && nextStatus === 'mastered') {
        milestones.push({
          kind: 'topic-mastered',
          id: topicId,
          title: entryMeta ? `¡Tema dominado: ${entryMeta.topic.title}!` : '¡Tema dominado!',
          subtitle: entryMeta ? `Fase ${entryMeta.phase.number} · ${entryMeta.phase.shortTitle}` : undefined,
        });

        if (
          entryMeta &&
          !isPhaseFullyMastered(entryMeta.phase, prev.topics) &&
          isPhaseFullyMastered(entryMeta.phase, nextTopics)
        ) {
          milestones.push({
            kind: 'phase-completed',
            id: entryMeta.phase.id,
            title: `¡Fase ${entryMeta.phase.number} completada!`,
            subtitle: entryMeta.phase.title,
          });
        }
      }

      commitState({
        ...prev,
        topics: nextTopics,
        activity: nextActivity,
        updatedAt: now,
      });

      return milestones;
    },
    [commitState, topicLookup],
  );

  const setTopicNotes = useCallback(
    (topicId: string, notes: string): void => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const prevEntry = prev.topics[topicId] ?? createDefaultTopicProgress(now);

      commitState({
        ...prev,
        topics: {
          ...prev.topics,
          [topicId]: {
            ...prevEntry,
            notes,
            updatedAt: now,
          },
        },
        updatedAt: now,
      });
    },
    [commitState],
  );

  const toggleChallengeSolved = useCallback(
    (challengeId: string): MilestoneEvent[] => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const todayKey = getTodayKey();
      const prevEntry = prev.challenges[challengeId] ?? createDefaultChallengeProgress();
      const nextSolved = !prevEntry.solved;
      const challenge = challengeLookup.get(challengeId);

      const nextEntry: ChallengeProgress = {
        ...prevEntry,
        solved: nextSolved,
        solvedAt: nextSolved ? now : undefined,
      };

      const milestones: MilestoneEvent[] = [];
      let nextActivity = prev.activity;

      if (nextSolved) {
        nextActivity = incrementActivity(nextActivity, todayKey);
        milestones.push({
          kind: 'challenge-solved',
          id: challengeId,
          title: challenge ? `¡Reto resuelto: ${challenge.title}!` : '¡Reto resuelto!',
          subtitle: challenge ? `Dificultad: ${challenge.difficulty}` : undefined,
        });
      }

      commitState({
        ...prev,
        challenges: {
          ...prev.challenges,
          [challengeId]: nextEntry,
        },
        activity: nextActivity,
        updatedAt: now,
      });

      return milestones;
    },
    [commitState, challengeLookup],
  );

  const revealNextHint = useCallback(
    (challengeId: string): void => {
      const prev = stateRef.current;
      const prevEntry = prev.challenges[challengeId] ?? createDefaultChallengeProgress();
      const nextHints = Math.min(3, prevEntry.revealedHints + 1);

      if (nextHints === prevEntry.revealedHints) {
        return;
      }

      commitState({
        ...prev,
        challenges: {
          ...prev.challenges,
          [challengeId]: {
            ...prevEntry,
            revealedHints: nextHints,
          },
        },
        updatedAt: new Date().toISOString(),
      });
    },
    [commitState],
  );

  const toggleChallengeChecklist = useCallback(
    (challengeId: string, itemId: string): void => {
      const prev = stateRef.current;
      const prevEntry = prev.challenges[challengeId] ?? createDefaultChallengeProgress();
      const exists = prevEntry.checkedItems.includes(itemId);
      const nextChecked = exists
        ? prevEntry.checkedItems.filter((id) => id !== itemId)
        : deduplicateStrings([...prevEntry.checkedItems, itemId]);

      commitState({
        ...prev,
        challenges: {
          ...prev.challenges,
          [challengeId]: {
            ...prevEntry,
            checkedItems: nextChecked,
          },
        },
        updatedAt: new Date().toISOString(),
      });
    },
    [commitState],
  );

  const setChallengeNotes = useCallback(
    (challengeId: string, notes: string): void => {
      const prev = stateRef.current;
      const prevEntry = prev.challenges[challengeId] ?? createDefaultChallengeProgress();

      commitState({
        ...prev,
        challenges: {
          ...prev.challenges,
          [challengeId]: {
            ...prevEntry,
            notes,
          },
        },
        updatedAt: new Date().toISOString(),
      });
    },
    [commitState],
  );

  const toggleProjectRubric = useCallback(
    (projectId: string, itemId: string): MilestoneEvent[] => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const todayKey = getTodayKey();
      const prevEntry = prev.projects[projectId] ?? createDefaultProjectProgress(now);
      const project = projectLookup.get(projectId);

      const exists = prevEntry.completedRubric.includes(itemId);
      const nextRubric = exists
        ? prevEntry.completedRubric.filter((id) => id !== itemId)
        : deduplicateStrings([...prevEntry.completedRubric, itemId]);

      const nextEntry: ProjectProgress = {
        ...prevEntry,
        completedRubric: nextRubric,
        updatedAt: now,
      };

      const milestones: MilestoneEvent[] = [];
      let nextActivity = prev.activity;

      if (!exists) {
        nextActivity = incrementActivity(nextActivity, todayKey);
      }

      if (
        project &&
        !isProjectFullyCompleted(project, prevEntry) &&
        isProjectFullyCompleted(project, nextEntry)
      ) {
        milestones.push({
          kind: 'project-completed',
          id: projectId,
          title: `¡Proyecto completado: ${project.title}!`,
          subtitle: `Equivalente LDSW: ${project.ldswEquivalent}`,
        });
      }

      commitState({
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: nextEntry,
        },
        activity: nextActivity,
        updatedAt: now,
      });

      return milestones;
    },
    [commitState, projectLookup],
  );

  const toggleProjectBonus = useCallback(
    (projectId: string, itemId: string): void => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const prevEntry = prev.projects[projectId] ?? createDefaultProjectProgress(now);
      const exists = prevEntry.completedBonus.includes(itemId);
      const nextBonus = exists
        ? prevEntry.completedBonus.filter((id) => id !== itemId)
        : deduplicateStrings([...prevEntry.completedBonus, itemId]);

      commitState({
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: {
            ...prevEntry,
            completedBonus: nextBonus,
            updatedAt: now,
          },
        },
        updatedAt: now,
      });
    },
    [commitState],
  );

  const setProjectUrls = useCallback(
    (projectId: string, urls: { repoUrl?: string; liveUrl?: string }): void => {
      const prev = stateRef.current;
      const now = new Date().toISOString();
      const prevEntry = prev.projects[projectId] ?? createDefaultProjectProgress(now);

      commitState({
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: {
            ...prevEntry,
            repoUrl: urls.repoUrl !== undefined ? urls.repoUrl : prevEntry.repoUrl,
            liveUrl: urls.liveUrl !== undefined ? urls.liveUrl : prevEntry.liveUrl,
            updatedAt: now,
          },
        },
        updatedAt: now,
      });
    },
    [commitState],
  );

  const logStudySession = useCallback((): void => {
    const prev = stateRef.current;
    const now = new Date().toISOString();
    const todayKey = getTodayKey();

    commitState({
      ...prev,
      activity: incrementActivity(prev.activity, todayKey),
      updatedAt: now,
    });
  }, [commitState]);

  const exportProgressJson = useCallback((): string => {
    return JSON.stringify(stateRef.current, null, 2);
  }, []);

  const downloadProgressJson = useCallback((filename?: string): void => {
    if (typeof document === 'undefined' || typeof URL === 'undefined') {
      return;
    }

    const content = JSON.stringify(stateRef.current, null, 2);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename ?? `ldsw-frontend-progress-${getTodayKey()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const importProgressJson = useCallback(
    (rawJson: string): ImportResult => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        return {
          ok: false,
          error: 'El archivo no contiene un JSON válido.',
        };
      }

      const validated = validateProgressImport(parsed);
      if (!validated.ok) {
        return { ok: false, error: validated.error };
      }

      commitState(validated.state);
      return { ok: true };
    },
    [commitState],
  );

  const loadDemoProgress = useCallback((): boolean => {
    if (!createDemoState) {
      return false;
    }

    const demoState = createDemoState();
    commitState(demoState);
    return true;
  }, [commitState, createDemoState]);

  const resetProgress = useCallback((): void => {
    commitState(createEmptyProgressState());
  }, [commitState]);

  return {
    state,
    metrics,
    getTopicProgress,
    getChallengeProgress,
    getProjectProgress,
    setTopicStatus,
    toggleSubSkill,
    setTopicNotes,
    toggleChallengeSolved,
    revealNextHint,
    toggleChallengeChecklist,
    setChallengeNotes,
    toggleProjectRubric,
    toggleProjectBonus,
    setProjectUrls,
    logStudySession,
    exportProgressJson,
    downloadProgressJson,
    importProgressJson,
    loadDemoProgress,
    resetProgress,
  };
}
