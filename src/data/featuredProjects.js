export const featuredProjects = [
  {
    title: 'deep-dive',
    lead: 'An AI data tool I designed and built on my own at Cardone Ventures. Analysts ask a question in plain language and get an answer from company data, with the checks done for them.',
    results: [
      { value: '2 hours → 3 min', label: 'for a typical ad hoc analysis' },
      { value: '4–5 analysts', label: 'use it every day' },
      { value: '~600 duplicates', label: 'cleared, an estimated 50 hours of manual work' },
    ],
    flowStart: 'Question in plain language',
    steps: [
      { name: 'Semantic layer', detail: 'Turns everyday business language into the right technical terms.' },
      { name: 'Memory', detail: 'Recalls which paths worked before, and which failed.' },
      { name: 'Query engine', detail: 'Designs the query and runs it only when confidence is high.' },
      { name: 'Execution layer', detail: 'Reaches the data, within what each person is allowed to access.' },
    ],
    flowEnd: 'Checked answer',
    flowNote: '↻ Every result, good or bad, goes back into memory, so the next question starts smarter.',
    story: [
      {
        heading: 'Why I built it',
        text: 'I was the only data analyst in a fast-paced startup, also covering data engineering and product management, and requests kept outgrowing my time. I wanted to build with AI instead of just using it, and to change how analysts do their everyday work.',
      },
      {
        heading: 'The hardest part',
        text: 'Making it learn. Successful paths carry more weight, but saving every one would fill the memory with copies of the same answer. The tricky part was refining those paths so each good one is kept once.',
      },
    ],
    tags: ['Generative AI', 'MCP', 'Semantic Layer', 'SQL', 'Microsoft Fabric'],
  },
  {
    title: 'Exception Reporting',
    lead: 'A reporting process I developed end to end at Cardone Ventures, from deciding which data problems to listen for to the report that shows them being fixed.',
    results: [
      { value: '3,000+ → 4–5', label: 'exceptions at launch, then new ones a day within 6 months' },
      { value: 'Same day', label: 'resolution for most new exceptions' },
      { value: '1 fact table', label: 'holds the exceptions from every domain' },
    ],
    flowStart: 'Data moving between company systems',
    steps: [
      { name: 'Gather', detail: 'Agree with product managers on which exceptions to listen for.' },
      { name: 'Detect', detail: 'Turn each one into detection logic that runs every day.' },
      { name: 'Model', detail: 'Connect the domains in a snowflake schema.' },
      { name: 'Centralize', detail: 'Store every exception in a single warehouse fact table.' },
      { name: 'Monitor', detail: 'Show insights and progress in a Power BI report.' },
    ],
    flowEnd: 'Problems found and fixed',
    story: [
      {
        heading: 'Why one fact table',
        text: 'Each domain has its own kinds of problems. Recording them all in one place means they can be counted, compared and followed in the same way, whichever domain they came from.',
      },
      {
        heading: 'What people see',
        text: 'The people who own each domain get a daily alert with their exceptions. The Power BI report shows what was found, who resolved it and how.',
      },
    ],
    tags: ['Data Quality', 'Snowflake Schema', 'Data Warehouse', 'SQL', 'Power BI'],
  },
]
