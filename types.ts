import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  title: string;
  price: string;
  originalPrice?: string;
  description: string;
  features: PricingFeature[];
  buttonText: string;
  isPopular?: boolean;
  isPremium?: boolean;
}

export interface PortfolioItem {
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface SocialLink {
  icon: LucideIcon;
  href: string;
}
