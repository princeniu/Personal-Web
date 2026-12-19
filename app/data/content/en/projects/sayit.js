export const sayitProject = {
  slug: 'sayit',
  title: 'SayIt',
  description:
    'I built SayIt for Mac so I could dictate a sentence without switching windows. I press a shortcut to record, then press it again to stop. SayIt transcribes the audio and copies the text to the clipboard.',
  url: 'https://github.com/princeniu/SayIt/releases/tag/v1.0.5',
  linkLabel: 'Download SayIt v1.0.5',
  caseFacts: [
    {
      label: 'Period',
      value: 'March–April 2026',
    },
    {
      label: 'Status',
      value: 'Signed, notarized macOS release · v1.0.5',
    },
  ],
  caseBrief: {
    label: 'What to look for while dictating',
    items: [
      {
        label: 'Recording',
        value: 'The level meter shows whether the microphone is picking up sound.',
      },
      {
        label: 'Transcribing',
        value:
          'If transcription takes a while, the menu bar shows that the app is still working.',
      },
      {
        label: 'Offline use',
        value:
          'Download a Whisper model first. With Apple Speech, processing depends on macOS and the language.',
      },
    ],
  },
  roles: ['Independent design and development', 'SwiftUI', 'Audio processing'],
  summary: {
    title: 'SayIt',
    description:
      'I built a Mac dictation shortcut that records a sentence and puts the transcript on the clipboard without switching windows.',
    modelType: 'macosUtility',
    modelAlt:
      'SayIt macOS menu bar utility preview with floating popover and hotkey workflow',
    quickFacts: [
      {
        label: 'Role',
        value: 'Designer-Builder (solo product + engineering)',
      },
      {
        label: 'Methods',
        value: 'Product design, native development, on-device AI',
      },
      {
        label: 'Tools',
        value: 'SwiftUI, Whisper, Xcode',
      },
      {
        label: 'Outcome',
        value: 'Shipped macOS app with downloadable releases',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'sayitBrand',
      alt: 'SayIt branding and app icon',
      anchor: 1,
    },
    {
      type: 'image',
      image: 'sayitPopoverIdle',
      heading: 'Settings I kept in the panel',
      alt: 'SayIt popover showing microphone, engine, and start recording controls',
      body: [
        'I kept microphone and transcription settings close to the record button. After choosing them, I can leave the panel closed for the next recording.',
      ],
      anchor: 5,
    },
    {
      type: 'image',
      image: 'sayitPopoverRecording',
      heading: 'Is the microphone picking me up?',
      alt: 'SayIt popover during active recording and transcription workflow',
      body: [
        'A running timer tells me the recording has started. The level meter below it tells me whether the mic can hear me. This screenshot shows the recording panel in v1.0.2.',
      ],
      anchor: 6,
    },
    {
      type: 'image-text',
      image: 'sayitIphoneMic',
      heading: 'What if the headset disconnects mid-sentence?',
      alt: 'iPhone Continuity microphone connected to SayIt on macOS',
      body: [
        'I made SayIt listen for changes to the Mac’s audio inputs. If the selected microphone disconnects, the app falls back to a default input.',
        'Here the microphone is an iPhone. Continuity lets me select it as the input even when the MacBook is closed and connected to an external display.',
      ],
      anchor: 9,
    },
    {
      type: 'text',
      heading: 'A sentence in the middle of a draft',
      body: [
        'I might dictate one sentence and type the next. Opening a recorder, switching back and finding my place again was more interruption than I wanted.',
      ],
      anchor: 2,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Why the menu bar',
      body: [
        'I open the panel when I need to change the mic or model. For everyday dictation, the shortcut is enough. I built a native SwiftUI panel that lives in the menu bar.',
      ],
      anchor: 3,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Why would dictation need Accessibility access?',
      body: [
        'Microphone access covers recording. Pasting text directly into another app also requires permission to use macOS Accessibility features.',
        'I explained each request before the system prompt appeared and provided a way back to System Settings after a denial. The shortcut can also be reassigned without restarting SayIt.',
      ],
      anchor: 8,
    },
    {
      type: 'text',
      heading: 'When does audio stay on the Mac?',
      body: [
        'I integrated whisper.cpp so a downloaded model can transcribe offline on the Mac. Larger models take up more space and can take longer to load the first time.',
        'Apple Speech is a separate option. In v1.0.5 I didn’t restrict it to on-device recognition, so the processing path depends on the system and language.',
      ],
      anchor: 7,
    },
    {
      type: 'timeline',
      heading: 'From a SwiftUI sketch to a Mac release',
      body: [],
      items: [
        {
          title: 'Scope',
          description: 'Use one shortcut to start and stop.',
        },
        {
          title: 'Panel',
          description: 'Prototype the controls in SwiftUI.',
        },
        {
          title: 'Whisper',
          description: 'Handle missing models and downloads in progress.',
        },
        {
          title: 'Access',
          description: 'Explain what recording and pasting each require.',
        },
        {
          title: 'Signing',
          description: 'Sign the app and submit it for notarization.',
        },
        {
          title: 'Release',
          description: 'Publish the installer on GitHub Releases.',
        },
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'text',
      heading: 'Installing on another Mac',
      body: [
        'I signed the app with Developer ID, submitted it to Apple for notarization and stapled the ticket to the release. I could reuse those steps for later builds.',
        'Release archive at https://github.com/princeniu/SayIt/releases',
      ],
      anchor: 10,
      detail: true,
    },
    {
      type: 'metrics',
      heading: 'What changed across five releases',
      body: [
        'Using SayIt in my own writing led me to revisit mic switching, recording feedback and the first permission prompts. This account covers releases through v1.0.5.',
      ],
      metrics: [
        {
          value: 'v1.0.5',
          label: 'Release covered here',
        },
        {
          value: '5',
          label: 'Public releases',
        },
        {
          value: 'Local',
          label: 'Whisper transcription',
        },
        {
          value: '2',
          label: 'Permissions for recording and pasting',
        },
      ],
      evidence: [
        {
          label: 'My role',
          value:
            'I designed the interaction, built the audio and transcription features and shipped the signed app myself.',
        },
        {
          label: 'Audio processing',
          value: 'Only Whisper mode guarantees on-device transcription.',
        },
        {
          label: 'Changing devices',
          value:
            'The input can be an external microphone or an iPhone. Switching inputs can’t recover audio missed during a disconnect.',
        },
      ],
      anchor: 11,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: 'Back to the keyboard',
      body: [
        'The first thing I want to do after dictating a sentence is often to edit a word. That’s why I kept the shortcut and the feedback close to the window where I’m writing.',
      ],
      anchor: 12,
    },
  ],
};
