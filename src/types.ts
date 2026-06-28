export type Language = 'en' | 'fr';

export interface ServiceItem {
  id: string;
  iconName: string;
  image: string;
  title: {
    en: string;
    fr: string;
  };
  shortDesc: {
    en: string;
    fr: string;
  };
  fullDesc: {
    en: string;
    fr: string;
  };
  features: {
    en: string[];
    fr: string[];
  };
  category: 'residential' | 'commercial' | 'specialized';
  popular?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: {
    en: string;
    fr: string;
  };
  location: string;
  rating: number;
  content: {
    en: string;
    fr: string;
  };
  serviceId: string;
  date: string;
}

export interface FAQItem {
  question: {
    en: string;
    fr: string;
  };
  answer: {
    en: string;
    fr: string;
  };
  category: string;
}

export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  serviceRequired: string;
  preferredDate: string;
  propertyType: string;
  areaSqm?: number;
  message: string;
}
