export const shengjianProject = {
  slug: 'shengjian',
  title: 'Shengjian',
  description:
    'I built Shengjian for bilingual classes. By the time you mark a question, the sentence may be over. I set replay to start ten seconds earlier, with the slide and both languages in view.',
  roles: ['Product & Interaction Design', 'Full-stack Development', 'AI Integration'],
  url: 'https://shengjian.princeniu.com',
  linkLabel: 'Open invite-only app',
  opening: {
    focus: { x: 0.20, y: 0.24 },
    context: 'Independent web app · Invite only',
    section: 9,
    action: 'Watch the 28-second demo',
    caption: 'Sample lesson',
    moments: [
      { time: '00:20', label: 'Slide captured' },
      { time: '00:25', label: 'Replay starts', highlight: true },
      { time: '00:35', label: 'Question marked' },
    ],
    shareSection: 1,
    jump: 4,
  },
  summary: {
    title: 'Shengjian',
    description:
      'I built a bilingual classroom tool. A question marked at 00:35 replays from 00:25, with the slide and both languages in view.',
    ctaLabel: 'See how replay works',
    modelType: 'laptop',
    modelAlt: 'Shengjian classroom replay on a laptop with a sample question and slide',
  },
  sections: [
    {
      anchor: 4,
      type: 'video',
      heading: 'A 28-second product demo',
      body: [],
      src: '/projects/shengjian/promo-v2-en.mp4',
      poster: '/projects/shengjian/poster-v2-en.webp',
      caption:
        'An edited demo of bilingual reading, question markers, classroom photos, replay, and review, with English titles over the original interface. Fictional lesson content and synthetic input; not a test of recognition accuracy or live latency. Music and sound effects, without narration.',
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'Why I kept the timestamp with the audio',
      body: [
        'I wanted to mark a question without stopping to type it. A translated paragraph may break in a different place once the transcript settles, so I stored the position in the audio. The marker still points to the same moment when the text changes.',
        'I designed and built the web app, from browser recording and transcription to storage and recovery. It started with my own study routine and a second invited account.',
      ],
    },
    {
      anchor: 9,
      type: 'image',
      heading: 'A mark takes one tap. Review is a separate choice.',
      body: [
        'The live screen offers “question” and “important.” After class I can open either marker, listen to the lead-in and check the nearest earlier slide. Playing the clip does not clear the item. I mark it reviewed myself and can undo that choice.',
      ],
      image: {
        src: '/projects/shengjian/markers-v2.webp',
        width: 2546,
        height: 1776,
      },
      alt: 'Actual question marker with ten-second rewind, nearby bilingual text, preceding classroom photo, and manual review control',
    },
    {
      anchor: 8,
      type: 'image',
      heading: 'When the text should stop following playback',
      body: [
        'During replay the current paragraph follows the audio. As soon as keyboard focus moves into the text, I pause the automatic scrolling. That way a person checking an earlier line can finish reading it.',
      ],
      image: {
        src: '/projects/shengjian/playback-v2.webp',
        width: 2880,
        height: 2240,
      },
      alt: 'Current bilingual replay interface with a timestamped fictional classroom photo',
    },
    {
      anchor: 7,
      type: 'image',
      heading: 'How I matched a photo to a passage',
      body: [
        'A classroom photo keeps its position in the recorded audio. It appears alongside the relevant bilingual passage, or as a separate image card when there is no matching text. The learner can enlarge it, replay that moment, or adjust its placement.',
        'I gave photos a separate queue on the device. If an upload fails, the microphone keeps recording. I show which photos still need to upload and wait for all accepted photos before marking the cloud archive complete.',
      ],
      image: {
        src: '/projects/shengjian/photos-v2.webp',
        width: 2532,
        height: 1200,
      },
      alt: 'Actual bilingual passage with a timestamped fictional signal-detection slide',
      detail: true,
    },
    {
      anchor: 6,
      type: 'image',
      heading: 'What stays on screen while recording',
      body: [
        'Once recording begins, inactive language and mode settings collapse while pause, finish, learning markers, and the camera remain reachable. This reserves more of the screen for the material being heard.',
        'Original and translated text are paired in the same passage. Focus mode and font controls adjust reading without changing the recording state. Elapsed session time remains separate from saved audio duration, because a pause contributes to the former.',
      ],
      image: {
        src: '/projects/shengjian/live-v2.webp',
        width: 2880,
        height: 2000,
      },
      alt: 'Current live bilingual workspace with real question, important-point, and classroom-photo controls over scripted captions',
      detail: true,
    },
    {
      anchor: 12,
      type: 'image-text',
      heading: 'Reading on a narrow screen',
      body: [
        'Narrow layouts keep the reading area and playback controls reachable. Learning markers scroll within their own list, while the player stays available; photos can be enlarged without accidentally starting playback.',
        'I captured the working interface in a browser at 390 pixels wide. I checked short screens, large text, keyboard access and reading position. I still need to test photos and markers together during a long class on a physical device.',
      ],
      image: {
        src: '/projects/shengjian/phone-v2.webp',
        width: 780,
        height: 1688,
      },
      portrait: true,
      alt: 'Current bilingual replay interface at a simulated 390-pixel viewport',
      detail: true,
    },
    {
      anchor: 13,
      type: 'timeline',
      heading: 'What changed after I checked the reading view',
      body: [
        'On September 29 I checked how the reading view behaved in a browser. These are changes I could verify on screen. I haven’t measured how they affect reading performance.',
      ],
      items: [
        {
          title: 'A crowded live workspace',
          description:
            'I hid inactive settings during recording. On a simulated landscape iPad, that left about 476 px for live text.',
        },
        {
          title: 'Secondary controls displaced the text',
          description:
            'Export details moved into a popover. The browser check confirmed that opening export information did not change reading-area height.',
        },
        {
          title: 'Reading context was lost',
          description:
            'I kept the notes view mounted after the first visit. With text set to 32 px, I switched to the transcript and back. The scroll position held at 374.5 px.',
        },
        {
          title: 'Search depended on the current title',
          description:
            'I added language aliases and direction codes to search. After renaming a test recording, I could still find it by its original language, English.',
        },
      ],
    },
    {
      anchor: 14,
      type: 'image',
      heading: '“Saved” can mean three different things',
      body: [
        'Stopping the microphone, finishing the transcript and verifying the cloud archive happen at different times. I showed separate states because an audio file can be safe on the device while a slide is still waiting to upload.',
        'If a connection drops briefly, the device can queue pending uploads while storage allows. A gap in live recognition is shown separately. The missing interval is not automatically translated.',
      ],
      image: {
        src: '/projects/shengjian/states-v2-en.svg',
        width: 1600,
        height: 1000,
      },
      alt: 'Schematic of independent audio saving, transcript completion, and cloud archive states with failure boundaries',
    },
    {
      anchor: 18,
      type: 'metrics',
      heading: 'One real recording and separate recovery tests',
      body: [
        'A real session ran for 51 minutes and 56 seconds and its cloud archive completed. I checked recovery separately with controlled test recordings. Neither check measures how accurately someone followed a class.',
      ],
      metrics: [
        {
          value: '51:56',
          label: 'Recorded real-session duration',
        },
        {
          value: '2',
          label: 'Accounts in the isolation check',
        },
        {
          value: '16',
          label: 'Items in the September 29 interface review',
        },
      ],
      evidence: [
        {
          label: 'Real recording',
          value:
            'This run lasted 3,116.456 seconds, just under an hour. The planned two-hour test was cancelled.',
        },
        {
          label: 'Account and accessibility checks',
          value:
            'The person testing the app confirmed that the two accounts could not see each other’s recordings and tried VoiceOver on iPad. A full WCAG audit is still outstanding.',
        },
        {
          label: 'Isolated UI checks',
          value:
            'September 29 checks covered focus, text size, search, scroll retention, and layout. October 9 synthetic component checks covered photos, marker replay, course filtering, and manual review persistence. Those checks do not establish real-device or learning-effectiveness results.',
        },
        {
          label: 'Failure and recovery checks',
          value:
            'I used a separate process to check file integrity and failed recovery attempts. I restored one recording from cloud storage, then ran an October 9 drill with sample audio, photos and study progress. Full host and DNS failover remain untested.',
        },
      ],
    },
    {
      anchor: 15,
      type: 'image',
      heading: 'How live captions and saved audio travel',
      detail: true,
      body: [
        'The browser streams PCM to the transcription provider while packaging WAV segments for the server. Sequence numbers, sample offsets, and hashes validate saving. Classroom photos and learning markers use audio sample positions; photos have a separate persistent device queue.',
        'Course settings, recognition terms, review state, photos, transcript, audio, and notes travel with the recording archive. Cloud transfer remains a separate job with read-back verification. Notes receive transcript text, while classroom photos stay out of both the transcription stream and notes request.',
      ],
      image: {
        src: '/projects/shengjian/architecture-v2-en.svg',
        width: 1600,
        height: 1000,
      },
      alt: 'Implementation map showing browser audio, Soniox captions, Node persistence, OpenAI notes, and private Supabase archives',
    },
    {
      anchor: 16,
      type: 'text',
      heading: 'How I checked a restored recording',
      detail: true,
      body: [
        'Could I open the right recording in the right account and find the original notes? I checked the audio hash, transcript, notes, title and owner. The restore process rejected corrupt files, account mismatches and requests that would overwrite a recording.',
        'On October 9 I restored test material from the actual private cloud store into empty directories. I checked the photos, courses, terminology settings, manual review status and merged recordings alongside the audio. This drill tested storage recovery only.',
      ],
    },
    {
      anchor: 17,
      type: 'text',
      heading: 'Account access and service limits',
      detail: true,
      body: [
        'I set up accounts by invitation. The server checks recording ownership, so a link alone doesn’t grant access. Audio goes to the transcription provider. The server and private cloud store audio, text, photos and study progress. Data leaves the device and is not end-to-end encrypted.',
        'I limit simultaneous requests per account and across the service. Saved notes stay available until someone asks for a new version. The usage estimate is separate from the provider’s bill. A beta user who reaches the request limit can still open existing recordings.',
      ],
    },
    {
      anchor: 3,
      type: 'timeline',
      heading: 'Before, during and after class',
      body: [
        'The workflow now spans preparation, live listening, and later review. These tasks describe the implemented product, not findings from a formal task study.',
      ],
      items: [
        {
          title: 'Prepare',
          description:
            'Choose a course and language direction. Add recognition terms or explicitly reuse the course’s previous terms when useful.',
        },
        {
          title: 'Follow',
          description:
            'Start recording and read paired original and translated text while keeping the lesson in view.',
        },
        {
          title: 'Keep',
          description:
            'Mark a question or important point and save a classroom photo at its audio position.',
        },
        {
          title: 'Return',
          description:
            'Replay a paragraph or start ten seconds before a marker, with nearby bilingual text and the preceding photo.',
        },
        {
          title: 'Review',
          description:
            'Mark items as reviewed, revisit lessons by course, and check structured notes against the original material.',
        },
      ],
      detail: true,
    },
    {
      anchor: 5,
      type: 'text',
      heading: 'What an invited account can do',
      body: [
        'I built the web app for my own Mac and iPad. Recording with or without live bilingual captions uses the same library. During class I can take photos and mark a question or a key point. Later I can replay a paragraph, check notes and mark an item as reviewed.',
        'I can bring in terms from the last completed live recording for that course. This vocabulary stays private. Adding a term doesn’t guarantee it will be transcribed correctly.',
        'Capture still needs a foreground page and an awake screen. The product warns about that condition and responds to an interrupted microphone. Public signup, payment, and native-app distribution remain deferred.',
      ],
      detail: true,
    },
    {
      anchor: 11,
      type: 'image',
      heading: 'Finding the next lesson to review',
      body: [
        'Course labels and filters make the recording library useful across multiple lessons. Course filtering combines with name, date, and language search, while a pending-review filter helps a learner find recordings with questions still to revisit.',
        'Course and review status travel with the archive. Marking a question as reviewed has no effect on whether the audio has been saved or backed up.',
      ],
      image: {
        src: '/projects/shengjian/library-v2.webp',
        width: 2880,
        height: 2000,
      },
      alt: 'Actual recording library with fictional course labels and pending-review counts',
      detail: true,
    },
    {
      anchor: 10,
      type: 'image',
      heading: 'Checking generated notes against the audio',
      body: [
        'Study notes group an overview, topic explanations, details, source examples, explicit tasks, and points needing confirmation. Empty tasks or uncertainties are omitted, and the prompt asks the service to stay within the transcript.',
        'I only request notes when someone asks for them. The previous version stays in place if a new request fails or comes back incomplete. Changing the course or review status never triggers a request, and the notes service never receives classroom photos.',
        'The screenshot shows manually prepared notes for the same fictional lesson. Model output still requires checking against the bilingual transcript and original audio.',
      ],
      image: {
        src: '/projects/shengjian/notes-v2.webp',
        width: 2880,
        height: 2400,
      },
      alt: 'Current study-notes interface with manually prepared fictional lesson notes',
      detail: true,
    },
    {
      anchor: 1,
      type: 'hero-image',
      image: {
        src: '/projects/shengjian/cover-v2-en.webp',
        width: 1600,
        height: 1000,
      },
      alt: 'Shengjian cover with the current icon and an actual question-marker card over fictional lesson content',
      detail: true,
      heading: 'The classroom view at a glance',
    },
    {
      anchor: 19,
      type: 'outcome',
      heading: 'What I still want to find out',
      body: [
        'I can check that a marker brings back the right audio. To find out whether it helps someone learn, I’d need to watch invited learners return after class and see which questions they actually revisit.',
      ],
    },
  ],
};
