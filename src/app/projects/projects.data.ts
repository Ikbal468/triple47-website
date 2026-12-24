export type ProjectCategory = 'Web App' | 'Static Website' | 'Backend Automation';
export type ProjectFilter = 'All' | ProjectCategory;

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  description: string;
  url?: string;
  badge?: string;
  credentials?: { username: string; password: string };
  cta?: { label: string; route: string; service: string };
}

export const FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Web App', label: 'Web App' },
  { value: 'Static Website', label: 'Static Websites' },
  { value: 'Backend Automation', label: 'Backend Automation' },
];

export const PROJECTS: Project[] = [
  {
    id: 'qconnect',
    name: 'QConnect (Smart LED & Solar Streetlight System)',
    category: 'Web App',
    url: 'https://qconnect-qluxv2.netlify.app/',
    description:
      'Enterprise IoT web application for monitoring and controlling smart LED and solar streetlight networks.',
    credentials: { username: '123', password: '123' },
  },
  {
    id: 'ayam-gepuk',
    name: "Ayam Gepuk D'Talam",
    category: 'Static Website',
    url: 'https://ayamgepukdtalam.netlify.app/',
    description:
      'High-converting, mobile-responsive F&B brand website showcasing signature menus, outlet details, and direct ordering pathways.',
  },
  {
    id: 'projectx25',
    name: 'ProjectX25',
    category: 'Static Website',
    url: 'https://projectx25.netlify.app/',
    description:
      'Modern digital showcase engineered for fast load speeds, responsive layouts, and clean visual hierarchy.',
  },
  {
    id: 'whatsapp-bot',
    name: 'WhatsApp Auto-Reply & Anti-Deletion Bot',
    category: 'Backend Automation',
    badge: 'Backend Only • Custom Request',
    description:
      'Custom server-side WhatsApp automation engine featuring rule-based auto-replies, webhook integrations, and real-time anti-deletion message capture.',
    cta: { label: 'Request Custom Bot', route: '/contact', service: 'WhatsApp Automation Bot' },
  },
];
