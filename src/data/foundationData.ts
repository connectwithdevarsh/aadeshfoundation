import heroMealCare from '../assets/images/hero-meal-care.jpg';
import heroPantryPreview from '../assets/images/hero-pantry-preview.jpg';
import storyCommunityAid from '../assets/images/story-community-aid.jpg';
import valuesHandsUnity from '../assets/images/values-hands-unity.jpg';
import missionSocialWelfare from '../assets/images/mission-social-welfare.jpg';
import missionHealthcare from '../assets/images/mission-healthcare.jpg';
import missionKidneyBp from '../assets/images/mission-kidney-bp.jpg';
import involveVolunteer from '../assets/images/involve-volunteer.jpg';
import involvePartner from '../assets/images/involve-partner.jpg';
import involveSupport from '../assets/images/involve-support.jpg';
import campaignFoodDrive from '../assets/images/campaign-food-drive.jpg';
import campaignHealthCamp from '../assets/images/campaign-health-camp.jpg';
import campaignCareKits from '../assets/images/campaign-care-kits.jpg';
import closingCommunityHope from '../assets/images/closing-community-hope.jpg';

import type {
  HeroSlide,
  MissionArea,
  RoadmapStep,
} from '../types/foundation';

export const FOUNDATION_INFO = {
  name: 'Aadesh Foundation',
  legalLabel: 'Aadesh Foundation NGO',
  regdNo: 'E24463',
  regdLabel: 'Regd. No. : E24463',
  tagline: 'Endless Care, Endless Support',
  launchLabel: 'Launching 2026',
  founderName: 'Payal Chavda',
  founderPhoneDisplay: '+91 98246 12141',
  founderPhoneRaw: '+919824612141',
  founderWhatsappNumber: '919824612141',
  email: 'chavda.payal9@gmail.com',
  contactPerson: 'Adv. Krishan Desai',
  phoneDisplay: '+91 82003 50514',
  phoneRaw: '+918200350514',
  whatsappNumber: '918200350514',
  upiId: '8200350514@ptyes',
  values: ['Care', 'Dignity', 'Compassion', 'Community'],
  guidingBelief:
    'No family should face hunger, illness, or hardship alone. Like the young sprout in our logo, we want every person we reach to grow with dignity and hope.',
};

export const HERO_IMAGES: Record<HeroSlide['id'], { src: string; alt: string }> = {
  'meal-care': {
    src: heroMealCare,
    alt: 'Volunteer handing freshly packed nutritious meals with warmth',
  },
  'community-aid': {
    src: storyCommunityAid,
    alt: 'Volunteers supporting community members with refreshments and care boxes',
  },
  'health-support': {
    src: missionHealthcare,
    alt: 'Medical volunteer conducting a caring health check-up for a child',
  },
  'care-kits': {
    src: campaignCareKits,
    alt: 'Two volunteers holding a food aid parcel together',
  },
};

export const HERO_PREVIEW_CARD = {
  image: heroPantryPreview,
  alt: 'Volunteers sorting nutritious food supplies into community crates',
};

export const STORY_MEDIA = {
  image: storyCommunityAid,
  alt: 'Volunteers offering warm care and essential support to an elderly community member',
};

export const WHY_US_MEDIA = {
  image: valuesHandsUnity,
  alt: 'Diverse hands joined together symbolizing unity and community support',
};

export const MISSION_IMAGES: Record<MissionArea['id'], { src: string; alt: string }> = {
  'hungry-relief': {
    src: heroMealCare,
    alt: 'Volunteer sharing packed nutritious meal boxes in a community dining area',
  },
  'social-welfare': {
    src: missionSocialWelfare,
    alt: 'Smiling children standing together in a joyful community moment',
  },
  healthcare: {
    src: missionHealthcare,
    alt: 'Healthcare professional conducting a gentle routine check-up with a child',
  },
  'kidney-awareness': {
    src: missionKidneyBp,
    alt: 'Clinician measuring blood pressure during a preventive health screening',
  },
};

