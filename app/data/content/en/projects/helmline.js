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
    focus: { x: 0.5, y: 0.35 },
    shareSection: 6,
    context: 'Solo iOS app · App Store release, 2026',
    section: 5,
    action: 'Why approval takes an extra step',
    caption:
      '“Deny” takes one tap. Both “Allow” options require Face ID or a passcode. This request uses demo data.',
  },
  summary: {
    title: 'Helmline',
    description:
      'I built an iPhone app for managing AI agents. Denying a request takes one tap. Approving it requires Face ID or a passcode.',
    ctaLabel: 'Read the Helmline case',
    modelType: 'phone',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: 'What I needed away from my desk',
      body: [
        'This started with my own setup. If a task paused while I was out, I wanted to see what the agent had done and what it wanted to do next. I built the SwiftUI client, connected it to a self-hosted Hermes Gateway and tested it on an iPhone.',
      ],
    },
    {
      anchor: 5,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn03',
      heading: 'What if I tap the wrong button?',
      alt: 'Helmline approval request with allow-once, session-level permission, and deny choices',
      body: [
        'If I tap “Deny” by mistake, the agent gets no permission. If I accidentally tap “Allow,” it could act on my computer. I put the proposed action right above the buttons so I can see what I’m authorizing and for how long.',
        'In both chat and the approvals inbox, I require Face ID or a passcode for either “Allow” option. A dangerous action needs an extra confirmation if I approve it for the whole session. I can always decline with one tap.',
      ],
    },
    {
      anchor: 4,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn02',
      heading: 'The extra tap I kept',
      alt: 'Helmline execution summary above a completed response, using fictional demonstration content',
      body: [
        'On a phone, a few tool calls can push the answer off screen. I put a short progress summary above the reply and moved the individual steps behind it.',
        'That costs a tap when I want to inspect a result. I kept the same layout for past runs so I could still check how an answer was produced.',
      ],
    },
    {
      anchor: 6,
      type: 'image',
      image: 'helmlineArchitectureEn',
      heading: 'Where the work runs',
      alt: 'iPhone client connected to a user-controlled Hermes Gateway. Tasks, tools, files and models stay on the host',
      body: [
        'I left files, tools and long-running tasks on the host. Losing the phone connection tells me nothing about whether a task finished. When the app reconnects it checks the Gateway. The cost of that choice is setup. Each user needs a compatible Gateway of their own.',
      ],
    },
    {
      anchor: 7,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenEn01',
      alt: 'Released Helmline session list with host context and fictional demonstration sessions',
      heading: 'What if I switch computers mid-task?',
      body: [
        'I tied credentials, runs and pending shares to the Gateway they came from. Switching hosts clears the previous view. If a queued share has no unambiguous destination, the app will not replay it on a different machine.',
        'This rules out a single combined inbox across computers. It also keeps the request I’m about to approve attached to the computer that issued it.',
      ],
      detail: true,
    },
    {
      anchor: 8,
      type: 'text',
      heading: 'From the iOS share sheet to the right host',
      body: [
        'I saved links, text and images in an outbox before sending them. Audio has a separate inbox so a recording can finish saving while transcription is still pending. A widget or Live Activity can take me back to the right run. I still have to open the app to grant access.',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'timeline',
      heading: 'How much can a glance tell you?',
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
    },
    {
      anchor: 10,
      type: 'text',
      heading: 'What shipped on September 10, 2026',
      body: [
        'I tested Helmline on an iPhone and released version 1.0 (build 5) on the App Store after review. The release included the SwiftUI app, Share Extension, widget and Live Activity in English and Simplified Chinese.',
        'I don’t have adoption figures or usability results for this version.',
      ],
    },
    {
      anchor: 2,
      type: 'gallery',
      heading: 'Six views from the 1.0 release',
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
        'The third image shows the approval inbox. The fifth shows why the current host matters. All six use fictional sessions and notes.',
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
      heading: 'From my first workflow to submission',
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
      heading: 'The question I would test next',
      body: [
        'Can someone looking at a pending request tell which computer will act and how long the permission lasts? That’s the test I would run before making approvals any quicker.',
      ],
    },
  ],
};
