export const helmlineProject = {
  slug: 'helmline',
  title: 'Helmline',
  description:
    'I designed and built Helmline to manage AI agents from my iPhone. A wrong tap could give an agent permission to act on my computer, so I made it easier to say no than yes.',
  roles: [
    'Independent Product Design',
    'Human Factors & UX',
    'SwiftUI Engineering',
    'App Store Release',
  ],
  opening: {
    focus: {
      x: 0.5,
      y: 0.35,
    },
    shareSection: 6,
    context: 'Solo iOS app · App Store release, 2026',
    section: 5,
    action: 'Compare the two ways to approve',
    caption: 'Demo request. The proposed action sits just above the three choices.',
  },
  summary: {
    title: 'Helmline',
    description:
      'An AI agent is waiting for permission on my computer. From my iPhone I can say no, or say yes just this once.',
    ctaLabel: 'Read the Helmline case',
    modelType: 'phone',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: 'What I wanted to see on my phone',
      body: [
        'Away from my desk, I had two questions. What had the agent already done? What was it about to do? I built a SwiftUI client, connected it to my self-hosted Hermes Gateway and tested the flow on an iPhone.',
      ],
    },
    {
      anchor: 5,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn03',
      heading: 'Once, or for the whole session?',
      alt: 'Helmline approval request with allow-once, session-level permission, and deny choices',
      body: [
        'I put the proposed action above the three buttons. Both approval options require Face ID or a passcode. Approving a risky action for the entire session takes one more confirmation. The request shown here uses demo data.',
        'I used the same checks in the conversation and in the approvals inbox.',
      ],
    },
    {
      anchor: 4,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn02',
      heading: 'I tucked the steps behind the answer',
      alt: 'Helmline execution summary above a completed response, using fictional demonstration content',
      body: [
        'A few tool calls could push the answer off the screen. I left a short progress summary above the reply. Checking how the agent got there now costs a tap, even when I revisit an old run.',
      ],
    },
    {
      anchor: 6,
      type: 'image',
      image: 'helmlineArchitectureEn',
      heading: 'Did the task stop when my phone went offline?',
      alt: 'iPhone client connected to a user-controlled Hermes Gateway. Tasks, tools, files and models stay on the host',
      body: [
        'The phone can’t tell. The files, tools and running task stay on the computer. When the app reconnects, it checks the Gateway for an update. That design comes with a setup cost. Everyone needs a compatible Gateway of their own.',
      ],
    },
    {
      anchor: 7,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn01',
      alt: 'Released Helmline session list with host context and fictional demonstration sessions',
      heading: 'Switching computers clears the inbox',
      body: [
        'I gave up a combined inbox so I could tell which computer was asking for permission. Switching hosts clears the previous view. Credentials, runs and pending shares stay with their original Gateway. If a queued item has no clear destination, it waits.',
      ],
      detail: true,
    },
    {
      anchor: 8,
      type: 'text',
      heading: 'What happens to a shared link',
      body: [
        'I put links, text and images in an outbox before sending them. Audio has its own inbox so a recording can finish saving while transcription is still pending. A widget or Live Activity takes me back to the run. Granting access still requires opening the app.',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'timeline',
      heading: 'What I can do at a glance',
      items: [
        {
          title: 'Check status',
          description: 'A widget shows the run without opening the conversation.',
        },
        {
          title: 'Inspect',
          description: 'Open the app and expand the summary to see the steps.',
        },
        {
          title: 'Decide',
          description: 'Review the host and permission scope before granting access.',
        },
      ],
      detail: true,
      body: [],
    },
    {
      anchor: 10,
      type: 'text',
      heading: 'The first App Store release',
      body: [
        'I tested the app on an iPhone and released Helmline 1.0 (build 5) on the App Store on September 10, 2026, after review. The app, Share Extension, widget and Live Activity shipped in English and Simplified Chinese.',
      ],
    },
    {
      anchor: 2,
      type: 'gallery',
      heading: 'Six screens from version 1.0',
      images: [
        'helmlineStoreEn01',
        'helmlineStoreEn02',
        'helmlineStoreEn03',
        'helmlineStoreEn04',
        'helmlineStoreEn05',
        'helmlineStoreEn06',
      ],
      alt: 'Six Helmline App Store images: sessions, execution, approvals, capture, multiple Gateways, and native status',
      body: [
        'The third image shows the approvals inbox. In the fifth, look for the active host. I used fictional conversations and notes throughout.',
      ],
      imageAlts: [
        'Session list on the connected host',
        'Execution summary and final answer',
        'Approval request with two scopes and a denial',
        'Voice and shared input',
        'Switching between Gateway profiles',
        'Live Activity and widget showing task status',
      ],
    },
    {
      anchor: 9,
      type: 'timeline',
      heading: 'From a personal workflow to App Store review',
      items: [
        {
          title: 'Connect',
          description: 'Keep the task on its host and send input from iPhone.',
        },
        {
          title: 'Build',
          description: 'Connect the app, Share Extension, widget and Live Activity.',
        },
        {
          title: 'Prepare for review',
          description:
            'Sign the app and extensions, test on device and prepare bilingual store materials.',
        },
      ],
      detail: true,
      body: [],
    },
    {
      anchor: 11,
      type: 'text',
      heading: 'Requirements and data handling in 1.0',
      body: [
        'Version 1.0 required iOS 17 or later and a compatible, self-hosted Hermes Gateway. I released it for free, with no Helmline account, ads or in-app purchases. A user’s own model provider may charge for its services.',
        'Content can travel to the chosen Gateway and providers. The user manages host and network access. I developed Helmline independently. It has no official affiliation with or endorsement from Nous Research.',
      ],
      detail: true,
    },
    {
      anchor: 12,
      type: 'text',
      heading: 'Why the early screens have a different name',
      body: [
        'I used the name Hermes iOS Companion during development. The archive below shows that earlier design with simulated data. Its authentication and system-status examples illustrate intent only.',
      ],
      detail: true,
    },
    {
      anchor: 13,
      type: 'gallery',
      heading: 'Early design boards',
      images: [
        'helmlineHistoryCoreEn',
        'helmlineHistorySecurity',
        'helmlineHistorySystem',
        'helmlineHistoryArchitecture',
      ],
      imageAlts: [
        'Historical board 1 of 4: session navigation, inbox, Gateway switching, and sharing',
        'Historical board 2 of 4: approval request, authorization boundary, and execution trace',
        'Historical board 3 of 4: simulated Widget, Live Activity, sharing, and text selection',
        'Historical board 4 of 4: iPhone, private transport, user-controlled Gateway, and desktop tools',
      ],
      body: [
        'The second board pairs the approval request with the trace behind it. Its authentication panel was a development fixture. The private network in the fourth board was one setup I used.',
      ],
      detail: true,
    },
    {
      anchor: 14,
      type: 'gallery',
      portrait: true,
      heading: 'Early chat, inbox and approval screens',
      images: [
        'helmlineHistoryChat',
        'helmlineHistoryInbox',
        'helmlineHistoryTrace',
        'helmlineHistoryApproval',
      ],
      imageAlts: [
        'Historical screen 1 of 4: conversation and execution activity',
        'Historical screen 2 of 4: inbox for pending work',
        'Historical screen 3 of 4: detailed execution trace',
        'Historical screen 4 of 4: approval request and decision scope',
      ],
      body: [
        'The inbox gave pending requests a home outside the conversation. Compare the fourth image with the released approval screen above. These are development captures with demo data.',
      ],
      detail: true,
    },
    {
      anchor: 15,
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: 'Could I remove a step?',
      body: [
        'I don’t have usage data or usability results for 1.0. Before making approval quicker, I’d show someone a request and ask which computer could act, what it could do and when that permission would expire.',
      ],
    },
  ],
};
