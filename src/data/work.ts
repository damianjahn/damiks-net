export type WorkItem = {
  title: string;
  summary: string;
};

export const work: WorkItem[] = [
  {
    title: 'TiVo OS Release Quality',
    summary:
      '4,052 release tests coordinated, 92.2% pass rate, 13 blockers raised and 0 left open.',
  },
  {
    title: 'Interoperability Lab & Plugfests',
    summary:
      'Audio/Video & Interop ownership, 2026 Berlin Plugfest (97% pass rate across 106 partner cases, 20+ product demos).',
  },
  {
    title: 'QA from Zero at Enxoo',
    summary:
      'End-to-end test process, Gherkin specs, and Python/Selenium automation for a Salesforce HR product.',
  },
  {
    title: '"AI at Work" & ERG Leadership',
    summary:
      'Organizing company-wide sessions (140 registrations, 110+ live attendees, ~100 on-demand views).',
  },
];
