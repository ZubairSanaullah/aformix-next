/**
 * NYMBO Play Store-Style Listing Types
 *
 * All data fields represent verified facts about NYMBO.
 * Pre-release states are explicitly typed to avoid fabricated metrics.
 */

export interface NymboAppIdentity {
  name: string;
  tagline: string;
  developer: string;
  developerUrl: string;
  categories: string[];
  statusLabel: string;
  releaseSchedule: {
    privateBeta: string;
    publicLaunch: string;
  };
}

export interface NymboListingStats {
  ratingDisplay: string;
  ratingSubtext: string;
  reviewCountDisplay: string;
  reviewSubtext: string;
  downloadsDisplay: string;
  downloadsSubtext: string;
  cohortDisplay: string;
  cohortSubtext: string;
  contentRatingDisplay?: string;
  contentRatingSubtext?: string;
  compatibilityDisplay: string;
  compatibilitySubtext: string;
}

export type NymboMediaType = 'concept-art' | 'placeholder';

export interface NymboMediaItem {
  id: string;
  type: NymboMediaType;
  title: string;
  subtitle: string;
  badge: string;
  imageSrc?: string;
  altText?: string;
  aspectRatio: string;
  isConceptArtwork: boolean;
  notes?: string;
  placeholderIcon?: 'smartphone' | 'video';
}

export interface NymboFeature {
  id: string;
  title: string;
  description: string;
  status: 'planned' | 'in-development' | 'available';
  statusLabel: string;
  iconName: 'CheckCircle2' | 'Users' | 'Calendar' | 'Smartphone';
}

export interface NymboTechSpec {
  label: string;
  value: string;
  verified: boolean;
}

export interface NymboFaqItem {
  question: string;
  answer: string;
  link?: {
    text: string;
    href: string;
  };
}

export interface ProductReviewItem {
  id: string;
  authorName: string;
  rating: number;
  title?: string | null;
  content: string;
  createdAt: string;
}

export interface ProductReviewsResponse {
  averageRating: number | null;
  totalReviews: number;
  distribution: Record<number, number>;
  reviews: ProductReviewItem[];
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
    totalCount: number;
  };
}
