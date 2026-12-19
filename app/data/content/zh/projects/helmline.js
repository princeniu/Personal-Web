export const helmlineProject = {
  slug: 'helmline',
  title: 'Helmline',
  description:
    '人已经出门了，电脑上的 AI 智能体还在等我点“允许”。我做了 Helmline，用 iPhone 就能处理这种请求。误点“允许”，它就可能在电脑上执行操作，所以我给授权多加了一步，拒绝点一下就行。',
  roles: ['独立产品设计', '人因与交互设计', 'SwiftUI 开发', 'App Store 发布'],
  opening: {
    focus: {
      x: 0.5,
      y: 0.35,
    },
    shareSection: 6,
    context: '独立设计开发 · 2026 年发布于 App Store',
    section: 5,
    action: '看看两种授权有什么区别',
    caption: '演示请求。先看智能体打算做什么，再看下面三个选项。',
  },
  summary: {
    title: 'Helmline',
    description: '电脑上的 AI 智能体等我授权时，我能用 iPhone 拒绝，也能只放行这一次。',
    ctaLabel: '查看 Helmline 案例',
    modelType: 'phone',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: '手机上先看什么',
      body: [
        '电脑不在手边，我最想知道两件事。刚才它做了什么？现在又想做什么？我用 SwiftUI 写了客户端，接上自己部署的 Hermes Gateway，在 iPhone 上把这条流程走了一遍。',
      ],
    },
    {
      anchor: 5,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh03',
      heading: '允许一次，还是整个会话？',
      alt: 'Helmline 审批请求中的允许一次、本会话允许与拒绝选项',
      body: [
        '我把要执行的操作放在三个按钮上方。两个“允许”都得用面容 ID 或设备密码验证。如果操作有风险，又选了“本会话允许”，还得再确认一次。图里是演示请求。',
        '同一条请求，从对话里打开，或从审批收件箱里打开，验证步骤都一样。',
      ],
    },
    {
      anchor: 4,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh02',
      heading: '把执行步骤收起来，要查的时候多点一下',
      alt: 'Helmline 在完整回复上方显示执行摘要，画面使用虚构演示内容',
      body: [
        '智能体连着调用几次工具，手机上就看不见回答了。我在回答上方只留一段简短的进度摘要。想知道它查过什么，得多点一下展开。翻到以前的对话，也能照样查。',
      ],
    },
    {
      anchor: 6,
      type: 'image',
      image: 'helmlineArchitectureZh',
      heading: '手机断了线，电脑还在跑吗？',
      alt: 'iPhone 客户端连接用户控制的 Hermes Gateway，智能体执行、桌面工具、文件和模型留在主机',
      body: [
        '光看手机，判断不了。文件、工具和任务都在电脑上。手机重新连上后，Helmline 会向 Gateway 查进度。这样做也有个门槛，每个人都得先搭好自己的 Gateway。',
      ],
    },
    {
      anchor: 7,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh01',
      alt: 'Helmline 正式版会话列表与所属主机，画面使用虚构演示内容',
      heading: '换台电脑，上一台的请求怎么办？',
      body: [
        '我没把几台电脑的请求放进同一个收件箱。切换主机时，原来的列表会清空。凭据、任务和待发送的分享内容都跟着各自的 Gateway 走。要是应用无法确定一条分享该发给谁，就先留着。',
      ],
      detail: true,
    },
    {
      anchor: 8,
      type: 'text',
      heading: '从分享面板发过去的内容',
      body: [
        '链接、文字和图片先存进发件箱。录音有自己的收件箱，转写没结束也能先存好。点小组件或实时活动，可以回到对应任务。要授权，还是得进应用。',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'timeline',
      heading: '从瞥一眼到做决定',
      items: [
        {
          title: '查进度',
          description: '小组件能显示任务状态，无需打开会话。',
        },
        {
          title: '看过程',
          description: '进应用展开执行摘要，查看具体步骤。',
        },
        {
          title: '做决定',
          description: '核对主机和授权范围后，再决定是否放行。',
        },
      ],
      detail: true,
      body: [],
    },
    {
      anchor: 10,
      type: 'text',
      heading: '我把哪一版送上了 App Store',
      body: [
        '2026 年 9 月 10 日，Helmline 1.0（构建号 5）通过审核后发布。我在 iPhone 真机上走过流程。主应用、分享扩展、小组件和实时活动都有英文和简体中文版本。',
      ],
    },
    {
      anchor: 2,
      type: 'gallery',
      heading: '1.0 版的六张商店截图',
      images: [
        'helmlineStoreZh01',
        'helmlineStoreZh02',
        'helmlineStoreZh03',
        'helmlineStoreZh04',
        'helmlineStoreZh05',
        'helmlineStoreZh06',
      ],
      alt: 'Helmline 六张商店图：会话、实时执行、审批、快速记录、多个 Gateway 与系统状态',
      body: [
        '第三张是审批收件箱。翻到第五张，再看一眼当前连的是哪台电脑。图里的会话和笔记都是虚构的。',
      ],
      imageAlts: [
        '当前主机上的会话列表',
        '执行摘要和最终回复',
        '审批请求的两种授权范围与拒绝选项',
        '语音输入和分享内容',
        '切换不同的 Gateway',
        '实时活动和小组件显示任务状态',
      ],
    },
    {
      anchor: 9,
      type: 'timeline',
      heading: '从自己的工作习惯到提交审核',
      items: [
        {
          title: '接入主机',
          description: '任务在主机上运行，手机负责发送输入。',
        },
        {
          title: '开发',
          description: '把应用、分享扩展、小组件和实时活动接到同一任务。',
        },
        {
          title: '提交审核',
          description: '给应用与扩展签名，完成真机验证，准备中英文商店资料。',
        },
      ],
      detail: true,
      body: [],
    },
    {
      anchor: 11,
      type: 'text',
      heading: '1.0 版的使用条件和数据去向',
      body: [
        '1.0 版要求 iOS 17 或更高版本，以及使用者自行部署的兼容 Hermes Gateway。发布时应用免费，不需要 Helmline 账号，没有广告或应用内购买。模型服务商可能另行收费。',
        '内容会发往所选 Gateway，并可能交给相应的服务商处理。主机和网络访问由使用者管理。Helmline 是我的独立作品，与 Nous Research 没有官方隶属关系，也未获其背书。',
      ],
      detail: true,
    },
    {
      anchor: 12,
      type: 'text',
      heading: '为什么早期界面上写着另一个名字',
      body: [
        '开发阶段的名字叫 Hermes iOS Companion。下面的旧版设计使用模拟数据，展示当时设想的验证和状态提示。',
      ],
      detail: true,
    },
    {
      anchor: 13,
      type: 'gallery',
      heading: '开发阶段的设计图',
      images: [
        'helmlineHistoryCoreZh',
        'helmlineHistorySecurity',
        'helmlineHistorySystem',
        'helmlineHistoryArchitecture',
      ],
      imageAlts: [
        '历史设计板第 1 张：会话导航、收件箱、主机切换与分享',
        '历史设计板第 2 张：审批请求、授权边界与执行轨迹',
        '历史设计板第 3 张：模拟器中的 Widget、Live Activity、分享与文字选择',
        '历史设计板第 4 张：iPhone、私有网络、用户主机上的 Gateway 与桌面工具',
      ],
      body: [
        '第二张把审批请求和执行记录放在一起，验证面板用于开发演示。第四张里的私网是当时的一种连接方式。',
      ],
      detail: true,
    },
    {
      anchor: 14,
      type: 'gallery',
      portrait: true,
      heading: '早期的聊天、收件箱和审批界面',
      images: [
        'helmlineHistoryChat',
        'helmlineHistoryInbox',
        'helmlineHistoryTrace',
        'helmlineHistoryApproval',
      ],
      imageAlts: [
        '历史界面第 1 张：对话与执行活动',
        '历史界面第 2 张：待处理事项收件箱',
        '历史界面第 3 张：执行轨迹详情',
        '历史界面第 4 张：审批请求与权限范围',
      ],
      body: [
        '有了收件箱，就能集中处理待办，不必翻聊天记录。第四张可以和上面的发布版审批图对照。这里保留的是开发阶段的演示截图。',
      ],
      detail: true,
    },
    {
      anchor: 15,
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: '要是少点一下呢？',
      body: [
        '我还没有这一版的使用数据或可用性测试结果。再简化之前，我想先拿一条请求给人看，听听他能不能说清楚，点了以后，哪台电脑能做什么，能做多久。',
      ],
    },
  ],
};
