export const clipmoriProject = {
  slug: 'clipmori',
  title: 'Clipmori',
  description:
    'When two clips start the same way, a preview of the first line only gets me so far. I built Clipmori for Mac so I can press Space to read the whole clip before I paste it.',
  roles: ['Interaction Design', 'macOS Development', 'SwiftUI / AppKit'],
  url: 'https://github.com/princeniu/LocalPaste/releases/latest',
  linkLabel: 'Download for macOS',
  caseFacts: [
    {
      label: 'Period',
      value: 'September 2026',
    },
    {
      label: 'Status',
      value: 'Early macOS release · Signed and notarized installer',
    },
  ],
  caseBrief: {
    label: 'The September build',
    items: [
      {
        label: 'History',
        value: 'History stays on the Mac. File entries store references only.',
      },
      {
        label: 'Privacy',
        value: 'History and backups were unencrypted in this build.',
      },
      {
        label: 'Updates',
        value: 'Updates were manual. The download above points to the latest release.',
      },
    ],
  },
  summary: {
    title: 'Clipmori',
    description:
      'I built a Mac clipboard tool with a full preview on the Space bar and a choice of formatting at paste time.',
    modelType: 'macosUtility',
    modelAlt: 'Clipmori',
  },
  sections: [
    {
      type: 'hero-image',
      image: {
        src: '/projects/clipmori/cover-en.webp',
        srcSet:
          '/projects/clipmori/cover-en-640.webp 640w, /projects/clipmori/cover-en-1120.webp 1120w, /projects/clipmori/cover-en.webp 1672w',
        width: 1672,
        height: 941,
      },
      alt: 'Clipmori project cover showing horizontal history cards and search',
      anchor: 1,
    },
    {
      type: 'video',
      heading: 'Press Space to read past the preview',
      body: [],
      src: '/projects/clipmori/demo-en.mp4',
      poster: '/projects/clipmori/cover-en.webp',
      caption:
        'This silent 20-second walkthrough uses real screens with sample content. Watch a search result open in full, then look for the favorites. Most controls in this build are in Simplified Chinese.',
      anchor: 3,
    },
    {
      type: 'text',
      heading: 'Keep the formatting?',
      body: [
        'Text copied from a web page can bring fonts and colors with it. I left that choice until paste time. Keep the formatting or paste just the words.',
      ],
      anchor: 2,
    },
    {
      type: 'timeline',
      heading: 'What a history card keeps',
      body: [],
      items: [
        {
          title: 'Text and images',
          description: 'Browse horizontally or search for a word you remember.',
        },
        {
          title: 'Files',
          description: 'A file entry points to the original file on the Mac.',
        },
        {
          title: 'Restoring a backup',
          description: 'Preview a backup before merging it with existing history.',
        },
      ],
      anchor: 4,
    },
    {
      type: 'text',
      heading: 'Shipping Clipmori for Mac',
      body: [
        'I built the interface with SwiftUI and AppKit and stored the history with SwiftData. The September build went through isolated regression tests and on-device checks. I signed and notarized the installer.',
        'Source code at https://github.com/princeniu/LocalPaste',
      ],
      anchor: 5,
    },
  ],
};
