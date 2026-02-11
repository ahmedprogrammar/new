export enum ServiceType {
  MEDICAL = 'طبي',
  FOOD = 'توزيع طعام',
  REST = 'استراحة',
  LOST = 'مفقودات',
  GUIDE = 'إرشاد تائهين',
  TRANSPORT = 'نقل وتفويج',
  CLEANING = 'خدمات نظافة',
  AMANAT = 'أمانات',
  WC = 'صحيات'
}

export type VisitorProfile = 'general' | 'elderly' | 'family' | 'special';
export type Language = 'ar' | 'fa' | 'en';

export interface ServiceLocation {
  id: string;
  name: string;
  type: ServiceType;
  lat: number;
  lng: number;
  description: string;
  status: 'نشط' | 'مزدحم' | 'مغلق';
  phone?: string;
  isMobile?: boolean; // New flag for mobile units
  heading?: number; // New property for rotation
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface Ritual {
  id: number;
  title: string;
  category: string;
  duration: string;
  content?: string; // The text of the Dua/Ziyara
  audioUrl?: string;
}