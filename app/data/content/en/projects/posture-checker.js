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
      'I connected a Bluetooth posture sensor to a mobile app and separated the live reading from the decision to send a reminder.',
    modelType: 'phone',
    modelAlt: 'Posture Checker app screens shown on phones',
  },
  sections: [
    {
      type: 'hero-image',
      image: 'postureApp',
      alt: 'Posture Checker dashboard with Bluetooth status and a live posture indicator',
    },
    {
      type: 'text',
      heading: 'Keeping the phone on the desk',
      body: [
        'I spend most of my day at a desk. A phone sensor only works for this task if the phone moves with my back. A camera would tie me to a particular seat. A small wearable could take the readings while my phone stayed on the desk.',
      ],
    },
    {
      type: 'text',
      heading: 'When would I want an interruption?',
      body: [
        'Leaning forward to pick something up and staying hunched over can look the same in a single reading. In the apps I reviewed, I found two extremes. Some sent a prompt for each change. Others waited until the end of the day. I wanted to see my current posture at a glance and get a prompt only if I stayed in that position.',
      ],
    },
    {
      type: 'timeline',
      heading: 'From the sensor to the screen',
      body: [
        'The prototype paired a custom Arduino sensor with a React Native app. I had to account for a missing reading as well as a change in posture.',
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
    },
    {
      type: 'image-text',
      image: 'postureArchitecture',
      light: true,
      heading: 'Three uses for one reading',
      alt: 'Data Processing sends a Bluetooth reading to storage, visualization and notifications.',
      body: [
        'Follow the line from the Bluetooth module to Data Processing. I split the output three ways. The chart can update right away, local storage keeps a history and the notification logic decides whether enough time has passed to interrupt.',
      ],
    },
    {
      type: 'image-text',
      image: 'postureActivity',
      heading: 'What happens if the phone can’t find the sensor?',
      alt: 'A failed Bluetooth search loops back to retry. A successful one starts monitoring.',
      body: [
        'At “Device Found?” the flow branches. If discovery fails, the app offers a retry or shows an error. I implemented pairing and reconnection so monitoring could resume after a dropped connection.',
      ],
    },
    {
      type: 'text',
      heading: 'Why one reading a second?',
      body: [
        'I used Bluetooth Low Energy to keep the sensor untethered and limit battery use. I needed to know whether a posture lasted several seconds. Sampling faster would also capture small, brief movements.',
        'The app stores readings on the phone so the history remains available offline. The prototype also used Firebase for sign-in and sync.',
      ],
    },
    {
      type: 'image',
      image: 'postureWireframe',
      light: true,
      heading: 'What belongs on the first screen?',
      alt: 'Wireframes for live posture, daily stats and settings',
      body: [
        'I gave the current reading the most space. Daily goals and trends live on a separate screen, and the settings view holds device information and notifications.',
      ],
    },
    {
      type: 'image',
      image: 'posturePrototype',
      dark: true,
      heading: 'Reading the dashboard',
      alt: 'A live connection and a posture figure on the home screen, beside stats and settings',
      body: [
        'I put connection status above the posture figure. The connection tells me whether to expect a live reading. The figure tells me what the sensor is reporting.',
      ],
    },
    {
      type: 'comparison-columns',
      image: 'postureFinalApp',
      light: true,
      heading: 'A reading can change without a notification',
      alt: 'Six app screens showing pairing, a live reading, posture history and notification settings',
      body: [
        'Across the top row you can see the app before pairing, the device picker and the first live reading. The screen updates every second.',
        'I made the delay adjustable. If I lean forward and sit back up before that time runs out, the app stays quiet. If I hold that posture past the limit, it sends a reminder.',
      ],
    },
    {
      type: 'metrics',
      heading: 'What I built',
      body: ['These figures describe the working prototype.'],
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
    },
    {
      type: 'outcome',
      image: 'postureTeam',
      heading: 'What I’d test over a full day',
      body: [
        'The prototype shows that the app can wait before sending a reminder. I’d still want to find out when people find those reminders useful, when they turn them off and whether they keep using the app.',
      ],
    },
  ],
};
