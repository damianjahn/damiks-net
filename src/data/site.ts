export const site = {
  name: 'Damian Jahn',
  domain: 'damiks.net',
  url: 'https://damiks.net',
  title: 'Damian Jahn',
  description:
    "Hi, I'm Damian. I spend my time exploring AI and tech, building small tools for myself, running and lifting, and listening to way too much Lady Gaga. Most of my day-to-day thoughts live on X, and LinkedIn has the work side.",
  locale: 'en_US',
  greeting: "Hi, I'm Damian.",
  intro:
    'I spend my time exploring AI and tech, building small tools for myself, running and lifting, and listening to way too much Lady Gaga. Most of my day-to-day thoughts live on X, and LinkedIn has the work side.',
  email: 'damian.jahn@icloud.com',
  linkedin: 'https://linkedin.com/in/damian-jahn',
  x: 'https://x.com/itsdamiks',
  xHandle: '@ItsDamiks',
  instagram: 'https://instagram.com/itsdamiks',
  instagramHandle: '@itsdamiks',
  github: 'https://github.com/damianjahn',
  threads: 'https://www.threads.com/@itsdamiks',
  threadsHandle: '@ItsDamiks',
  strava: 'https://www.strava.com/athletes/203557769',
  copyrightStartYear: 2018,
  building:
    "Small tools and experiments I build to scratch my own itch, from personal trackers and study helpers to AI workflows. Right now it's mostly internal prototypes, and anything useful enough for other people will land here first.",
  startHereLead: "A few posts that capture what I'm into:",
} as const;

export const navLinks = [
  { href: '#now', label: 'Now' },
  { href: '#building', label: 'Building' },
  { href: '#start', label: 'Start here' },
  { href: '#links', label: 'Links' },
] as const;
