import type { MissionArea } from '../types/foundation';

export const MISSION_ORDER: MissionArea['id'][] = [
  'hungry-relief',
  'social-welfare',
  'healthcare',
  'kidney-awareness',
];

export const CAMPAIGN_MISSION_MAP: Record<string, MissionArea['id']> = {
  'sample-meal-drive': 'hungry-relief',
  'sample-welfare-kits': 'social-welfare',
  'sample-health-camp': 'healthcare',
  'sample-kidney-screening': 'kidney-awareness',
};

