export const knowledgeosProject = {
  slug: 'knowledgeos',
  title: 'KnowledgeOS',
  description:
    'When I change my mind about a project, both decisions are still in the chat. Which one should an AI agent follow? I built KnowledgeOS so the agent can update a single Markdown page with the latest decision and its sources.',
  url: 'https://github.com/princeniu/KnowledgeOS',
  linkLabel: 'View the Starter Vault',
  caseFacts: [
    {
      label: 'Period',
      value: 'May 2026–present',
    },
    {
      label: 'Status',
      value: 'Personal system · Public Starter Vault template',
    },
  ],
  caseBrief: {
    label: 'Who updates the record?',
    items: [
      {
        label: 'I decide',
        value: 'I make the product decisions and set the rules for what to keep.',
      },
      {
        label: 'AI agents',
        value: 'Agents find the relevant page, update it and link to the evidence.',
      },
      {
        label: 'What I shared',
        value:
          'The Starter Vault contains templates and checks. My own notes stay local.',
      },
    ],
  },
  roles: ['Information architecture', 'AI workflow design', 'Automation'],
  summary: {
    title: 'KnowledgeOS',
    description:
      'I built a local Markdown system where AI agents update project decisions and keep the evidence behind each change.',
    modelType: 'knowledgeSystem',
    modelAlt: 'KnowledgeOS system architecture and Markdown knowledge vault preview',
    preview: {
      eyebrow: 'Local project notes',
      status: 'Live system',
      subtitle: 'AI agents keep project decisions connected to their sources.',
      flowItems: [
        {
          title: 'Capture',
          detail: 'conversations · work logs',
        },
        {
          title: 'Synthesize',
          detail: 'current judgment · links',
        },
        {
          title: 'Audit',
          detail: 'structure · backups',
        },
      ],
      footerItems: ['Markdown vault', 'Codex + Hermes', 'Git-backed', 'Weekly review'],
    },
    quickFacts: [
      {
        label: 'Role',
        value: 'Independent design and development',
      },
      {
        label: 'Methods',
        value: 'Information architecture, workflow design, recurring reviews',
      },
      {
        label: 'Tools',
        value: 'Markdown, Obsidian, Codex, Hermes Agent, Python, Git',
      },
      {
        label: 'Outcome',
        value: 'A working personal system and a public template',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'knowledgeosHeroBannerEn',
      alt: 'KnowledgeOS concept showing fragmented sources becoming structured knowledge outputs',
      anchor: 1,
    },
    {
      type: 'image',
      image: 'knowledgeosCompiledTruth',
      heading: 'Which decision still stands?',
      alt: 'A sanitized KnowledgeOS project memory page showing current judgment, evidence timeline, and relations',
      body: [
        'This is a project page with private details removed. The current decision sits at the top left. If it differs from what I remember, I can follow the timeline below to check the original record.',
      ],
      anchor: 9,
    },
    {
      type: 'text',
      heading: 'Where does the next update belong?',
      body: [
        'If three conversations about one decision turn into three notes, I still have to read all three next time. I set a rule for the agent to look for an existing project page first.',
        'A change of plan belongs on that page, along with the reason for the change. A separate topic may deserve a page of its own.',
      ],
      anchor: 2,
    },
    {
      type: 'text',
      heading: 'What I leave out',
      body: [
        'A long conversation might end with a single decision that changes the project. Saving every suggestion as a conclusion would make it hard to tell which ones still apply.',
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'image',
      image: 'knowledgeosVaultStructure',
      heading: 'Checking for an existing note',
      alt: 'KnowledgeOS vault structure and agent workflow for evaluating, classifying, updating, and reviewing knowledge',
      body: [
        'I organized files around projects, research topics and workflows. The agent filters out private or short-lived material and searches related pages. If the information is already there, it can skip the update.',
      ],
      anchor: 8,
    },
    {
      type: 'text',
      heading: 'What earns a place in the vault',
      body: [
        'Would this save me an explanation the next time I open the project? Would it change a decision? I put those questions into the rules for saving a note.',
        'Stable preferences can stay in an agent’s memory. Decisions, research sources and procedures I expect to use again belong in the vault.',
      ],
      anchor: 5,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Why I chose Markdown',
      body: [
        'I wanted to see exactly what an agent had changed. With plain text, I can read the file, compare two revisions in Git and keep my notes if I switch editors.',
        'I borrowed the practice of keeping sources on the page from LLM Wiki. GBrain informed how I linked people, projects and concepts.',
      ],
      anchor: 12,
      detail: true,
    },
    {
      type: 'image',
      image: 'knowledgeosArchitecture',
      heading: 'Several views of the same files',
      alt: 'Early KnowledgeOS architecture showing inputs, the original agent maintenance layer, Markdown vault, and derived outputs',
      body: [
        'This diagram shows the original design. I can open the local Markdown files in Obsidian or edit them directly. The weekly HTML report reads from those same files, and Git keeps their history.',
      ],
      anchor: 7,
    },
    {
      type: 'text',
      heading: 'Who can edit a project page',
      body: [
        'In the early design above, Hermes Agent collected material and maintained the pages. On September 30, 2026, I moved responsibility for editing the pages to Codex. Hermes can still suggest updates, support backups and generate views.',
        'Edits go through a single queue so only one update is written at a time.',
      ],
      anchor: 3,
    },
    {
      type: 'image',
      image: 'knowledgeosWeeklyReview',
      heading: 'Reviewing a week of changes',
      alt: 'KnowledgeOS weekly review or maintenance audit artifact showing automated synthesis and structure checks',
      body: [
        'The weekly review brings recent activity back to the project page. Does the decision still hold? A separate audit looks for broken links, missing sources and unfinished placeholders.',
      ],
      anchor: 10,
    },
    {
      type: 'metrics',
      heading: 'A snapshot from May 2026',
      body: [
        'The vault held over 100 Markdown files and more than 450 internal links. The check found no broken links at the time.',
      ],
      metrics: [
        {
          value: '100+',
          label: 'Markdown files',
        },
        {
          value: '450+',
          label: 'Internal links',
        },
        {
          value: '0',
          label: 'Broken links found',
        },
        {
          value: '4',
          label: 'Scheduled jobs including backup',
        },
        {
          value: 'Git-backed',
          label: 'File history',
        },
      ],
      evidence: [
        {
          label: 'Counting the four jobs',
          value:
            'Daily capture, weekly review and maintenance checks account for three jobs. A separate Git backup makes four.',
        },
        {
          label: 'What the check covered',
          value:
            'A working link tells me the destination exists. I still need the source to judge whether a decision is out of date.',
        },
        {
          label: 'Timing',
          value:
            'This snapshot predates the September handover. I didn’t measure time saved.',
        },
      ],
      anchor: 11,
    },
    {
      type: 'timeline',
      heading: 'How I added maintenance to the vault',
      body: [],
      items: [
        {
          title: 'Review',
          description:
            'Find decisions that were difficult to trace across conversations.',
        },
        {
          title: 'Organize',
          description: 'Give projects, research and reviews a place to live.',
        },
        {
          title: 'Filter',
          description: 'Decide when to skip, merge or create a note.',
        },
        {
          title: 'Automate',
          description: 'Have the agent apply the rules to incoming material.',
        },
        {
          title: 'Link',
          description: 'Connect each decision to its sources.',
        },
        {
          title: 'Maintain',
          description: 'Schedule link checks, reports and backups.',
        },
      ],
      anchor: 6,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Sharing the setup without my notes',
      body: [
        'I extracted the reusable parts into a Starter Vault. You can choose your own categories, record a decision with its sources and revisit it in the weekly review.',
        'The template includes a privacy scan and a checker for internal links. The files are available at https://github.com/princeniu/KnowledgeOS',
      ],
      anchor: 13,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: 'Coming back to a project',
      body: [
        'When I return to a project, I want the last decision in front of me. I can follow the source back and see whether the situation changed or I just remembered it differently.',
      ],
      anchor: 14,
    },
  ],
};
