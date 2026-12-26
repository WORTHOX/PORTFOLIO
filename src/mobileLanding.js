// Shared section metadata and compact-screen detection.
export const mobileSections = {
  '/': {
    key: 'home', nav: 'Home', eyebrow: 'Welcome to my workspace', first: 'Sumit', second: 'Prasad',
    role: 'Data Analyst · Data Scientist',
    description: 'I transform complex datasets into actionable insights and intelligent systems. Let’s uncover the patterns that drive the future.',
    detail: '/home/info', action: 'About me & résumé', accent: '#9fb9ff', gradient: '#78a6ff, #b587ff',
  },
  '/works': {
    key: 'works', nav: 'Works', eyebrow: 'Professional journey', first: 'Professional', second: 'Internships',
    role: 'SDE · Data analytics · System design',
    description: 'Building scalable solutions in real-world environments. My experience spans data-driven insights and robust software systems.',
    detail: '/works/info', action: 'View experience', accent: '#69eabb', gradient: '#69eabb, #a9ed83',
  },
  '/projects': {
    key: 'projects', nav: 'Projects', eyebrow: 'Engineering & design', first: 'Selected', second: 'Projects',
    role: 'Full stack · Freelance · Open source',
    description: 'A curated selection of technical challenges I’ve tackled, from freelance platforms to data visualization tools.',
    detail: '/projects/info', action: 'Explore projects', accent: '#e0c8a7', gradient: '#f5efe5, #c9af89',
  },
  '/interests': {
    key: 'interests', nav: 'Interests', eyebrow: 'Beyond the code', first: 'Creative', second: 'Interests',
    role: 'Music · Art · Tech',
    description: 'Where logic meets imagination. Exploring new sounds, visuals, and ideas to keep the creative engine running.',
    detail: '/interests/info', action: 'Explore interests', accent: '#fb9fe9', gradient: '#f6a3e6, #f3d58e',
  },
};

export const mobilePath = path => path === '/home' ? '/' : path.replace(/\/$/, '') || '/';
export const isCompactScreen = () => typeof window === 'undefined' || window.matchMedia('(max-width: 767px), (pointer: coarse) and (max-width: 1023px)').matches;
export const pageTitle = path => mobileSections[path] && (path === '/' ? 'Sumit Prasad — Data Scientist & Analyst' : mobileSections[path].first + ' ' + mobileSections[path].second + ' | Sumit Prasad');
