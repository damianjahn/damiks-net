export type HubLink = {
  name: string;
  href: string;
  detail: string;
  external: boolean;
};

export const hubLinks: HubLink[] = [
  {
    name: 'X',
    href: 'https://x.com/itsdamiks',
    detail: '@ItsDamiks',
    external: true,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/damian-jahn',
    detail: 'Full profile & career updates',
    external: true,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/itsdamiks',
    detail: '@itsdamiks',
    external: true,
  },
  {
    name: 'Email',
    href: 'mailto:damian.jahn@icloud.com',
    detail: 'damian.jahn@icloud.com',
    external: false,
  },
];
