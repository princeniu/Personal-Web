export const trekassistProject = {
  slug: 'trekassist',
  title: 'TrekAssist',
  description:
    'I recorded task times and errors as nine people tried our team’s e-ink guide to Yellowstone. Checking a weather alert went smoothly for most. Seven of the nine made at least one mistake trying to turn on Low Power Mode.',
  roles: [
    'Human Factors',
    'Safety-Critical UX',
    'Usability Testing',
    'E-Ink Interface',
    'Outdoor Navigation',
  ],
  opening: {
    focus: {
      x: 0.76,
      y: 0.58,
    },
    context: 'Team prototype · Human factors research, 2025',
    section: 11,
    jump: 9,
    action: 'What happened in the test',
    caption:
      'Revised prototype. “Low Power” on the left points to the setting. The switch at the bottom right shows its state. We haven’t retested this layout.',
  },
  summary: {
    title: 'TrekAssist',
    description:
      'Seven of nine people made mistakes turning on Low Power Mode in our e-ink park guide. I helped test the prototype and redesign the path to the switch.',
    ctaLabel: 'See the test findings',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 9,
      type: 'metrics',
      heading: 'Where would you tap to save power?',
      body: [
        'The battery icon at the top right shows how much charge is left. To save power, a hiker has to find a switch in Settings. Here’s how that task went on the original prototype.',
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
          label: 'Counting errors',
          value:
            'I counted each person once, even after several mistakes. These data don’t tell us how many eventually finished.',
        },
        {
          label: 'My notes',
          value:
            'Across six tasks I recorded completion, attempts, time, errors and ease ratings, along with participants’ comments.',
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
      focus: {
        x: 0.91,
        y: 0.12,
      },
      type: 'image',
      image: 'trekassistPostTestConcept',
      light: true,
      heading: 'Naming the setting in the list',
      alt: 'Revised screens with the power setting at top right and red weather and emergency controls across the park guide',
      body: [
        'In the upper-right screen, we added “Low Power” under “Battery and Device Care.” A hiker scanning the list can see which group contains the switch.',
        'Participants also had trouble distinguishing some items in grayscale. We reserved color for alerts, the active switch and the map marker. A low-battery prompt remained an idea to test.',
      ],
    },
    {
      anchor: 11,
      type: 'image',
      image: 'trekassistSettings',
      light: true,
      heading: 'The switch at the bottom right',
      alt: 'TrekAssist settings screen with battery and low power options',
      body: [
        'The left column tells you where to look. The green switch on the right shows that Low Power Mode is on. This view only tells us what happens once you reach Settings.',
      ],
      detail: true,
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'Designing for one refresh per second',
      body: [
        'We prototyped a solar-powered guide in Figma for an 800 × 600 display with limited color and a maximum refresh rate of 1 Hz. A transition could lose most of its frames. The destination, warnings and next action had to be clear in a still image.',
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
      heading: 'Dismissing an alert and calling a ranger',
      images: [
        'trekassistAlertModal',
        'trekassistEmergencyConfirmation',
        'trekassistMapMammoth',
      ],
      body: [
        'I worked on weather alerts and emergency calls. A visitor can close the pop-up and still read the warning on the map. A call would reach a ranger, so the prototype asks for confirmation first.',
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
          description:
            'Compare starting from a destination with starting from a safety need.',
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
          description:
            'Revisit power controls, alerts, map markers and emergency access.',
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
      images: [
        'trekassistGuidedTours',
        'trekassistGuidedTourMammoth',
        'trekassistSafetyScreen',
      ],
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
      heading: 'Where did the first tap land?',
      body: [
        'The task took 22.8 seconds on average. That still leaves me wondering how many people tried the battery icon first.',
        'I’d start people outside Settings, give one group the original layout and the other the revision, and record each first tap alongside task time and the number of people who made an error.',
      ],
    },
  ],
};
