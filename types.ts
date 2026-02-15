import { LucideIcon } from 'lucide-react';

export interface WorkflowStep {
  id: string;
  label: string;
  icon: LucideIcon;
  type: 'trigger' | 'action' | 'condition';
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  workflow: WorkflowStep[];
  link?: string;
  status: 'active' | 'archived' | 'development';
}

export interface Skill {
  name: string;
  category: 'Trigger' | 'Logic' | 'Action' | 'Infrastructure';
  icon: LucideIcon;
  proficiency: number; // 0-100
}

export interface NavItem {
  label: string;
  href: string;
}
