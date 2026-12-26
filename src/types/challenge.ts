import type { Difficulty } from './curriculum';

export type ChallengeCategory =
  | 'vanilla-js'
  | 'css-layout'
  | 'debugging'
  | 'react-ts'
  | 'backend-db'
  | 'mobile-iot-cloud';

export interface ChallengeChecklistItem {
  id: string;
  label: string;
}

export interface Challenge {
  id: string;
  title: string;
  category: ChallengeCategory;
  difficulty: Difficulty;
  estimatedMinutes: number;
  objective: string;
  prompt: string;
  starterCode: string;
  language: 'javascript' | 'typescript' | 'css' | 'tsx' | 'html' | 'sql' | 'json';
  hints: [string, string];
  solutionExplanation: string;
  solutionCode?: string;
  edgeCases: string[];
  checklist: ChallengeChecklistItem[];
}
