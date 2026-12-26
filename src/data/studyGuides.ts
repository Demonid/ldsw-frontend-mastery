import type { TopicStudyGuide } from '../types';
import { STUDY_GUIDES_P12 } from './studyGuidesPhase12';
import { STUDY_GUIDES_P34 } from './studyGuidesPhase34';
import { STUDY_GUIDES_P56 } from './studyGuidesPhase56';

export const STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...STUDY_GUIDES_P12,
  ...STUDY_GUIDES_P34,
  ...STUDY_GUIDES_P56,
};

export function getStudyGuideByTopicId(
  topicId: string,
): TopicStudyGuide | undefined {
  return STUDY_GUIDES[topicId];
}
