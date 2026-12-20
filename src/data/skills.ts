export type SkillGroup = {
  title: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: 'Automation & Testing',
    items: [
      'Python',
      'Pytest',
      'Selenium',
      'Jenkins',
      'Allure',
      'Postman',
      'REST APIs',
      'Gherkin',
      'Release / Regression / Acceptance / Stability Testing',
    ],
  },
  {
    title: 'Domains',
    items: [
      'Smart TVs (TiVo OS)',
      'Set-Top Boxes',
      'Automotive (BMW TiVo for Auto)',
      'Audio / Video & Interoperability',
      'Salesforce',
      'Open Banking (PSD2)',
    ],
  },
  {
    title: 'Leadership',
    items: [
      'Test Strategy',
      'Interop Lab Building',
      'Mentoring & Onboarding',
      'Event Organization',
      'Client Workshops',
    ],
  },
];
