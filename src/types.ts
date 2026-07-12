export interface Author {
  name: string;
  title: string;
  credentials: string;
  avatar?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: Author;
  readTime: string;
  tags: string[];
  category: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  quote: string;
  location: string;
  date: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  price: string;
  features: string[];
  iconName: string;
  badge?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  regulationCode?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  subtitle: string;
  features: string[];
  highlight: boolean;
  tag?: string;
}

export interface CoverageArea {
  county: string;
  cities: string[];
  serviceFrequency: string;
  description?: string;
  region?: "Bay Area" | "Sacramento Valley" | "Central Valley" | "North Bay";
  highlighted?: boolean;
}

export interface BookingRequest {
  name: string;
  phone: string;
  email: string;
  company: string;
  truckCount: number;
  preferredDate: string;
  location: string;
  serviceType: string;
  comments?: string;
}
