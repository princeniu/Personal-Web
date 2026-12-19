export const porscheProject = {
  slug: 'porsche-digital-interface',
  title: 'Porsche Digital Interface',
  description:
    'After a voice request, is the car waiting for confirmation or already giving directions? I mapped those states in the navigation flow and specified what the interface should do when a command fails.',
  roles: ['UX Research', 'UX Design', 'UI Design', 'Product Design', 'Prototyping'],
  opening: {
    focus: { x: 0.58, y: 0.2 },
    context: 'UX/UI internship · Porsche Asia Pacific, 2024',
    section: 8,
    slide: 1,
    jump: 3,
    action: 'Compare the two prompts',
    caption:
      'The prototype asks the driver to confirm the destination. The map stays visible while the car waits.',
  },
  summary: {
    title: 'Porsche Digital Interface',
    description:
      'When a driver names a destination, what should the car confirm? I mapped voice and touch flows and wrote the component specs for engineering.',
    ctaLabel: 'Explore the cockpit design',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 3,
      type: 'comparison',
      heading: 'Does the driver still need to act?',
      body: [
        'I used two states to make the distinction explicit. The wireframe reports an action. The other screen asks for one. They show different moments in a navigation flow.',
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
          caption: '“Confirm navigation to [destination].” The prototype still needs an answer.',
        },
      ],
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'My role on the cockpit team',
      body: [
        'At Porsche Asia Pacific I worked with designers and engineers on Porsche Communication Management for a Taycan-class cockpit. I built Figma prototypes, wrote component specifications and walked the team through navigation by voice and touch.',
      ],
    },
    {
      anchor: 5,
      focus: { x: 0.744, y: 0.389 },
      type: 'image',
      image: 'porscheFlowchart',
      light: true,
      heading: 'When the car mishears a command',
      alt: 'Voice interaction map with navigation commands, system feedback and recovery on the red branch at upper right',
      body: [
        'Follow the red branch at the upper right. I mapped what the driver could say, how the car could respond and what should happen if the request wasn’t understood. The retry path mattered as much as the successful one when I handed the flow to engineering.',
      ],
    },
    {
      anchor: 6,
      type: 'text',
      heading: 'Switching between voice and touch',
      body: [
        'A suggestion needs a way to dismiss it. A recognized destination needs a clear next step. For each prompt, I specified the feedback that should remain visible when the driver switches from speaking to tapping.',
      ],
    },
    {
      anchor: 8,
      type: 'gallery',
      heading: 'Menu and destination confirmation',
      images: ['porscheHome', 'porschePrototype'],
      body: [
        'The shortcut rail stays on the left when the app grid gives way to the map. The destination prompt takes the middle of the map without replacing it.',
      ],
      imageAlts: [
        'In-car app grid with shortcuts along the left edge',
        'Map showing the Chinese prompt to confirm the destination and a Confirm button',
      ],
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: 'Wireframes for the menu and map',
      images: ['porscheWireframeMain', 'porscheWireframeNavigation'],
      body: [
        'I compared a grid with persistent shortcuts and a map with controls at the edges. Keeping common tasks close to the surface left less room for secondary actions.',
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
      heading: 'The home screen in full',
      body: [
        'The grid is where the driver can start a new task. The left rail keeps frequently used controls separate.',
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: 'From audit to engineering specifications',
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
    },
    {
      anchor: 9,
      type: 'text',
      heading: 'What changed during handoff',
      body: [
        'I worked with engineers to reuse components, combine redundant transitions and tune animation timing and asset sizes. Those changes were made together, so the project’s load-time figure can’t isolate the effect of any one of them.',
      ],
    },
    {
      anchor: 10,
      type: 'metrics',
      heading: 'What I handed off and what the team recorded',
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
          label: 'My contribution',
          value:
            'I documented the interaction states and presented the flows to design and engineering.',
        },
        {
          label: 'Team measurement',
          value:
            'The team reported a 30% reduction in interface load time across the iteration. The timing method and baseline aren’t available. That figure can’t tell us about distraction, safety or a production rollout.',
        },
      ],
    },
    {
      anchor: 11,
      type: 'outcome',
      image: 'porscheOutcome',
      heading: 'One check I took away',
      body: [
        'When I review a prompt, I now ask what someone can safely assume has already happened. In this flow, a single verb changes whether a driver needs to respond.',
      ],
    },
  ],
};
