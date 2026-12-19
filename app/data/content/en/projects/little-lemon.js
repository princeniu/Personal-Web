export const littleLemonProject = {
  slug: 'little-lemon',
  title: 'Little Lemon Restaurant',
  description:
    'For my Google UX Design Certificate capstone, I prototyped a restaurant booking flow. I put party size and date on the restaurant page so diners could check availability there.',
  roles: ['User Research', 'UX Design', 'Interface Design', 'Responsive Design'],
  summary: {
    title: 'Little Lemon',
    description:
      'A restaurant looks good. Can it seat four tonight? My course prototype lets diners adjust the party size and time on the restaurant page.',
    modelType: 'phone',
    modelAlt: 'Little Lemon restaurant app screens shown on phones',
    quickFacts: [
      {
        label: 'Role',
        value: 'UX Designer',
      },
      {
        label: 'Methods',
        value: 'User research, usability testing, responsive design',
      },
      {
        label: 'Tools',
        value: 'Figma',
      },
      {
        label: 'Outcome',
        value: 'Google UX Design Certificate capstone case study',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'littleLemonHero',
      alt: 'Little Lemon restaurant list with filters for party size, date, time and location',
      anchor: 1,
    },
    {
      type: 'gallery',
      heading: 'Do I have a table yet?',
      images: ['littleLemonHero', 'littleLemonDetails'],
      imageAlts: [
        'Restaurant list with date, time, location and party-size filters',
        'Restaurant details with a party-size selector and an availability button',
      ],
      body: [
        'On the first screen you can filter by party size, date, time and location. If a friend joins at the last minute, you can change the head count on the restaurant page in the second screen.',
        'After choosing a party size and time, you can tap “View Full Availability” to check for openings. The restaurant hasn’t held a table for you yet.',
      ],
      anchor: 6,
    },
    {
      type: 'text',
      heading: 'What belongs above the photos?',
      body: [
        'In interviews and a review of booking tools I looked at what diners needed to know before choosing a place. Could they scan the menu on a phone? Would the restaurant fit their party and plans? I put filters above the photos and kept size, date and time within reach on the detail page.',
      ],
      anchor: 5,
    },
    {
      type: 'text',
      heading: 'Watching for a pause or a step back',
      body: [
        'I asked participants to find a dish, reserve a table and review an order. I watched for pauses and unexpected trips back to the previous screen. Afterwards I revised the progress cues during booking and made the menu categories easier to spot on a phone.',
      ],
      anchor: 7,
    },
    {
      type: 'text',
      heading: 'Why the screen says American Prime',
      body: [
        'Little Lemon is the name of the course project. The brief called for a neighborhood Mediterranean restaurant. American Prime is the example listing in the mobile prototype.',
      ],
      anchor: 2,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Making room for the food',
      body: [
        'Food and interior photos still matter when choosing a place. I had to make room for both while keeping the menu, reservations and ordering within reach.',
      ],
      anchor: 3,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Moving to a larger screen',
      body: [
        'I used the extra desktop space for imagery and kept the main actions in the same order. I specified type sizes, contrast, keyboard focus and tap targets alongside the color palette.',
      ],
      anchor: 8,
      detail: true,
    },
    {
      type: 'timeline',
      heading: 'From interviews to a Figma prototype',
      body: [],
      items: [
        {
          title: 'Interviews',
          description: 'Asked what diners needed before, during and after a reservation.',
        },
        {
          title: 'Journeys',
          description: 'Mapped the steps for a first visit and a return visit.',
        },
        {
          title: 'Sketches',
          description: 'Compared ways to reach the menu, reservations and ordering.',
        },
        {
          title: 'Prototype',
          description: 'Built the booking and confirmation flows in Figma.',
        },
        {
          title: 'Testing',
          description:
            'Revisited the menu and booking steps after watching people use them.',
        },
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: 'When would you tell a friend the table is booked?',
      body: [
        'I’d pause after someone chooses a time and ask what they’d tell a friend about the reservation. These two screens stop at checking availability. I still need to test when diners think the restaurant has confirmed a table.',
      ],
      anchor: 9,
    },
  ],
};
