import { ReactNode } from 'react';

export type LanguageCode = 'en' | 'hi' | 'kn' | 'ta' | 'te' | 'de' | 'fr';

export interface NavItem {
  id?: string; // Added for editing purposes
  label: string;
  to: string; // ID or Route
  isExternal?: boolean; // For separate pages like Careers
  isVisible: boolean;
}

export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: ReactNode | string; // Allow string for stored data (icon name)
  tags: string[];
  isVisible: boolean;
}

export interface Product {
  id: string;
  name: string;
  version: string; // Added field
  description: string;
  status: 'Live' | 'Beta' | 'Planning' | 'Alpha' | 'Coming Soon' | 'Development' | 'Retired';
  tags: string[];
  icon?: string; // URL or Base64
  isVisible: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'Web App' | 'Mobile App' | 'AI Chatbot' | 'Blockchain' | 'Data Science' | 'IoT' | 'Cloud' | 'Machine Learning' | 'Web' | 'Cybersecurity';
  techStack: string[];
  videoUrl: string; // URL for the demo video
  image: string; // Thumbnail
  isVisible: boolean;
}

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Contract' | 'Internship';
  description: string;
  isVisible: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isVisible: boolean;
}

export interface SiteStats {
  projectCount: string;
  retentionRate: string;
}

export interface IndexData {
  heroTagline: string;
  heroSubtitle: string;
  btnBuild: string;
  btnServices: string;
}

export interface AdminUser {
  email: string;
  name: string;
  role: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userEmail: string;
  action: string;
  details: string;
  ipAddress: string;
  userAgent: string;
}
