export const postureProject = {
  slug: 'posture-checker',
  title: 'Posture Checker',
  description:
    'I designed and built the mobile app for a Bluetooth posture sensor. It samples once a second. A brief lean doesn’t trigger a reminder, even if it shows up on screen.',
  roles: ['Product design', 'Mobile development'],
  caseFacts: [
    {
      label: 'Prototype',
      value: 'iOS and Android · React Native',
    },
    {
      label: 'My work',
      value: 'Bluetooth pairing, live feedback and reminders',
    },
  ],
  summary: {
    title: 'Posture Checker',
    description:
      'My app reads a Bluetooth posture sensor once a second. I let people choose how long to wait before the phone interrupts.',
    modelType: 'phone',
    modelAlt: 'Posture Checker app screens shown on phones',
  },
  sections: [
    {
      type: 'hero-image',
      image: 'postureApp',
      alt: 'Posture Checker dashboard with Bluetooth status and a live posture indicator',
      anchor: 1,
    },
    {
      type: 'text',
      heading: 'I wanted to leave my phone on the desk',
      body: [
        'I spend much of the day at a desk. To measure my posture with the phone’s own sensor, I’d have to make it move with my back. A camera would tie me to one spot. A small wearable lets me leave the phone where it is.',
      ],
      anchor: 2,
    },
    {
      type: 'text',
      heading: 'When is a lean worth an interruption?',
      body: [
        'Some apps I reviewed sent a prompt with every change. Others waited until the end of the day. I wanted a reading I could check anytime and a reminder only if I stayed hunched over.',
      ],
      anchor: 3,
    },
    {
      type: 'comparison-columns',
      image: 'postureFinalApp',
      light: true,
      heading: 'The chart updates every second. The reminder can wait.',
      alt: 'Six app screens showing pairing, a live reading, posture history and notification settings',
      body: [
        'If I lean forward to pick something up, the chart reflects it. If I sit back up before the delay runs out, I get no alert. I let people set that delay themselves.',
        'Follow the top row from the unpaired phone to the device picker and the first live reading. Below, the middle screen shows the alert after the delay expires. Settings are on the right.',
      ],
      anchor: 10,
    },
    {
      type: 'image-text',
      image: 'postureArchitecture',
      light: true,
      heading: 'Three paths for each reading',
      alt: 'Data Processing sends a Bluetooth reading to storage, visualization and notifications.',
      body: [
        'Follow the line from the Bluetooth module to Data Processing. From there the chart updates immediately, local storage keeps the history and the notification logic checks how long the posture has lasted.',
      ],
      anchor: 5,
    },
    {
      type: 'image-text',
      image: 'postureActivity',
      heading: 'Getting a reading again',
      alt: 'A failed Bluetooth search loops back to retry. A successful one starts monitoring.',
      body: [
        'At “Device Found?” the flow splits. If the phone can’t find the sensor, the app offers a retry or shows an error. I implemented pairing and reconnection so monitoring could resume after a dropped connection.',
      ],
      anchor: 6,
    },
    {
      type: 'text',
      heading: 'Why one sample a second?',
      body: [
        'I needed to know whether a posture lasted several seconds. Sampling faster would also pick up more of the small, brief movements. I chose one reading a second and used Bluetooth Low Energy to limit battery use.',
        'The app stores readings on the phone so I can check history offline. The prototype uses Firebase for sign-in and sync.',
      ],
      anchor: 7,
    },
    {
      type: 'image',
      image: 'postureWireframe',
      light: true,
      heading: 'The live reading comes first',
      alt: 'Wireframes for live posture, daily stats and settings',
      body: [
        'I gave the current reading the most space. Daily goals and trends have a separate screen. Device details and notifications live in settings.',
      ],
      anchor: 8,
    },
    {
      type: 'image',
      image: 'posturePrototype',
      dark: true,
      heading: 'Am I sitting still, or did the sensor disconnect?',
      alt: 'A live connection and a posture figure on the home screen, beside stats and settings',
      body: [
        'I put connection status above the figure so I can check whether the phone is still connected before I interpret the posture reading.',
      ],
      anchor: 9,
    },
    {
      type: 'timeline',
      heading: 'Connecting the sensor to the app',
      body: [
        'I connected a custom Arduino sensor to a React Native app. I had to handle a missing reading as well as a change in posture.',
      ],
      items: [
        {
          title: 'App review',
          description: 'Compared how other apps handled a brief change in posture.',
        },
        {
          title: 'Sensor',
          description: 'A wearable broadcasts readings over Bluetooth Low Energy.',
        },
        {
          title: 'Data flow',
          description: 'Mapped what to show immediately and what to save locally.',
        },
        {
          title: 'Interface',
          description:
            'Designed separate views for the live reading, trends and settings.',
        },
        {
          title: 'Connection',
          description: 'Implemented device selection, pairing and reconnection.',
        },
        {
          title: 'Reminder',
          description:
            'Added a delay people can adjust before the app sends a notification.',
        },
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'metrics',
      heading: 'What the prototype can demonstrate',
      body: [],
      metrics: [
        {
          value: '2',
          label: 'Prototype platforms (iOS and Android)',
        },
        {
          value: '1',
          label: 'Custom BLE-enabled posture sensor integrated',
        },
        {
          value: '5+',
          label: 'Core screens (status, goals, trends, history, settings)',
        },
        {
          value: '1 Hz',
          label: 'Live posture sampling cadence',
        },
      ],
      evidence: [
        {
          label: 'Bluetooth connection',
          value:
            'I built the pairing flow and handled interruptions to the live data stream.',
        },
        {
          label: 'Reminder timing',
          value:
            'The user sets how long a posture has to persist before the phone sends a reminder.',
        },
        {
          label: 'History',
          value:
            'The app charts time spent upright and slouching, alongside the daily goal.',
        },
      ],
      anchor: 11,
    },
    {
      type: 'outcome',
      image: 'postureTeam',
      heading: 'Would I leave the reminders on all day?',
      body: [
        'I can demonstrate why an alert fires or stays quiet. I haven’t tested which reminders people find useful over a full day, when they switch them off or whether they keep using the app.',
      ],
      anchor: 12,
    },
  ],
};
