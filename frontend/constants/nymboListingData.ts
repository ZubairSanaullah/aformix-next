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
  developer: 'Aformix',
  developerUrl: 'https://www.aformix.com',
  categories: ['House & Home', 'Family Organizer', 'Productivity'],
  statusLabel: 'Pre-release · In Development',
  releaseSchedule: {
    privateBeta: 'Syncing Soon',
    publicLaunch: 'Syncing Soon',
  },
};

export const NYMBO_HONEST_STATS: NymboListingStats = {
  ratingDisplay: '—',
  ratingSubtext: 'Not yet rated (Pre-release)',
  reviewCountDisplay: '0',
  reviewSubtext: '0 public reviews',
  downloadsDisplay: 'Pre-release',
  downloadsSubtext: 'Syncing Soon',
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
  { label: 'Release Status', value: 'Pre-release · Syncing Soon', verified: true },
  { label: 'Developer', value: 'Aformix', verified: true },
  { label: 'Distribution Formats', value: 'Approved Android APK & Google Play (Planned)', verified: true },
  { label: 'Category', value: 'House & Home / Productivity', verified: true },
  { label: 'Content Rating', value: 'Content rating pending (Awaiting formal classification)', verified: false },
];

export const NYMBO_FAQS: NymboFaqItem[] = [
  {
    question: 'What is NYMBO designed for?',
    answer:
      'NYMBO is an Android app from Aformix that helps households organise shared tasks, bills and payments, recurring commitments and renewals, reminders, household members, and documents. It is not a budgeting or financial management app.',
  },
  {
    question: 'How does shared household coordination work?',
    answer:
      'Household members share visibility into common commitments, chores, and schedules within their shared household space. All data is strictly partitioned by household identifier on the server, meaning members of one household cannot access or view records belonging to any other household.',
  },
  {
    question: 'Is NYMBO available on Android yet?',
    answer:
      'NYMBO is currently in a private beta for Android. We are inviting a first cohort of 10 testers, selected by manual review, and there is no public release date yet. Selected testers receive the test build through restricted Google Drive access.',
    link: {
      text: 'Apply for the private beta',
      href: '/nymbo/beta',
    },
  },
  {
    question: 'How are my files and document attachments protected?',
    answer:
      'Attachments such as appliance manuals, receipts, and warranties are stored in private storage buckets with provider-managed volume encryption at rest. Attachments have no public URLs; access is mediated through authenticated household membership, generating secure signed URLs that expire after 300 seconds (5 minutes).',
  },
  {
    question: 'Can I delete my account or leave a household?',
    answer:
      'Yes. NYMBO supports self-service account deletion directly in the app. Leaving a household removes your membership while preserving your account. Deleting your account permanently removes your credentials and active sessions, while unlinking your user references on past household tasks. If you are the sole owner of a multi-member household, ownership must be transferred to another member before your account can be deleted. If you are the sole member of a household, deleting your account cleans up household storage attachments and deletes household records immediately. Operational deletions are immediate; provider disaster-recovery backups expire according to infrastructure lifecycle schedules.',
  },
  {
    question: 'Where can I read the full NYMBO Privacy Policy?',
    answer:
      'You can review our complete data safety disclosures, zero-tracker mobile implementation audit, third-party infrastructure providers, and privacy contact details on our dedicated privacy policy page.',
    link: {
      text: 'Read the NYMBO Privacy Policy',
      href: '/nymbo/privacy-policy',
    },
  },
];
