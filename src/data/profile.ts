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
  contact: {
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
  contact: {
    email: 'email@example.com',
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/in/',
    instagram: 'https://instagram.com/',
  },
};