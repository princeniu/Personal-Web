export const trekassistProject = {
  slug: 'trekassist',
  title: 'TrekAssist',
  description:
    'I helped design and test an e-ink guide for Yellowstone. Seven of nine participants made errors trying to turn on Low Power Mode. I worked with the team to connect the battery indicator more clearly to the setting.',
  roles: [
    'Human Factors',
    'Safety-Critical UX',
    'Usability Testing',
    'E-Ink Interface',
    'Outdoor Navigation',
  ],
  opening: {
    focus: { x: 0.76, y: 0.58 },
    context: 'Team prototype · Human factors research, 2025',
    section: 11,
    jump: 9,
    action: 'What happened in the test',
    caption:
      'The icon shows charge. The switch sits under Battery and Device Care. We have no retest data for this layout.',
  },
  summary: {
    title: 'TrekAssist',
    description:
      'I tested our e-ink park guide with nine people. Seven made errors turning on Low Power Mode, so I helped redesign how hikers find that switch.',
    ctaLabel: 'See the test findings',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 9,
      type: 'metrics',
      heading: 'Where would you look for Low Power Mode?',
      body: [
        'I tested the prototype with nine participants across six tasks. Checking a weather alert or finding a destination generally went well. The battery task was different. Seeing the charge level didn’t tell people where to change the power setting.',
      ],
      sample: {
        count: 7,
        total: 9,
        label: 'Participants who made at least one error',
      },
      metrics: [
        {
          value: '22.8 s',
          label: 'Mean time on the power task',
        },
        {
          value: '5.3/7',
          label: 'Ease rating for that task',
        },
      ],
      evidence: [
        {
          label: 'How to read 7/9',
          value:
            'Each person counts once, even if they made several errors. This figure doesn’t tell us how many eventually finished.',
        },
        {
          label: 'What we measured',
          value:
            'I tracked completion, time, errors, attempts and ease ratings alongside participant comments. These numbers describe the tested prototype.',
        },
      ],
    },
    {
      anchor: 8,
      type: 'text',
      heading: 'What participants were asked to do',
      body: [
        'Check a weather warning, contact a ranger through Emergency, start a guided tour of Mammoth Hot Springs, find Yellowstone Lake information, look up safety tips for a long hike and turn on Low Power Mode.',
      ],
      detail: true,
    },
    {
      anchor: 10,
      focus: { x: 0.91, y: 0.12 },
      type: 'image',
      image: 'trekassistPostTestConcept',
      light: true,
      heading: 'Making the setting easier to spot',
      alt: 'Revised screens with the power setting at top right and red weather and emergency controls across the park guide',
      body: [
        'I used those findings to revise battery access with the team. In the upper-right screen of this board, the settings list names Low Power under Battery and Device Care. The switch is visible alongside that list.',
        'Participants also found some information hard to distinguish in grayscale. We used color sparingly on alerts, the active switch and the map marker. A prompt at low charge remained an idea to test. We have no second round of task times or error counts.',
      ],
    },
    {
      anchor: 11,
      type: 'image',
      image: 'trekassistSettings',
      light: true,
      heading: 'A closer look at the battery setting',
      alt: 'TrekAssist settings screen with battery and low power options',
      body: [
        'The left column tells a hiker which group contains the setting. The switch at the bottom of the right column shows the state directly. A useful follow-up test would start outside Settings and record the first place a hiker taps.',
      ],
      detail: true,
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'An e-ink guide that refreshes once a second',
      body: [
        'We designed a Figma prototype for a solar-powered park guide. The target screen was 800 × 600 with limited color and a maximum refresh rate of 1 Hz. An animated transition could lose most of its frames, so the destination, warnings and available actions had to make sense in a still image.',
      ],
    },
    {
      anchor: 1,
      type: 'image',
      image: 'trekassistHomeAlert',
      reveal: true,
      alt: 'TrekAssist home screen with weather alert and navigation options',
      heading: 'Where the warning stays visible',
      body: [
        'On the home screen, the thunderstorm warning stays above the four main choices after the alert is dismissed. The battery and Settings icons share the top right.',
      ],
      light: true,
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: 'The difference between an alert and a call',
      images: ['trekassistAlertModal', 'trekassistEmergencyConfirmation', 'trekassistMapMammoth'],
      body: [
        'I worked on the weather and emergency flows. A visitor can dismiss the warning and still read it on the map. Calling a ranger changes what happens outside the screen, so the prototype asks for confirmation before the call.',
      ],
      imageAlts: [
        'Thunderstorm warning with an Okay button',
        'Emergency dialog asking whether to call the park ranger',
        'Map with a weather ribbon at the top and an Emergency button at lower left',
      ],
    },
    {
      anchor: 3,
      type: 'text',
      heading: 'What belongs on every screen?',
      body: [
        'A visitor planning a trip has time to browse destinations. When the weather changes, the same person needs to notice a warning without leaving the map. We separated the actions that can wait from the information that needs to stay visible.',
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: 'How we got to the prototype',
      items: [
        {
          title: 'Map two routes',
          description: 'Compare starting from a destination with starting from a safety need.',
        },
        {
          title: 'Prototype',
          description: 'Design large, static controls for the e-ink screen.',
        },
        {
          title: 'Test',
          description: 'Observe nine people completing six tasks.',
        },
        {
          title: 'Revise',
          description: 'Revisit power controls, alerts, map markers and emergency access.',
        },
      ],
      detail: true,
    },
    {
      anchor: 5,
      type: 'image',
      image: 'trekassistDiscoveryFlow',
      light: true,
      heading: 'Route planning and discovery',
      alt: 'TrekAssist discovery user interface flow diagram',
      body: [
        'We mapped how to reach a place or a guided tour, then checked where a visitor might need to switch from browsing to getting help.',
      ],
      detail: true,
    },
    {
      anchor: 6,
      type: 'image',
      image: 'trekassistSafetyFlow',
      light: true,
      heading: 'Emergency paths on the map',
      alt: 'TrekAssist safety user interface flow diagram',
      body: [
        'The map keeps weather at the top and Emergency at the lower left. This diagram traces the safety actions available alongside navigation.',
      ],
      detail: true,
    },
    {
      anchor: 12,
      type: 'gallery',
      heading: 'A guided tour and hiking advice',
      images: ['trekassistGuidedTours', 'trekassistGuidedTourMammoth', 'trekassistSafetyScreen'],
      body: [
        'The tour list leads to the Mammoth Hot Springs detail page. Safety tips are also available before a visitor picks a route.',
      ],
      detail: true,
      imageAlts: [
        'List of guided tours in Yellowstone',
        'Mammoth Hot Springs tour details',
        'Safety guidance for visitors planning a hike',
      ],
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'trekassistGrandPrismaticBg',
      backgroundOverlayOpacity: 0.68,
      heading: 'What I’d measure next',
      body: [
        'The average time tells me how long the task took. It doesn’t tell me whether someone tried the battery icon first. I’d compare the original and revised paths using first taps, errors and completion time.',
      ],
    },
  ],
};
