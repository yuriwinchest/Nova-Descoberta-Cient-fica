import { ReactNode } from 'react';

export interface SectionProps {
  className?: string;
  children?: ReactNode;
}

export interface StatItem {
  value: number;
  label: string;
  suffix?: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface TechItem {
  title: string;
  description: string;
}
