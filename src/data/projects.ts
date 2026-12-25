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
  /** Which CSS-built preview mock renders on the card. */
  preview: 'dashboard' | 'mobile' | 'terminal';
  /** Optional case-study copy. Empty fields are hidden on the detail page. */
  caseStudy?: {
    problem?: string;
    objectives?: string[];
    solution?: string;
    features?: string[];
    process?: string[];
  };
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
    preview: 'dashboard',
    caseStudy: {
      problem:
        'Queue management often leaves visitors guessing about wait times. SLOTQUEUE explores whether data-driven estimation — Monte Carlo simulation in particular — can make waiting feel predictable.',
      objectives: [
        'Practice a modern full-stack architecture: React + TypeScript frontend, FastAPI + PostgreSQL backend.',
        'Explore Monte Carlo simulation as a tool for wait-time estimation.',
        'Design secure session handling (JWT access tokens + rotating refresh cookie).',
      ],
      solution:
        'A full-stack queue management platform pairing a typed React frontend with a FastAPI + SQLAlchemy backend. Queues, tickets, and estimates are persisted in PostgreSQL; authentication is hardened with Argon2id hashing and rate limiting.',
      features: [
        'Queue and ticket management with live status transitions',
        'Monte Carlo–based wait-time estimation exploration',
        'Secure auth: Argon2id passwords, short-lived access tokens, rotating refresh cookies',
        'PostgreSQL persistence with Alembic migrations',
      ],
      process: [
        'Defined the domain model and API contract first, then the schema and migrations.',
        'Built the FastAPI backend with SQLAlchemy, then the React frontend against it.',
        'Hardened the auth flow (Argon2id, JWT, refresh rotation, rate limits) before polishing the UI.',
      ],
    },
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
    preview: 'mobile',
    caseStudy: {
      problem:
        'Building daily habits is easy to start and easy to forget. MAGERIN explores a playful, AI-assisted way to keep reminders feeling personal instead of robotic.',
      objectives: [
        'Design a mobile-first habit reminder concept with a friendly personality.',
        'Explore how AI could personalize reminder tone and timing.',
      ],
      solution:
        'A habit-reminder concept built mobile-first: lightweight habit tracking with playful AI-generated nudges that adapt to how the user actually uses the app.',
      features: ['Habit tracking lists', 'AI-personalized reminders', 'Notification system', 'Mobile-first interface'],
      process: [
        'Started as a design concept: flow, tone, and interface first, on a phone-sized canvas.',
        'Kept the architecture simple so AI integration can slot in as an optional layer.',
      ],
    },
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
    preview: 'terminal',
    caseStudy: {
      problem:
        'Repeated desktop workflows are a tax on focus. DANI AI explores an assistant that listens, understands intent, and dispatches automation so the user stays in flow.',
      objectives: [
        'Combine voice interaction with desktop automation in one assistant concept.',
        'Explore the MCP ecosystem as the integration boundary for tools.',
      ],
      solution:
        'A personal AI assistant concept: voice input decoded into intent, routed through AI APIs, with automation actions dispatched to the desktop — orchestrated around the MCP ecosystem.',
      features: ['Voice interaction', 'AI API integration', 'Desktop automation', 'Productivity workflows'],
      process: [
        'Prototyped the interaction loop first: voice → intent → action → confirmation.',
        'Designed around the MCP ecosystem so new tools plug in without rewiring the core.',
      ],
    },
  },
];