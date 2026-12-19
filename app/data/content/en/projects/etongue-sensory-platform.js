export const etongueProject = {
  slug: 'etongue-sensory-platform',
  title: 'E-Tongue Sensory Decision Support Platform',
  description:
    'I worked on research and interface design for a team prototype comparing electronic tongue readings with human taste ratings. Three panelists tried our questionnaire and ran into inconsistent scales.',
  roles: [
    'UX Researcher + UI Designer',
    'Human Factor Product Design',
    'Decision-Support UX',
    'Prototyping',
    'Usability Testing',
  ],
  opening: {
    focus: { x: 0.66, y: 0.38 },
    context: 'Course project · Research prototype',
    section: 9,
    slide: 1,
    jump: 12,
    action: 'What the panelists tested',
    caption:
      'This is the food developer’s view. The score, recommendation and savings are examples. Our study covered the questionnaire only.',
  },
  summary: {
    title: 'E-Tongue Sensory Platform',
    description:
      'I helped design separate interfaces for tasting and analysis. A three-person questionnaire test exposed inconsistent scoring scales.',
    ctaLabel: 'Read the study',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: 'Two jobs behind the same score',
      body: [
        'A panelist needs to describe a taste consistently. A food developer needs to know where people and the instrument disagree. I helped the team split those tasks into separate views.',
      ],
    },
    {
      anchor: 7,
      type: 'video',
      loop: true,
      image: 'etongueEarlyPrototype',
      heading: 'Watch the early prototype',
      alt: 'Video walkthrough of the early E-Tongue sensory platform prototype',
      caption:
        'In 34 seconds, the silent walkthrough moves from role selection to samples, a tasting questionnaire and an example recommendation.',
    },
    {
      anchor: 12,
      type: 'metrics',
      heading: 'What three panelists actually tried',
      body: [
        'Our team observed panelists thinking aloud through three questionnaire tasks. The definitions helped with unfamiliar terms, but scales changed between questions and the emotion labels weren’t always clear.',
        'We prioritized consistent scales, clearer labels and visible progress. We didn’t measure the effect of those changes or validate the recommendations shown to food developers.',
      ],
      metrics: [
        {
          value: '3',
          label: 'Panelist participants tested',
        },
        {
          value: '19–60',
          label: 'Participant age range',
        },
        {
          value: '3',
          label: 'Core questionnaire tasks observed',
        },
      ],
      evidence: [
        {
          label: 'Terminology support',
          value:
            'Participants found in-flow definitions helpful, especially when sensory terms were unfamiliar or technically specific.',
        },
        {
          label: 'Scale clarity',
          value:
            'Inconsistent scoring formats and unclear emotional-response labels created confusion and became a priority for iteration.',
        },
        {
          label: 'Workflow expectation',
          value:
            'Testing showed where users expected clearer start states, stronger progress cues, and more consistent interaction patterns.',
        },
      ],
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'The course brief',
      body: [
        'Our Human Factor Product Design team explored how food developers compare samples using machine measurements and semi-trained panelists’ responses.',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'image-text',
      image: 'etongueDeviceContext',
      heading: 'What the instrument measures',
      alt: 'Commercial E-Tongue taste sensing instrument used as domain reference',
      body: [
        'An electronic tongue uses probes to measure a prepared sample. The prototype keeps test conditions with the readings so people can check whether a comparison makes sense.',
      ],
      detail: true,
    },
    {
      anchor: 6,
      type: 'timeline',
      heading: 'How we narrowed the scope',
      items: [
        {
          title: 'Map',
          description: 'Follow a sample from preparation to a product decision.',
        },
        {
          title: 'Compare',
          description: 'Consider a dashboard, a comparison tool and a recommendation workflow.',
        },
        {
          title: 'Separate',
          description: 'Give tasters and developers different starting points.',
        },
        {
          title: 'Test',
          description: 'Observe the questionnaire tasks and listen for confusion.',
        },
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'text',
      heading: 'When people and the instrument disagree',
      body: [
        'The developer view puts the two sources side by side. Before accepting a suggestion to change the product, a developer can inspect which attributes led to it.',
      ],
    },
    {
      anchor: 9,
      type: 'gallery',
      heading: 'From the taste profile to a proposed change',
      images: ['etongueTasteProfile', 'etongueIssfScore'],
      body: [
        'The first screen shows nine axes of instrument output with test conditions. The second proposes a change and lets a developer compare machine and panel profiles. Confidence, risk and savings are illustrative.',
      ],
      imageAlts: [
        'Nine-axis taste profile with instrument measurement conditions',
        'Illustrative Tweak recommendation with machine and panel profiles side by side',
      ],
    },
    {
      anchor: 8,
      type: 'text',
      heading: 'What goes into a rating',
      body: [
        'The tasting tasks include choosing attributes, rating intensity, reporting liking and describing emotion. The developer can compare those answers with machine readings for the same sample.',
      ],
      detail: true,
    },
    {
      anchor: 5,
      type: 'image',
      image: 'etongueIssfDashboard',
      heading: 'How to read the dashboard',
      alt: 'ISSF Dashboard concept showing mixed panel method with E-Tongue + semi-trained data and an illustrative confidence readout',
      body: [
        'Each sample starts with a liking score. The attribute checklist, intensity ratings and emotional responses sit behind it. Accuracy and correlation figures illustrate the layout and were never measured in our questionnaire study.',
      ],
      detail: true,
    },
    {
      anchor: 10,
      type: 'gallery',
      heading: 'Four views of the research prototype',
      images: [
        'etonguePrototypeMachineTesting',
        'etonguePrototypeAnalyzeResults',
        'etonguePrototypeFinalDecision',
        'etonguePrototypeConfigureProducts',
      ],
      body: [
        'Machine testing and analysis lead to a proposed decision. A separate configuration view organizes samples and panelists. The numbers are examples throughout.',
      ],
      imageAlts: [
        'Configuring machine measurements',
        'Comparing instrument and panel findings',
        'Conceptual decision and supporting evidence',
        'Setting up products and evaluation sessions',
      ],
    },
    {
      anchor: 11,
      type: 'image-text',
      image: 'etongueSensorCloseup',
      heading: 'Why the test conditions stay visible',
      alt: 'Close-up of E-Tongue sensor probes used as context for sensing workflow design',
      body: [
        'Preparation, calibration and repeated measurements all affect how a reading should be interpreted. The probes shown here were a reference for the design.',
      ],
      detail: true,
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'etongueSensorCloseup',
      heading: 'A limit on what I can conclude',
      body: [
        'The questionnaire test gave us a reason to change the rating scales. A separate study with food developers would be needed to learn whether the comparison view helps them make a decision.',
      ],
    },
  ],
};
