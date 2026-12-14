export type WebsiteCategory =
  | 'all'
  | 'food-dining'
  | 'health-beauty'
  | 'business-law'
  | 'fitness-wellness'
  | 'pets-local';

export interface WebsiteProject {
  id: string;
  title: string;
  category: Exclude<WebsiteCategory, 'all'>;
  categoryLabel: string;
  videoUrl: string;
  posterUrl: string;
  aspectRatio: string;
  summary: string;
}

export interface ClientFeedback {
  id: string;
  clientName: string;
  role: string;
  business: string;
  location: string;
  projectType: string;
  rating: number;
  quote: string;
  outcome: string;
}

export interface HighlightCommitment {
  value: string;
  label: string;
  description: string;
  targetSection?: string;
}

export interface DesignerProfileData {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  email: string;
  instagram: string;
}
