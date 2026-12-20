export type ExperienceRole = {
  title: string;
  period: string;
};

export type ExperienceItem = {
  company: string;
  roles: ExperienceRole[];
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: 'Xperi',
    roles: [
      { title: 'Sr Engineer, Software QA (Product QA)', period: '2024 – Present' },
      { title: 'Engineer, Software QE / Agile Tester', period: 'Sep 2021 – 2024' },
    ],
    highlights: [
      'Quality engineering across TiVo OS smart TVs & set-top boxes, BMW TiVo for Auto, and Oyster / Vestel platforms.',
      'Owns Audio, Video & Interoperability test areas, coordinates release testing, and helps shape test automation strategy.',
      'Early Professionals ERG leader & event organizer ("AI at Work", Professional Journeys sessions); partner collaboration at industry events across Munich, Paris, London, Brussels & Berlin.',
    ],
  },
  {
    company: 'Enxoo',
    roles: [{ title: 'Software QA Engineer', period: 'Dec 2020 – Sep 2021' }],
    highlights: [
      'Built the QA process from zero for a Salesforce-based HR product (Gherkin, Python, Selenium).',
      'Led client workshops and product demos.',
    ],
  },
  {
    company: 'PKO Finat / PKO Bank Polski',
    roles: [{ title: 'Junior Python Developer / Tester', period: 'Oct 2019 – Aug 2020' }],
    highlights: ['PSD2 Open Banking, REST API testing in Postman, and IKO mobile app testing.'],
  },
  {
    company: 'Sony Electronics',
    roles: [
      { title: 'Sales Mentor', period: 'May 2018 – Jun 2019' },
      { title: 'Sales Representative', period: 'Jul 2016 – May 2018' },
    ],
    highlights: [
      'Delivered PLN 100k+ in monthly sales per store; hired and trained new sales representatives.',
    ],
  },
];
