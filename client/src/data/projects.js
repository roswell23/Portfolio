/**
 * Verified portfolio projects maintained locally.
 * Optional links and screenshots remain null until verified URLs/assets are added.
 */
export const PROJECTS = [
  {
    id: 'todoflow',
    name: 'TodoFlow',
    category: 'Full-Stack',
    description: 'Task management app with JWT authentication, Argon2 password hashing, and a PostgreSQL REST API.',
    techStack: ['JWT', 'Argon2', 'REST API', 'PostgreSQL'],
    keyFeatures: [],
    challenges: null,
    image: './public/TodoFlow.png',
    imageAlt: "TodoFlow",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'kapeniulit',
    name: 'Kapeniulit',
    category: 'Frontend',
    description: 'Responsive coffee shop storefront built with React and a mobile ready browsing experience.',
    techStack: ['React', 'Responsive UI'],
    keyFeatures: [],
    challenges: null,
    image: './public/Kapeniross.png',
    imageAlt: "kapeniulit",
    githubUrl: "https://github.com/roswell23/Kapenirossv2",
    liveUrl: "https://kapenirossv2.netlify.app",
  },
  {
    id: 'velora',
    name: 'Velora',
    category: 'Full-Stack',
    description: 'Full-stack commerce app pairing a React storefront with an Express API and PostgreSQL persistence.',
    techStack: ['React', 'Express', 'PostgreSQL', 'Prisma', 'Vitest'],
    keyFeatures: [],
    challenges: null,
    image: './public/Velora.png',
    imageAlt: "Velora",
    githubUrl: "https://github.com/roswell23/Velora",
    liveUrl: "https://velora-ecom-seven.vercel.app/",
  },
];

