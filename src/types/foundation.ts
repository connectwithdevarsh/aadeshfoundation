export interface NavItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  placeholderValue: string;
  note: string;
}

export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  tone: 'mint' | 'lime' | 'sand';
  iconName: 'shield' | 'heart' | 'sprout';
}

export interface MissionArea {
  id: 'hungry-relief' | 'social-welfare' | 'healthcare' | 'kidney-awareness';
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  details: string[];
  accentNote?: string;
  kidneyHighlights?: {
    title: string;
    detail: string;
  }[];
  medicalDisclaimer?: string;
}

export interface MissionDetailExtension {
  id: MissionArea['id'];
  heroSubtitle: string;
  intro: string;
  aims: string[];
  proposedActivities: {
    title: string;
    summary: string;
  }[];
  waysToContribute: string[];
  gallery: GalleryImage[];
}

export interface InvolveOption {
  id: string;
  title: string;
  subtitle: string;
  interestValue: 'Volunteer' | 'Partner with us' | 'Support a cause';
  image: string;
  imageAlt: string;
}

export interface Campaign {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  statusLabel: string;
  transparencyNote: string;
  missionArea: string;
  highlights: string[];
}

export interface CampaignDetailExtension {
  id: string;
  objective: string;
  activityDetails: string[];
  waysToSupport: string[];
  gallery: GalleryImage[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface StoryItem {
  id: string;
  title: string;
  category: string;
  relatedMissionId: MissionArea['id'];
  relatedMissionTitle: string;
  label: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  gallery?: GalleryImage[];
  featured?: boolean;
}

export interface VolunteerRole {
  id: string;
  title: string;
  missionArea: string;
  description: string;
  timeCommitment: string;
}

export interface PartnershipTier {
  id: string;
  title: string;
  audience: string;
  description: string;
  examples: string[];
}

export type FaqCategory =
  | 'About Foundation'
  | 'Our Work'
  | 'Donations'
  | 'Volunteers'
  | 'Partnerships'
  | 'Requesting Support';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  description: string;
}

export type ModalType =
  | { kind: 'donate'; campaignTitle?: string }
  | { kind: 'story' }
  | { kind: 'mission'; mission: MissionArea }
  | { kind: 'campaign'; campaign: Campaign }
  | { kind: 'preview' }
  | { kind: 'legal'; doc: 'privacy' | 'terms' }
  | null;
