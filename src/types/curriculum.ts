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
  stepNumber: number;
  prerequisiteIds?: string[];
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

export interface StudyCodeExample {
  title: string;
  language: string;
  code: string;
}

export interface StudySection {
  heading: string;
  body: string;
  keyPoints?: string[];
  codeExample?: StudyCodeExample;
}

export interface StudyMistake {
  mistake: string;
  fix: string;
}

export interface StudyKeyTerm {
  term: string;
  definition: string;
}

export interface StudySelfCheck {
  question: string;
  answer: string;
}

export interface StudyResource {
  title: string;
  url: string;
  type: 'docs' | 'guide' | 'spec' | 'interactive';
}

export interface TopicStudyGuide {
  topicId: string;
  readingMinutes: number;
  simpleExplanation: string;
  realLifeAnalogy: string;
  sections: StudySection[];
  commonMistakes: StudyMistake[];
  keyTerms: StudyKeyTerm[];
  selfCheck: StudySelfCheck[];
  resources: StudyResource[];
}
