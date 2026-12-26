import type { Difficulty } from './curriculum';

export interface ProjectRubricItem {
  id: string;
  label: string;
  category: string;
}

export interface ProjectBonusChallenge {
  id: string;
  label: string;
}

export interface CapstoneProject {
  id: string;
  number: number;
  phaseId: string;
  ldswEquivalent: string;
  title: string;
  tagline: string;
  description: string;
  difficulty: Difficulty;
  estimatedHours: number;
  allowedStack: string[];
  forbiddenShortcuts?: string[];
  rubric: ProjectRubricItem[];
  bonusChallenges: ProjectBonusChallenge[];
}
