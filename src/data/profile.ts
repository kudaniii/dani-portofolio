export interface Profile {
  wordmark: string;
  tagline: string;
  roles: string[];
  headlineLines: string[];
  description: string;
  nav: { id: string; label: string }[];
  about: {
    kicker: string;
    paragraphs: string[];
    finale: string;
  };
  skills: {
    kicker: string;
    heading: string;
    description: string;
    categories: { name: string; tech: string[] }[];
  };
  works: {
    kicker: string;
    headline: string;
    description: string;
    instruction: string;
  };
  journey: {
    kicker: string;
    heading: string;
    description: string;
    items: {
      /** Generic stage label — edit freely, no invented dates/companies. */
      era: string;
      title: string;
      note: string;
    }[];
  };
  contact: {
    kicker: string;
    headline: string;
    support: string;
    email: string;
    github: string;
    linkedin: string;
    instagram: string;
  };
}

export const profile: Profile = {
  wordmark: 'DANIII',
  tagline: 'BEYOND THE INTERFACE',
  roles: ['Developer', 'Technology Enthusiast', 'Creative Technologist'],
  headlineLines: ['I BUILD DIGITAL EXPERIENCES', 'THAT MATTER.'],
  description:
    'Exploring technology, building digital products, and turning ideas into meaningful experiences.',
  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'works', label: 'Works' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ],
  about: {
    kicker: '01 — THE JOURNEY',
    paragraphs: [
      'I am a technology enthusiast passionate about software development, networking, cybersecurity, and creating digital experiences.',
      'I enjoy exploring how technology works, solving technical challenges, and turning ideas into functional digital products.',
      'My journey is driven by curiosity, experimentation, and continuous learning.',
    ],
    finale: '— DANIII.',
  },
  skills: {
    kicker: '02 — THE ARSENAL',
    heading: 'TECHNICAL ARSENAL.',
    description:
      'Technologies and disciplines I explore, learn, and apply across real projects — no percentages, no noise.',
    categories: [
      {
        name: 'Frontend Development',
        tech: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Vite'],
      },
      {
        name: 'Backend Development',
        tech: ['FastAPI', 'REST API Design', 'SQLAlchemy', 'Alembic', 'PyJWT'],
      },
      {
        name: 'Database Management',
        tech: ['PostgreSQL', 'SQL', 'Schema Design', 'Query Optimization', 'Migrations'],
      },
      {
        name: 'Cybersecurity',
        tech: ['Authentication & Authorization', 'Argon2id Hashing', 'Secure Session Design', 'Rate Limiting'],
      },
      {
        name: 'Networking',
        tech: ['Network Fundamentals', 'TCP/IP', 'DNS', 'Security Concepts'],
      },
      {
        name: 'AI & Automation',
        tech: ['Python', 'LLM Integrations', 'Voice Interaction', 'Automation Workflows', 'MCP Ecosystem'],
      },
    ],
  },
  works: {
    kicker: '03 — SELECTED WORKS',
    headline: "THINGS I'VE BUILT.",
    description: 'A collection of ideas, experiments, and digital products.',
    instruction: 'SCROLL TO EXPLORE — CLICK TO DISCOVER.',
  },
  journey: {
    kicker: '04 — THE JOURNEY SO FAR',
    heading: 'EXPERIENCE & MILESTONES.',
    description:
      'Where I have been and where I am heading — a timeline of learning, building, and curiosity. No invented titles or dates: just the path as it happened.',
    items: [
      {
        era: '01',
        title: 'The Starting Point',
        note: 'Curiosity about how technology works — taking things apart mentally and rebuilding them as software.',
      },
      {
        era: '02',
        title: 'First Systems',
        note: 'Learning to build backend services, databases, and APIs — my early experiments with real projects.',
      },
      {
        era: '03',
        title: 'Designing Interfaces',
        note: 'Moving from functional to expressive: discovering UI craft, motion design, and the developer as designer.',
      },
      {
        era: '04',
        title: 'Building Products',
        note: 'Shipping complete systems end to end — from queue management platforms to personal AI assistants.',
      },
      {
        era: '05',
        title: 'Exploring Automation',
        note: 'Connecting AI, voice, and desktop workflows into assistants and tools that do real work.',
      },
      {
        era: 'NEXT',
        title: 'What Comes Next',
        note: 'Deeper systems, sharper craft, and more products that make technology feel human.',
      },
    ],
  },
  contact: {
    kicker: '05 — LET\'S CONNECT',
    headline: 'EVERY GREAT IDEA STARTS WITH A CONVERSATION.',
    support: "Have an idea, a project, or simply want to connect? Let's make something meaningful.",
    email: 'email@example.com',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
    instagram: 'https://instagram.com/',
  },
};