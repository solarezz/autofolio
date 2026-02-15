import { 
  Zap, 
  Database, 
  Mail, 
  Webhook, 
  FileJson, 
  Slack, 
  Github, 
  Server, 
  Cpu, 
  Globe, 
  Code,
  Workflow,
  Bot,
  MessageSquare,
  Sheet,
  Mic,
  FileText,
  Phone,
  Clock,
  Facebook,
  Calculator,
  MapPin,
  CheckCircle,
  UserPlus,
  Terminal
} from 'lucide-react';
import { Project, Skill, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', href: '#hero' },
  { label: 'Workflows', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Connect', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'n8n', category: 'Logic', icon: Workflow, proficiency: 95 },
  { name: 'Make.com', category: 'Logic', icon: Zap, proficiency: 90 },
  { name: 'Python', category: 'Action', icon: Code, proficiency: 85 },
  { name: 'JavaScript/TS', category: 'Action', icon: FileJson, proficiency: 80 },
  { name: 'PostgreSQL', category: 'Infrastructure', icon: Database, proficiency: 75 },
  { name: 'Linux', category: 'Infrastructure', icon: Terminal, proficiency: 85 },
  { name: 'OpenAI API', category: 'Trigger', icon: Bot, proficiency: 85 },
  { name: 'Webhooks', category: 'Trigger', icon: Webhook, proficiency: 95 },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AI Quote Automation System',
    description: 'Designed an AI-powered workflow that converts voice input into structured CRM data. Automated product matching, quote generation, and invoice creation through CRM integration.',
    status: 'active',
    tags: ['AI', 'Python', 'REST API', 'CRM', 'Automation'],
    workflow: [
      { id: 'p1_1', label: 'Voice Input', icon: Mic, type: 'trigger', description: 'Sales voice note' },
      { id: 'p1_2', label: 'AI Parse', icon: Bot, type: 'condition', description: 'Transcribe & Extract' },
      { id: 'p1_3', label: 'Match Product', icon: Database, type: 'action', description: 'Query inventory' },
      { id: 'p1_4', label: 'Gen. Quote', icon: FileText, type: 'action', description: 'Create PDF' },
      { id: 'p1_5', label: 'CRM Sync', icon: Zap, type: 'action', description: 'Update Deal' },
    ]
  },
  {
    id: '2',
    title: 'Lead Lifecycle Automation',
    description: 'Built a fully automated lead pipeline from Facebook Ads to CRM, automated calls, and long-term email sequences.',
    status: 'active',
    tags: ['Make', 'CRM', 'API Integration', 'Workflow Automation'],
    workflow: [
      { id: 'p2_1', label: 'FB Lead', icon: Facebook, type: 'trigger', description: 'New Ad lead' },
      { id: 'p2_2', label: 'Create Contact', icon: UserPlus, type: 'action', description: 'Add to CRM' },
      { id: 'p2_3', label: 'Auto Call', icon: Phone, type: 'action', description: 'Trigger dialer' },
      { id: 'p2_4', label: 'Wait 2d', icon: Clock, type: 'condition', description: 'Delay logic' },
      { id: 'p2_5', label: 'Email Seq', icon: Mail, type: 'action', description: 'Drip campaign' },
    ]
  },
  {
    id: '3',
    title: 'Invoice Automation (US & Canada)',
    description: 'Implemented automated invoice generation with region-specific tax logic and CRM synchronization.',
    status: 'active',
    tags: ['Make', 'QuickBooks API', 'Financial Automation', 'Integration'],
    workflow: [
      { id: 'p3_1', label: 'Deal Won', icon: CheckCircle, type: 'trigger', description: 'CRM trigger' },
      { id: 'p3_2', label: 'Check Region', icon: MapPin, type: 'condition', description: 'US or Canada?' },
      { id: 'p3_3', label: 'Tax Logic', icon: Calculator, type: 'action', description: 'Calculate tax' },
      { id: 'p3_4', label: 'Invoice', icon: FileText, type: 'action', description: 'Generate PDF' },
      { id: 'p3_5', label: 'QuickBooks', icon: Server, type: 'action', description: 'Sync Finance' },
    ]
  }
];

export const BIO_TEXT = `I design and build autonomous digital systems. Specializing in connecting disjointed APIs, orchestrating complex logic, and replacing manual toil with reliable code.`;
