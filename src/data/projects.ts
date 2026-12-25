export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  /** Optional status label, e.g. "IN DEVELOPMENT". Leave empty to hide. */
  status: string;
  /** Editable placeholders — no invented URLs. */
  githubUrl: string;
  liveUrl: string;
}

export const projects: Project[] = [
  {
    id: 'p1',
    slug: 'slotqueue',
    title: 'SLOTQUEUE',
    category: 'Web Application / Intelligent Queue Management',
    description:
      'An intelligent queue management platform exploring Monte Carlo simulation and modern web application architecture.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Monte Carlo Simulation'],
    status: '',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'p2',
    slug: 'magerin',
    title: 'MAGERIN',
    category: 'Mobile Application / AI-Powered Habit Reminder',
    description:
      'A playful AI-powered daily reminder concept designed to help people manage everyday habits and routines.',
    tech: ['Mobile-first Development', 'AI Integration', 'Habit Management', 'Notification System'],
    status: '',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'p3',
    slug: 'dani-ai',
    title: 'DANI AI',
    category: 'Personal AI Assistant / Automation',
    description:
      'A personal AI assistant concept combining voice interaction, AI integration, desktop automation, and productivity workflows.',
    tech: ['Python', 'Voice Interaction', 'AI API Integration', 'Automation', 'MCP Ecosystem'],
    status: '',
    githubUrl: '',
    liveUrl: '',
  },
];