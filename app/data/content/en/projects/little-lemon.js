export const littleLemonProject = {
  slug: 'little-lemon',
  title: 'Little Lemon Restaurant',
  description:
    'For my Google UX Design Certificate capstone, I prototyped a restaurant booking flow. I put party size and date on the restaurant page so diners could check availability there.',
  roles: ['User Research', 'UX Design', 'Interface Design', 'Responsive Design'],
  summary: {
    title: 'Little Lemon',
    description:
      'A restaurant booking prototype for my Google UX Design Certificate capstone. I tested how people found a dish, reserved a table and checked their order.',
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
    },
    {
      type: 'text',
      heading: 'A neighborhood restaurant brief',
      body: [
        'The course brief was for a neighborhood Mediterranean restaurant. I explored how diners might compare places, choose one and reserve a table. The two screens here are from the mobile prototype.',
      ],
    },
    {
      type: 'text',
      heading: 'What needs to fit on a phone?',
      body: [
        'I had to leave room for the food and the space itself while keeping the menu, reservations and ordering within reach. The smallest screen forced a choice about what should come before the photos.',
      ],
    },
    {
      type: 'timeline',
      heading: 'How I approached the brief',
      body: [
        'I moved from interviews to sketches and a Figma prototype. Tasks that caused hesitation went back into the next round of design.',
      ],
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
    },
    {
      type: 'text',
      heading: 'What diners needed first',
      body: [
        'In early interviews and a review of other booking experiences, I looked for the information people needed before committing. Could they scan the menu without scrolling sideways? Could they see whether a restaurant fit their party and plans?',
        'I put the filters above the restaurant photos and kept party size, date and time on the detail screen.',
      ],
    },
    {
      type: 'gallery',
      heading: 'From choosing a restaurant to checking for a table',
      images: ['littleLemonHero', 'littleLemonDetails'],
      imageAlts: [
        'Restaurant list with date, time, location and party-size filters',
        'Restaurant details with a party-size selector and an availability button',
      ],
      body: [
        'On the first screen, diners can narrow the list by size, date, time or location. On the second, they can adjust their plans before checking availability. The pictures stop before confirmation.',
      ],
    },
    {
      type: 'text',
      heading: 'When does the booking feel finished?',
      body: [
        'I asked participants to find a dish, make a reservation and review an order. I watched for pauses and unexpected trips back to the previous screen.',
        'I revised the progress cues during booking and made the menu categories easier to spot on a phone. The confirmation also needed a clearer ending so diners could tell when they were done.',
      ],
    },
    {
      type: 'text',
      heading: 'Designing for different screens',
      body: [
        'I specified type sizes, contrast, keyboard focus and tap targets alongside the color palette. I kept the main actions in the same order across layouts. The desktop version had more room for imagery.',
      ],
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: 'What I’d check next',
      body: [
        '“View Full Availability” only promises to show times. I’d want to check whether diners can tell the difference between choosing a time and having a confirmed table. The screens here only show the first part of that journey.',
      ],
    },
  ],
};
