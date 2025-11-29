import { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  category: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface UseCase {
  id: string;
  label: string;
  promptTemplate: string;
  icon: LucideIcon;
  description: string;
}

export interface PricingTier {
  name: string;
  price: number; // Monthly price
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
}

export interface CaseStudyMetric {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  metrics: CaseStudyMetric[];
  image: string;
  reverse?: boolean; // For alternating layout
}

export interface FAQItem {
  question: string;
  answer: string;
}