export const shengjianProject = {
  slug: 'shengjian',
  title: 'Shengjian',
  description:
    'I built Shengjian for bilingual classes. By the time you mark a question, the sentence may be over. I set replay to start ten seconds earlier, with the slide and both languages in view.',
  roles: ['Product & Interaction Design', 'Full-stack Development', 'AI Integration'],
  url: 'https://shengjian.princeniu.com',
  linkLabel: 'Open invite-only app',
  opening: {
    focus: {
      x: 0.2,
      y: 0.24,
    },
    context: 'Independent web app · Invite only',
    section: 9,
    action: 'Watch the 28-second demo',
    caption: 'Fifteen seconds of a sample lesson',
    moments: [
      {
        time: '00:20',
        label: 'Slide captured',
      },
      {
        time: '00:25',
        label: 'Replay starts',
        highlight: true,
      },
      {
        time: '00:35',
        label: 'Question marked',
      },
    ],
    shareSection: 1,
    jump: 4,
  },
  summary: {
    title: 'Shengjian',
    description:
      'I built Shengjian to replay the ten seconds before a question, alongside the slide and bilingual transcript.',
    ctaLabel: 'See how replay works',
    modelType: 'laptop',
    modelAlt: 'Shengjian classroom replay on a laptop with a sample question and slide',
  },
  sections: [
    {
      anchor: 4,
      type: 'video',
      heading: 'From marking a question to hearing it again',
      body: [],
      src: '/projects/shengjian/promo-v2-en.mp4',
      poster: '/projects/shengjian/poster-v2-en.webp',
      caption:
        'A 28-second edit of a fictional lesson with synthetic input. English titles, music and sound effects accompany the original interface, with no narration. Recognition accuracy and latency need separate tests.',
    },
    {
      anchor: 2,
      type: 'text',
      heading: 'A translation can move',
      body: [
        'In class I have time to tap a button, but rarely enough to type out a question. By the time the transcript settles, the translation may have split into different paragraphs. I attached the marker to a position in the audio so I can still find the passage.',
        'I designed and built the web app for my own studies and a second invited account, from browser recording and transcription through storage and recovery.',
      ],
    },
    {
      anchor: 9,
      type: 'image',
      heading: 'Did I understand it, or just play it again?',
      body: [
        'I can replay a sentence and still be stuck. I gave “Mark as reviewed” its own button in the upper right. The question stays on my list until I decide to check it off.',
        'In the sample lesson I marked the question at 00:35. Replay starts at 00:25 beside the slide I captured at 00:20. If I check the question off too soon, I can undo it.',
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
      heading: 'I’m still reading the previous line',
      body: [
        'Normally the transcript follows the audio. When I use the keyboard to check an earlier line, I need that line to stay still. I pause automatic scrolling as soon as focus enters the transcript.',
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
      heading: 'A slow photo upload shouldn’t interrupt the microphone',
      body: [
        'I put photos in a separate queue on the device. Recording can continue if an upload fails. I show which photos are pending and wait for all accepted photos before marking the cloud archive complete.',
        'Each photo has a place in the audio. I show it beside the relevant passage or on its own if there’s no matching text. I can enlarge the photo, replay that moment or adjust where the image appears.',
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
      heading: 'What stays within reach during class',
      body: [
        'Once recording starts, I tuck away language and mode settings. Pause, finish, the camera and markers stay within reach. That leaves room to read the original and translation together. I can change the font size or enter focus mode without interrupting the recording.',
        'I kept two clocks. A pause counts toward elapsed class time but adds nothing to the saved audio.',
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
      heading: 'At 390 pixels wide',
      body: [
        'I let the list of markers scroll on its own so the player stays within reach. Tapping a photo enlarges it without starting playback.',
        'I captured this in a browser and checked short screens, large text, keyboard access and reading position. I still need to try photos and markers together through a long class on a physical device.',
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
      heading: 'Four things that got in the way of reading',
      body: [
        'On September 29 I checked these changes in a browser. I could measure how much text fit and whether the page moved. I haven’t measured how easily someone could follow a lesson.',
      ],
      items: [
        {
          title: 'Making space for the transcript',
          description:
            'Hiding idle settings left about 476 pixels of height for live text on a simulated landscape iPad.',
        },
        {
          title: 'Opening export details',
          description:
            'I moved export details into a popover. Opening it left the reading area at the same height.',
        },
        {
          title: 'Coming back to the same line',
          description:
            'I kept the notes view mounted after the first visit. At a 32-pixel font size I switched to the transcript and back. The scroll position held at 374.5 pixels.',
        },
        {
          title: 'Finding a renamed recording',
          description:
            'I added language aliases and translation direction codes to search. After renaming a test recording I could still find it by searching for English.',
        },
      ],
    },
    {
      anchor: 14,
      type: 'image',
      heading: 'The microphone has stopped. What’s still pending?',
      body: [
        'The audio can already be on the device while the transcript is unfinished and a slide is waiting to upload. I show separate states for stopping the microphone, completing transcription and verifying the cloud archive.',
        'During a short outage, uploads can wait while local storage allows. I flag any gap in live recognition because reconnecting won’t automatically translate the missing interval.',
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
      heading: 'A real recording and a separate recovery test',
      body: [
        'I recorded a real session lasting 51 minutes and 56 seconds and verified that the cloud archive completed. I used separate test recordings to check what would happen with a damaged file or the wrong account.',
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
        'I implemented this sequence in the app. I haven’t run a formal task study.',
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
      heading: 'Finding the lesson with an open question',
      body: [
        'I can filter for recordings with open questions, then narrow the list by course, name, date or language. The archive preserves the course and review status. Checking off a question leaves the recording and its backup untouched.',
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
      heading: 'Did the instructor actually say that?',
      body: [
        'I keep the audio and bilingual transcript available so I can check a generated note against what was said. The notes service gets the transcript only on request and never receives classroom photos. If a new version is incomplete, I keep the previous one.',
        'I wrote the example notes in this screenshot for the fictional lesson. The format allows topics, details, examples from the transcript, tasks and uncertainties. Empty task and uncertainty sections disappear.',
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
      heading: 'Which questions do people come back to?',
      body: [
        'I can verify which sentence plays when I tap a marker. To learn whether it helps, I’d watch which questions invited learners return to after class and ask what still feels unclear.',
      ],
    },
  ],
};
