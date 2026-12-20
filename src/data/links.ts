export type HubLink = {
  name: string;
  href: string;
  detail: string;
  external: boolean;
  featured?: boolean;
};

export type LinkGroup = {
  id: 'professional' | 'personal';
  title: string;
  links: HubLink[];
};

export const linkGroups: LinkGroup[] = [
  {
    id: 'professional',
    title: 'Professional',
    links: [
      {
        name: 'LinkedIn',
        href: 'https://linkedin.com/in/damian-jahn',
        detail: 'Full profile & career updates',
        external: true,
        featured: true,
      },
      {
        name: 'GitHub',
        href: 'https://github.com/damianjahn',
        detail: 'github.com/damianjahn',
        external: true,
      },
      {
        name: 'Email',
        href: 'mailto:damian.jahn@icloud.com',
        detail: 'damian.jahn@icloud.com',
        external: false,
      },
    ],
  },
  {
    id: 'personal',
    title: 'Personal',
    links: [
      {
        name: 'Instagram',
        href: 'https://instagram.com/itsdamiks',
        detail: '@itsdamiks',
        external: true,
      },
      {
        name: 'X',
        href: 'https://x.com/itsdamiks',
        detail: '@ItsDamiks',
        external: true,
      },
      {
        name: 'Threads',
        href: 'https://www.threads.com/@itsdamiks',
        detail: '@ItsDamiks',
        external: true,
      },
      {
        name: 'Strava',
        href: 'https://www.strava.com/athletes/203557769',
        detail: 'Running & activities',
        external: true,
      },
    ],
  },
];
