export type BuildingItem = {
  title: string;
  description: string;
  status: string;
};

export const buildingItems: BuildingItem[] = [
  {
    title: 'Personal AI team',
    description:
      'A setup of specialized AI agents that help me track trends, plan content, and handle day-to-day life ops without drowning in tabs.',
    status: 'Active',
  },
  {
    title: 'Damiks OS',
    description:
      'My personal Notion workspace and dashboard for organizing goals, learning, and weekly routines in one place.',
    status: 'Always evolving',
  },
  {
    title: 'Tiny single-purpose tools',
    description:
      'Small scratch-my-own-itch utilities like German flashcards and a training tracker, built to stay simple and fast.',
    status: 'Internal prototypes',
  },
];
