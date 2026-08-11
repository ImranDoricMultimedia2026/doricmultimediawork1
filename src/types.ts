export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  benefits: string[];
  useCase: string;
  badge?: string;
}

export interface TallySolution {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  heroTagline: string;
  shortDesc: string;
  fullDesc: string;
  keyFeatures: { title: string; desc: string }[];
  benefits: string[];
  targetAudience: string[];
  ctaText: string;
  stats?: { label: string; value: string }[];
}

export interface ClientItem {
  id: string;
  name: string;
  category: 'Manufacturing' | 'Retail & Trading' | 'CA & Finance' | 'Logistics & Healthcare' | 'Enterprise';
  location: string;
  logoText: string;
  description?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  location: string;
  rating: number;
  content: string;
  solutionUsed: string;
  year: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  category: 'Award' | 'Milestone' | 'Certification';
  description: string;
  highlightStat?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Training & Seminars' | 'Client Events' | 'Expos & Summits' | 'Corporate Campus';
  imageUrl: string;
  date: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Tally Updates' | 'GST & Taxation' | 'MSME Growth' | 'Technology';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
  relatedSlugs?: string[];
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceCategory: string;
  message: string;
}

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/tally-software'
  | '/tally-capital'
  | '/tally-course'
  | '/tally-xcelerator'
  | '/clients'
  | '/achievements'
  | '/gallery'
  | '/blog'
  | '/contact'
  | '/sitemap'
  | string;
