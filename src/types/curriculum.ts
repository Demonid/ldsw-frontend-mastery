export type Difficulty = 'Básico' | 'Intermedio' | 'Avanzado';

export type TopicStatus = 'pending' | 'studying' | 'mastered';

export type PhaseAccent = 'cyan' | 'emerald' | 'indigo';

export interface SubSkill {
  id: string;
  label: string;
}

export interface TopicMiniChallenge {
  title: string;
  description: string;
  acceptanceCriteria: string[];
}

export interface Topic {
  id: string;
  phaseId: string;
  order: number;
  title: string;
  summary: string;
  ldswConnection: string;
  industryContext: string;
  difficulty: Difficulty;
  estimatedHours: number;
  subSkills: SubSkill[];
  miniChallenge: TopicMiniChallenge;
  tags: string[];
  semester?: number;
  officialCourse?: string;
  formationArea?: string;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  ldswArea: string;
  radarAxis: string;
  accent: PhaseAccent;
  description: string;
  semestersRange?: string;
  topics: Topic[];
}
