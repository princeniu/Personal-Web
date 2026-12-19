export const sayitProject = {
  slug: 'sayit',
  title: 'SayIt',
  description:
    '写到一半，我想直接把下一句话说出来。我给 Mac 做了个听写工具，按一下快捷键开始录音，再按一下，SayIt 就把录音转成文字，复制到剪贴板。全程不用切窗口。',
  url: 'https://github.com/princeniu/SayIt/releases/tag/v1.0.5',
  linkLabel: '下载 SayIt v1.0.5',
  caseFacts: [
    {
      label: '时间',
      value: '2026 年 3–4 月',
    },
    {
      label: '状态',
      value: '已签名、公证的 macOS 公开版本 · v1.0.5',
    },
  ],
  caseBrief: {
    label: '录音时看哪里',
    items: [
      {
        label: '录音中',
        value: '看音量条有没有动，确认麦克风收到了声音。',
      },
      {
        label: '等转写',
        value: '停止录音后，如果转写还要等一会儿，菜单栏会给出提示。',
      },
      {
        label: '离线使用',
        value: '先在 Mac 上下载 Whisper 模型。Apple Speech 的处理方式取决于系统和语言。',
      },
    ],
  },
  roles: ['独立设计与开发', 'SwiftUI', '音频处理'],
  summary: {
    title: 'SayIt',
    description:
      '我给 Mac 做了一个听写快捷键。在原来的窗口说完一句话，转好的文字就能粘贴回去。',
    modelType: 'macosUtility',
    modelAlt: 'SayIt macOS 菜单栏工具预览，展示悬浮面板与快捷键工作流',
    quickFacts: [
      {
        label: '角色',
        value: 'Designer-Builder（独立产品 + 工程）',
      },
      {
        label: '方法',
        value: '产品设计、原生开发、端侧 AI',
      },
      {
        label: '工具',
        value: 'SwiftUI、Whisper、Xcode',
      },
      {
        label: '成果',
        value: '已发布 macOS 应用，支持 GitHub Releases 下载',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'sayitBrand',
      alt: 'SayIt 品牌标识与应用图标',
      anchor: 1,
    },
    {
      type: 'image',
      image: 'sayitPopoverIdle',
      heading: '把设置留在面板里',
      alt: 'SayIt popover 展示麦克风、引擎和开始录音控件',
      body: ['麦克风和转写引擎可以在这里换。选好之后，下一次录音就不用再打开面板。'],
      anchor: 5,
    },
    {
      type: 'image',
      image: 'sayitPopoverRecording',
      heading: '怎么知道麦克风听见了',
      alt: 'SayIt popover 在录音和转录过程中的状态',
      body: [
        '计时器在走，只能说明开始录了。我把音量条放在它下方，说一句话就能看出麦克风有没有收到声音。图里是 v1.0.2 的录音界面。',
      ],
      anchor: 6,
    },
    {
      type: 'image-text',
      image: 'sayitIphoneMic',
      heading: '说到一半，蓝牙耳机断了怎么办？',
      alt: 'iPhone 连续互通麦克风连接到 macOS 上的 SayIt',
      body: [
        '我让 SayIt 监测 Mac 的音频输入。选中的麦克风一断开，应用就切回默认输入。',
        '图里给 Mac 当麦克风的是一部 iPhone。合上电脑、接着外接显示器工作时，也能通过连续互通选它来录音。',
      ],
      anchor: 9,
    },
    {
      type: 'text',
      heading: '听写只占写作里的几秒钟',
      body: [
        '我可能只想说一句话，下一句就又用键盘写了。要是每次都要先打开听写窗口，再切回来找刚才写到哪里，光是这几个动作就够麻烦了。',
      ],
      anchor: 2,
      detail: true,
    },
    {
      type: 'text',
      heading: '为什么放在菜单栏',
      body: [
        '需要换麦克风、选模型，我才打开面板。平时按快捷键就够了。我用 SwiftUI 写了原生界面，让它常驻菜单栏，不占一个写作窗口。',
      ],
      anchor: 3,
      detail: true,
    },
    {
      type: 'text',
      heading: '为什么听写还要辅助功能权限？',
      body: [
        '录音要用麦克风，这很好理解。可要把文字直接贴进另一个应用，macOS 还会问一次，是否允许使用辅助功能。',
        '我把用途写在系统弹窗之前。要是第一次没同意，之后还能从应用回到系统设置里改。快捷键也可以随时换，不用重启。',
      ],
      anchor: 8,
    },
    {
      type: 'text',
      heading: '哪种模式下录音留在本机',
      body: [
        '我接入了 whisper.cpp。下载好模型，Whisper 就能在 Mac 上离线转写。模型越大，占的空间越多，第一次加载也得等久一点。',
        '另一个选项是 Apple Speech。v1.0.5 没有限定它只能在设备上识别，具体取决于系统和语言。',
      ],
      anchor: 7,
    },
    {
      type: 'timeline',
      heading: '我怎么把原型做成安装包',
      body: [],
      items: [
        {
          title: '定范围',
          description: '用一个快捷键切换录音状态。',
        },
        {
          title: '做面板',
          description: '用 SwiftUI 试排常用控件。',
        },
        {
          title: '接入转写',
          description: '处理模型还没下载好的状态。',
        },
        {
          title: '申请权限',
          description: '解释录音和粘贴各要什么权限。',
        },
        {
          title: '签名公证',
          description: '用 Developer ID 签名，提交公证。',
        },
        {
          title: '发布',
          description: '把安装包放到 GitHub Releases。',
        },
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'text',
      heading: '给另一台 Mac 安装',
      body: [
        '我用 Developer ID 给应用签名，提交 Apple 公证，再把公证票据附到安装包上。之后每次发布，都可以沿用这套步骤。',
        '各版安装包都在 https://github.com/princeniu/SayIt/releases',
      ],
      anchor: 10,
      detail: true,
    },
    {
      type: 'metrics',
      heading: '五次发布里改了什么',
      body: [
        '我自己每天用 SayIt，陆续改过麦克风切换、录音反馈和第一次打开时的权限说明。下面记录到 v1.0.5。',
      ],
      metrics: [
        {
          value: 'v1.0.5',
          label: '本文记录的公开版本',
        },
        {
          value: '5',
          label: '公开版本',
        },
        {
          value: '本地',
          label: 'Whisper 在本机转写',
        },
        {
          value: '2',
          label: '麦克风和辅助功能权限',
        },
      ],
      evidence: [
        {
          label: '我交付的部分',
          value: '从菜单栏交互、录音和转写，到签名和发布，都由我独立完成。',
        },
        {
          label: '转写范围',
          value: '只有 Whisper 模式保证在本机转写。',
        },
        {
          label: '切换设备',
          value:
            '可以选外接麦克风，也可以用 iPhone。切换输入并不能补回断开时漏掉的声音。',
        },
      ],
      anchor: 11,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: '下一句，接着打字',
      body: [
        '听写完一句话，我可能马上就要改其中一个词。所以说完以后，我希望手还在键盘上，眼睛也还看着刚才那一行。',
      ],
      anchor: 12,
    },
  ],
};
