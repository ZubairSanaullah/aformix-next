import {
  NymboAppIdentity,
  NymboListingStats,
  NymboMediaItem,
  NymboFeature,
  NymboTechSpec,
  NymboFaqItem,
} from '@/types/nymbo-listing';

export const NYMBO_IDENTITY: NymboAppIdentity = {
  name: 'NYMBO',
  tagline: 'Household commitments, recurring bills, renewals, and routines in sync.',
  developer: 'Aformix Inc.',
  developerUrl: 'https://www.aformix.com',
  categories: ['House & Home', 'Family Organizer', 'Productivity'],
  statusLabel: 'Pre-release · In Development',
  releaseSchedule: {
    privateBeta: 'Monday, 26 October 2026',
    publicLaunch: 'Wednesday, 28 October 2026',
  },
};

export const NYMBO_HONEST_STATS: NymboListingStats = {
  ratingDisplay: '—',
  ratingSubtext: 'Not yet rated (Pre-release)',
  reviewCountDisplay: '0',
  reviewSubtext: '0 public reviews',
  downloadsDisplay: 'Pre-release',
  downloadsSubtext: 'Launch: 28 Oct 2026',
  contentRatingDisplay: 'Pending',
  contentRatingSubtext: 'Content rating pending',
  compatibilityDisplay: 'Android',
  compatibilitySubtext: 'In development',
};

export const NYMBO_MEDIA_ITEMS: NymboMediaItem[] = [
  {
    id: 'media-elia-art',
    type: 'concept-art',
    title: 'Elia — Everyday Household Harmony',
    subtitle: 'Official Concept Artwork for NYMBO family routines',
    badge: 'Concept Artwork · Elia',
    imageSrc: '/products/Elia-1.png',
    altText: 'Elia — Official NYMBO concept illustration showing everyday household harmony. Not in-app UI.',
    aspectRatio: '9 / 16',
    isConceptArtwork: true,
    notes: 'Official illustration concept. Not in-app UI. Genuine Android device screen captures will be published upon release candidate verification.',
  },
  {
    id: 'media-device-captures-placeholder',
    type: 'placeholder',
    title: 'Android Device Captures',
    subtitle: 'Actual screenshots in preparation',
    badge: 'Screenshots · In Build',
    aspectRatio: '9 / 16',
    isConceptArtwork: false,
    placeholderIcon: 'smartphone',
    notes: 'Actual Android device screen captures will be published upon signed build verification.',
  },
  {
    id: 'media-video-walkthrough-placeholder',
    type: 'placeholder',
    title: 'App Demonstration Video',
    subtitle: 'Interactive walkthrough planned',
    badge: 'Video · Planned',
    aspectRatio: '9 / 16',
    isConceptArtwork: false,
    placeholderIcon: 'video',
    notes: 'Genuine app walkthrough video will be published alongside public Android release.',
  },
];

export const NYMBO_VERIFIED_FEATURES: NymboFeature[] = [
  {
    id: 'feat-renewals',
    title: 'Recurring Commitments & Renewals',
    description:
      'Keep recurring bills, utility cycles, insurance terms, and domestic maintenance agreements organized and accountable well before deadlines arrive.',
    status: 'planned',
    statusLabel: 'Planned Capability',
    iconName: 'CheckCircle2',
  },
  {
    id: 'feat-coordination',
    title: 'Household Coordination & Shared Clarity',
    description:
      'Shared clarity across household members on who is taking care of domestic tasks, eliminating reminder fatigue and fragmented group chats.',
    status: 'planned',
    statusLabel: 'Planned Capability',
    iconName: 'Users',
  },
  {
    id: 'feat-routines',
    title: 'Important Dates & Domestic Routines',
    description:
      'Structured tracking for household routines, service visits, vehicle inspections, and domestic milestones from pending to completed.',
    status: 'planned',
    statusLabel: 'Planned Capability',
    iconName: 'Calendar',
  },
];

export const NYMBO_VERIFIED_SPECS: NymboTechSpec[] = [
  { label: 'Platform', value: 'Android (In Development)', verified: true },
  { label: 'Target Compatibility', value: 'Android 10.0+ (Planned target, subject to build validation)', verified: false },
  { label: 'Private Beta Date', value: 'Monday, 26 October 2026', verified: true },
  { label: 'Public Launch Date', value: 'Wednesday, 28 October 2026', verified: true },
  { label: 'Developer', value: 'Aformix Inc.', verified: true },
  { label: 'Distribution Formats', value: 'Approved Android APK & Google Play (Planned)', verified: true },
  { label: 'Category', value: 'House & Home / Productivity', verified: true },
  { label: 'Content Rating', value: 'Content rating pending (Awaiting formal classification)', verified: false },
];

export const NYMBO_FAQS: NymboFaqItem[] = [
  {
    question: 'When will NYMBO be available for Android?',
    answer:
      'Private beta testing begins Monday, 26 October 2026 for early households. The public Android release is scheduled for Wednesday, 28 October 2026.',
  },
  {
    question: 'What is NYMBO designed for?',
    answer:
      'NYMBO is engineered specifically for household commitments. It brings together recurring domestic bills, insurance and service renewals, household routines, and shared family coordination into one calm, dependable record.',
  },
  {
    question: 'What Android devices are supported?',
    answer:
      'NYMBO is being developed for Android devices running modern Android versions (targeting Android 10.0 and up, subject to final build validation).',
  },
  {
    question: 'How can I save the launch date to my calendar?',
    answer:
      'Use the "Add launch date to calendar" button on this listing to download the official all-day calendar invitation (.ics file) for Wednesday, 28 October 2026.',
  },
  {
    question: 'How do I participate in early household testing?',
    answer:
      'Private beta invitations are managed directly by Aformix. Contact hello@aformix.com with the subject "NYMBO Private Beta" to request early access.',
  },
];