export const INVOLVE_IMAGES: Record<string, { src: string; alt: string }> = {
  volunteer: {
    src: involveVolunteer,
    alt: 'Smiling volunteer packing fresh produce into community food boxes',
  },
  partner: {
    src: involvePartner,
    alt: 'Medical specialist with stethoscope ready to collaborate on community care',
  },
  support: {
    src: involveSupport,
    alt: 'Smiling volunteer holding a parcel of community supplies',
  },
};

export const CAMPAIGN_IMAGES: Record<string, { src: string; alt: string }> = {
  'sample-meal-drive': {
    src: campaignFoodDrive,
    alt: 'Volunteer preparing community food table with canned provisions and water',
  },
  'sample-health-camp': {
    src: campaignHealthCamp,
    alt: 'Doctor with stethoscope reviewing patient checkup clipboard',
  },
  'sample-kidney-screening': {
    src: missionKidneyBp,
    alt: 'Blood pressure cuff and stethoscope during preventive health check',
  },
  'sample-welfare-kits': {
    src: campaignCareKits,
    alt: 'Two volunteers holding a food and household aid box together',
  },
};

export const STORY_IMAGES: Record<string, { src: string; alt: string }> = {
  'sprout-philosophy-2026': {
    src: storyCommunityAid,
    alt: 'Volunteers assisting an elderly community member outdoors',
  },
  'understanding-kidney-early-signs': {
    src: missionKidneyBp,
    alt: 'Healthcare worker measuring patient blood pressure',
  },
  'dignity-at-the-meal-table': {
    src: heroMealCare,
    alt: 'Volunteer handing freshly packed nutritious meals',
  },
  'bridging-community-healthcare-gaps': {
    src: missionHealthcare,
    alt: 'Doctor conducting a gentle pediatric check-up',
  },
};

export const IMPACT_GALLERY_MEDIA = [
  {
    id: 'ig-1',
    src: heroMealCare,
    alt: 'Volunteer handing packed meals warmly',
  },
  {
    id: 'ig-2',
    src: storyCommunityAid,
    alt: 'Volunteers supporting senior community member',
  },
  {
    id: 'ig-3',
    src: missionHealthcare,
    alt: 'Medical check-up for child',
  },
  {
    id: 'ig-4',
    src: missionKidneyBp,
    alt: 'Blood pressure screening',
  },
  {
    id: 'ig-5',
    src: involveVolunteer,
    alt: 'Volunteer packing fresh produce',
  },
  {
    id: 'ig-6',
    src: closingCommunityHope,
    alt: 'Smiling community women arm-in-arm',
  },
];

export const CLOSING_MEDIA = {
  image: closingCommunityHope,
  alt: 'Women smiling warmly together in community solidarity',
};

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    phase: 'Now · Preparing',
    title: 'Building the foundation',
    description:
      'Registered under Regd. No. E24463 (Founded 2026 by Payal Chavda), finalising community programs and welcoming volunteer and partner interest.',
  },
  {
    phase: '2026 · Launch',
    title: 'Official launch',
    description:
      'Aadesh Foundation activates verified UPI support (8200350514@ptyes) and opens doors for volunteers and community partners.',
  },
  {
    phase: 'First programs',
    title: 'Reaching the community',
    description:
      'Meal drives, social welfare support, health activities, and kidney awareness sessions begin with community partners.',
  },
  {
    phase: 'Growing together',
    title: 'More hands, more care',
    description:
      'With volunteers, hospitals, businesses, and local groups, care steadily reaches more families over time.',
  },
];

export const SOCIAL_PLACEHOLDERS = [
  { label: 'Instagram', handle: 'Official handle launching 2026' },
  { label: 'Facebook', handle: 'Official page launching 2026' },
  { label: 'LinkedIn', handle: 'Official profile launching 2026' },
  { label: 'YouTube', handle: 'Official channel launching 2026' },
];
