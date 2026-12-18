import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';

export interface NavItem {
  id: string;
  label: string;
}

export interface Technology {
  name: string;
  icon: IconType;
  /** Brand color shown when the icon is hovered or focused. */
  color: string;
}

export interface TechCategory {
  title: string;
  items: Technology[];
}

export interface TimelineEntry {
  title: string;
  /** Where it happened, e.g. a school, company or "Self-directed". */
  place: string;
  /** Free text such as "Ongoing" or "Jun 2026 to Aug 2026". */
  period: string;
  /** Short category label shown on the entry. */
  kind: string;
  points: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  status: string;
  /** Two letters shown in place of a school logo. Replace with `logo` later. */
  monogram: string;
  logo?: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: IconType;
  /** Path or URL to a thumbnail. Leave empty to show the placeholder. */
  image?: string;
  /** Accessible description for the project image. */
  imageAlt?: string;
  /** Leave empty until the link exists. The button then shows as unavailable. */
  projectUrl?: string;
  repoUrl?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  category: string;
  description?: string;
  /** Path or URL to the certificate image. Leave empty to show the placeholder. */
  image?: string;
  /** Optional link to verify or view the certificate. */
  url?: string;
}

export interface JournalEntry {
  title: string;
  excerpt: string;
  category: string;
  /** ISO date such as "2026-11-25". Leave empty for entries still being written. */
  date?: string;
  /** Image paths for the entry's documentation gallery. */
  images?: string[];
  /** Link to the full post. Leave empty until it is published. */
  url?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}
