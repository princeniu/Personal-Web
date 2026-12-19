export const porscheProject = {
  slug: 'porsche-digital-interface',
  title: 'Porsche Digital Interface',
  description:
    'After a voice request, is the car waiting for confirmation or already giving directions? I mapped those states in the navigation flow and specified what the interface should do when a command fails.',
  roles: ['UX Research', 'UX Design', 'UI Design', 'Product Design', 'Prototyping'],
  opening: {
    focus: {
      x: 0.58,
      y: 0.2,
    },
    context: 'UX/UI internship · Porsche Asia Pacific, 2024',
    section: 8,
    slide: 1,
    jump: 3,
    action: 'Compare the two prompts',
    caption: 'The car is waiting for the driver to confirm the destination.',
  },
  summary: {
    title: 'Porsche Digital Interface',
    description:
      'Should the car start giving directions or wait for a reply? I mapped both states and specified how a driver could retry a voice command.',
    ctaLabel: 'Explore the cockpit design',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 3,
      type: 'comparison',
      heading: '“Navigating” and “Confirm navigation”',
      body: [
        '“Navigating” means the driver can wait for directions. “Confirm navigation” means the car is waiting for the driver. I placed the confirmation button just below the destination and kept the map in view.',
        'The wireframe and the map prototype show different moments in the flow.',
      ],
      images: ['porscheWireframeNavigation', 'porschePrototype'],
      imageAlts: [
        'Navigation wireframe reporting that guidance has started',
        'Navigation prototype asking for confirmation over the map',
      ],
      views: [
        {
          crop: {
            x: 360,
            y: 0,
            width: 700,
            height: 280,
          },
          caption:
            '“Navigating to [destination].” The wireframe reports that guidance has started.',
        },
        {
          crop: {
            x: 310,
            y: 12,
            width: 600,
            height: 240,
          },
          caption:
            '“Confirm navigation to [destination].” The prototype still needs an answer.',
        },
      ],
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'My part in the cockpit team',
      body: [
        'At Porsche Asia Pacific I worked with designers and engineers on Porsche Communication Management for a Taycan-class cockpit. I built the Figma prototypes, wrote component specifications and walked the team through navigation by voice and touch.',
      ],
    },
    {
      anchor: 5,
      focus: {
        x: 0.744,
        y: 0.389,
      },
      type: 'image',
      image: 'porscheFlowchart',
      light: true,
      heading: 'When the car mishears a destination',
      alt: 'Voice interaction map with navigation commands, system feedback and recovery on the red branch at upper right',
      body: [
        'The red branch at the upper right leads to a retry. For the engineering handoff I connected what a driver might say to the car’s reply and the next available action. An engineer could follow the branch even when the car missed the request.',
      ],
    },
    {
      anchor: 6,
      type: 'text',
      heading: 'Switching from voice to touch',
      body: [
        'A driver can dismiss a suggestion or tap to confirm a destination. For each prompt I specified which parts of the voice feedback should stay visible when the driver switches to touch.',
      ],
    },
    {
      anchor: 8,
      type: 'gallery',
      heading: 'The shortcut rail stays put',
      images: ['porscheHome', 'porschePrototype'],
      body: [
        'Compare the left edge of the two prototypes. The grid gives way to the map but the shortcuts stay in place. The confirmation prompt sits over the map so the surrounding roads remain visible.',
      ],
      imageAlts: [
        'In-car app grid with shortcuts along the left edge',
        'Map showing the Chinese prompt to confirm the destination and a Confirm button',
      ],
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: 'Making room for frequent actions',
      images: ['porscheWireframeMain', 'porscheWireframeNavigation'],
      body: [
        'I tried a grid with persistent shortcuts and a map with controls along its edges. Keeping common actions a tap away left less room for secondary ones.',
      ],
      detail: true,
      imageAlts: [
        'App grid with a shortcut rail and voice command bar',
        'Map wireframe with the guidance status above the map',
      ],
    },
    {
      anchor: 1,
      type: 'image',
      image: 'porscheHome',
      reveal: true,
      alt: 'Porsche Digital Interface home screen',
      heading: 'The full home screen',
      body: [
        'The grid starts a new task. Frequently used controls have their own rail on the left.',
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: 'How I documented the four flows',
      items: [
        {
          title: 'Review',
          description:
            'I reviewed existing flows, other in-car systems and driver-distraction guidance.',
        },
        {
          title: 'Map',
          description:
            'I diagrammed navigation, cruise, lane keeping and parking assistance, including retry states.',
        },
        {
          title: 'Prototype',
          description:
            'I compared menu density, control placement and the feedback after a voice command.',
        },
        {
          title: 'Hand off',
          description:
            'I documented component states and motion, then reviewed the implementation with engineers.',
        },
      ],
      detail: true,
      body: [],
    },
    {
      anchor: 9,
      type: 'text',
      heading: 'Reviewing the implementation',
      body: [
        'I worked with engineers to reuse components, combine redundant transitions and adjust animation timing and asset sizes. We made those changes together, so we couldn’t isolate the time saved by any one of them.',
      ],
    },
    {
      anchor: 10,
      type: 'metrics',
      heading: 'What I handed off',
      metrics: [
        {
          value: '4',
          label: 'Interaction flows handed off',
        },
        {
          value: '12+',
          label: 'High-fidelity component specifications',
        },
      ],
      evidence: [
        {
          label: 'My part',
          value:
            'I documented the interaction states and presented the flows to design and engineering.',
        },
        {
          label: 'Team measurement',
          value:
            'The team reported a 30% reduction in interface load time across the iteration. I don’t have the timing method or baseline. The figure tells us nothing about distraction, safety or a production rollout.',
        },
      ],
      body: [],
    },
    {
      anchor: 11,
      type: 'outcome',
      image: 'porscheOutcome',
      heading: 'What does the verb tell the driver?',
      body: [
        'When I review a prompt now, I ask what a driver would assume had already happened from the words alone. If the text says directions have started while the car is still waiting, I’d revisit the prompt and the control together.',
      ],
    },
  ],
};
