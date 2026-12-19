export const etongueProject = {
  slug: 'etongue-sensory-platform',
  title: 'E-Tongue Sensory Decision Support Platform',
  description:
    'I helped design a tasting questionnaire and a dashboard that brings together electronic tongue readings and human ratings. When three panelists tried the questionnaire, we found that the rating scale changed between questions.',
  roles: [
    'UX Researcher + UI Designer',
    'Human Factor Product Design',
    'Decision-Support UX',
    'Prototyping',
    'Usability Testing',
  ],
  opening: {
    focus: {
      x: 0.66,
      y: 0.38,
    },
    context: 'Course project · Research prototype',
    section: 9,
    slide: 1,
    jump: 12,
    action: 'What the panelists tested',
    caption:
      'This is the developer dashboard. The score of 60, recipe advice and savings are examples. Our study covered the tasting questionnaire.',
  },
  summary: {
    title: 'E-Tongue Sensory Platform',
    description:
      'I helped design a tasting questionnaire and an analysis dashboard. A test with three panelists revealed that the rating scales varied between questions.',
    ctaLabel: 'Read the study',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: 'What goes on the tasting form?',
      body: [
        'How sweet is the sample? How much do you like it? Those are separate judgments. Panelists need to record both. Food developers need to see the responses alongside readings from the same sample. Our team designed a separate view for each task.',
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
      heading: 'When the rating scale changes',
      body: [
        'We asked panelists to think aloud through three tasks. Definitions helped them interpret unfamiliar sensory terms. Moving between questions was harder because the scoring format could change.',
      ],
      metrics: [
        {
          value: '3',
          label: 'Panelists',
        },
        {
          value: '19–60',
          label: 'Age range',
        },
        {
          value: '3',
          label: 'Questionnaire tasks',
        },
      ],
      evidence: [
        {
          label: 'Scales',
          value:
            'Inconsistent scales forced panelists to work out how to score each item.',
        },
        {
          label: 'Labels',
          value: 'Panelists had trouble distinguishing some of the emotion labels.',
        },
        {
          label: 'Progress',
          value:
            'Panelists wanted a clearer starting point and a better sense of progress.',
        },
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
      anchor: 2,
      type: 'text',
      heading: 'The course brief',
      body: [
        'Our Human Factor Product Design team explored how food developers compare samples using machine measurements and semi-trained panelists’ responses.',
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
          description:
            'Consider a dashboard, a comparison tool and a recommendation workflow.',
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
      heading: 'What prompted a recipe suggestion?',
      body: [
        'We put the recommendation on the same screen as the sample and its measurements. A food developer can read the proposed change, then inspect the underlying profile.',
      ],
    },
    {
      anchor: 9,
      type: 'gallery',
      heading: 'Two columns, two different measurements',
      images: ['etongueTasteProfile', 'etongueIssfScore'],
      body: [
        'The first screen shows nine instrument readings and the test conditions. On the second, purple bars show tastes such as sourness and bitterness measured by the electronic tongue. Blue bars show how panelists rated textures such as smoothness. The rows don’t match one to one.',
        'The score of 60, suggested change, confidence, risk and savings are all illustrative.',
      ],
      imageAlts: [
        'Nine-axis taste profile and instrument test conditions',
        'Example food development dashboard showing instrument taste readings in purple and panel texture ratings in blue',
      ],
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
      anchor: 13,
      type: 'outcome',
      image: 'etongueSensorCloseup',
      heading: 'The dashboard still needs its own study',
      body: [
        'After the three sessions, we prioritized consistent scales, clearer labels and a visible progress indicator. We don’t have a second round of results.',
        'To learn whether the dashboard helps someone decide to change a recipe, I’d have food developers try it with samples and data.',
      ],
    },
  ],
};
