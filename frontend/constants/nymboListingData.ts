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
  tagline: 'Your household, in sync. Household commitments, recurring bills, renewals, reminders, and documents in one place.',
  developer: 'Aformix',
  developerUrl: 'https://www.aformix.com',
  categories: ['House & Home', 'Family Organizer', 'Productivity'],
  statusLabel: 'Public beta APK coming soon',
  releaseSchedule: {
    privateBeta: 'Public beta',
    publicLaunch: 'Coming soon',
  },
};

export const NYMBO_HONEST_STATS: NymboListingStats = {
  ratingDisplay: '-',
  ratingSubtext: 'Not yet rated',
  reviewCountDisplay: '0',
  reviewSubtext: '0 reviews',
  downloadsDisplay: 'Coming soon',
  downloadsSubtext: 'APK not released yet',
  cohortDisplay: 'Public beta',
  cohortSubtext: 'Android APK',
  compatibilityDisplay: 'Android',
  compatibilitySubtext: 'Android APK',
};

export const NYMBO_MEDIA_ITEMS: NymboMediaItem[] = [
  {
    id: 'media-elia-art',
    type: 'concept-art',
    title: 'Elia: Everyday Household Harmony',
    subtitle: 'Official Concept Artwork for NYMBO family routines',
    badge: 'Concept Artwork · Elia',
    imageSrc: '/products/Elia-1.png',
    altText: 'Elia: Official NYMBO concept illustration showing everyday household harmony. Not in-app UI.',
    aspectRatio: '9 / 16',
    isConceptArtwork: true,
    notes: 'Official illustration concept. Not in-app UI. Genuine Android device screen captures will be published upon release verification.',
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
    notes: 'Actual Android device screen captures will be published when the beta APK is ready.',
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
    notes: 'Genuine app walkthrough video will be published alongside the Android APK release.',
  },
];

export const NYMBO_VERIFIED_FEATURES: NymboFeature[] = [
  {
    id: 'feat-tasks',
    title: 'Shared household tasks',
    description: 'Share who does what around the house.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'CheckCircle2',
  },
  {
    id: 'feat-bills',
    title: 'Bills and payments',
    description: 'Keep track of what is due.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'CheckCircle2',
  },
  {
    id: 'feat-renewals',
    title: 'Recurring commitments and renewals',
    description: 'Stay on top of repeating commitments and renewal dates.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'Calendar',
  },
  {
    id: 'feat-reminders',
    title: 'Reminders',
    description: 'Get nudged before things are due.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'CheckCircle2',
  },
  {
    id: 'feat-members',
    title: 'Household members',
    description: 'Bring your household into one shared space.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'Users',
  },
  {
    id: 'feat-documents',
    title: 'Documents and attachments',
    description: 'Keep related files with the commitments they belong to.',
    status: 'available',
    statusLabel: 'Public Beta',
    iconName: 'Calendar',
  },
];

export const NYMBO_VERIFIED_SPECS: NymboTechSpec[] = [
  { label: 'Platform', value: 'Android', verified: true },
  { label: 'Release Status', value: 'Public beta (APK coming soon)', verified: true },
  { label: 'Developer', value: 'Aformix', verified: true },
  { label: 'Distribution Formats', value: 'Android APK, public beta', verified: true },
  { label: 'Category', value: 'House & Home / Productivity', verified: true },
];

export const NYMBO_FAQS: NymboFaqItem[] = [
  {
    question: 'What is NYMBO?',
    answer:
      'NYMBO is an Android app from Aformix that helps households organise shared tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents. It is not a budgeting or financial management app.',
  },
  {
    question: 'What does NYMBO help households manage?',
    answer:
      'Shared household tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents and attachments.',
  },
  {
    question: 'Is NYMBO available on Android?',
    answer:
      'Public beta APK coming soon for Android. The Download Beta APK button will be enabled on this page once the beta APK is ready.',
  },
  {
    question: 'How much does NYMBO cost?',
    answer:
      'The Free plan is $0 with up to 2 members and 25 MiB storage per household. NYMBO Plus is coming soon at $3.99 per month or $29.99 per year, with up to 10 members, 500 MiB storage per household, and custom reminder times. You cannot buy Plus yet.',
  },
  {
    question: 'How does shared household coordination work?',
    answer:
      'Household members share visibility into common commitments, chores, and schedules within their shared household space. All data is strictly partitioned by household identifier on the server, meaning members of one household cannot access or view records belonging to any other household.',
  },
  {
    question: 'How are my files and document attachments protected?',
    answer:
      'Attachments such as appliance manuals, receipts, and warranties are stored in private storage buckets with provider-managed volume encryption at rest. Attachments have no public URLs; access is mediated through authenticated household membership, generating secure signed URLs that expire after 300 seconds (5 minutes).',
  },
  {
    question: 'Can I delete my account or leave a household?',
    answer:
      'Yes. NYMBO supports self-service account deletion directly in the app. Leaving a household removes your membership while preserving your account. Deleting your account permanently removes your credentials and active sessions, while unlinking your user references on past household tasks. If you are the sole owner of a multi-member household, ownership must be transferred to another member before your account can be deleted. If you are the sole member of a household, deleting your account cleans up household storage attachments and deletes household records immediately.',
  },
  {
    question: 'Where can I read the legal policies?',
    answer:
      'You can read our Privacy Policy, Terms of Service, and Refund Policy for full details on data safety, usage terms, and planned NYMBO Plus billing.',
    link: {
      text: 'Read the NYMBO Privacy Policy',
      href: '/nymbo/privacy-policy',
    },
  },
];
