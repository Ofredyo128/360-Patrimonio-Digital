
export type Language = 'pt' | 'en';

export enum PlanType {
  DAILY = 'DAILY',
  MONTHLY = 'MONTHLY',
  ANNUAL = 'ANNUAL'
}

export interface User {
  id: string;
  name: string;
  email: string;
  address?: string;
  contact?: string;
  subscription?: {
    type: PlanType;
    expiryDate: string;
  };
  role: 'user' | 'admin';
}

export interface HeritageItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  galleryImages?: string[];
  isPaid: boolean;
  category: 'document' | 'monument';
  year?: string;
  location?: string;
  conservationSite?: string;
  publicationDate?: string;
  tourUrl?: string;
}

export interface Translation {
  navHome: string;
  navAcervos: string;
  nav3D: string;
  navPricing: string;
  navAbout: string;
  navLogin: string;
  navAdmin: string;
  heroTitle: string;
  heroSub: string;
  freeBadge: string;
  premiumBadge: string;
  planDaily: string;
  planMonthly: string;
  planAnnual: string;
  savePercent: string;
  ctaExplore: string;
  ctaSubscribe: string;
  descDigital: string;
}
