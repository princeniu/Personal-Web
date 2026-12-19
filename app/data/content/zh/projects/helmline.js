export const helmlineProject = {
  slug: 'helmline',
  title: 'Helmline',
  description:
    '我独立设计、开发了 Helmline，用 iPhone 管理电脑上的 AI 智能体。手机上点错一下，智能体就可能获准在电脑上执行操作。所以我让拒绝只需点一下，授权则要先验证身份。',
  roles: ['独立产品设计', '人因与交互设计', 'SwiftUI 开发', 'App Store 发布'],
  opening: {
    focus: { x: 0.5, y: 0.35 },
    shareSection: 6,
    context: '独立设计开发 · 2026 年发布于 App Store',
    section: 5,
    action: '为什么授权要多一步',
    caption:
      '“拒绝”只需点一下。“允许一次”和“本会话允许”都要用面容 ID 或设备密码验证。图中是演示请求。',
  },
  summary: {
    title: 'Helmline',
    description:
      '我做了一个管理 AI 智能体的 iPhone 应用。拒绝请求点一下就行，授权则要用面容 ID 或设备密码验证。',
    ctaLabel: '查看 Helmline 案例',
    modelType: 'phone',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: '离开电脑后，我想知道什么',
      body: [
        '最初是我自己有这个需要。人出门了，电脑上的任务停下来等我授权。我得先看清它已经做了什么，接下来还想做什么。我用 SwiftUI 写了客户端，接入自己部署的 Hermes Gateway，再用 iPhone 真机验证。',
      ],
    },
    {
      anchor: 5,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh03',
      heading: '点错“拒绝”和点错“允许”，后果不同',
      alt: 'Helmline 审批请求中的允许一次、本会话允许与拒绝选项',
      body: [
        '拒绝之后，智能体拿不到权限。误点允许，它就可能在主机上执行操作。我把操作内容和三个选项放在一起，让人先看清要做什么，再决定只允许这一次，还是整个会话都允许。',
        '聊天和审批收件箱共用同一套检查。两种授权都需要面容 ID 或设备密码。如果操作有危险，又选了整个会话都允许，还要再确认一次。拒绝可以直接完成。',
      ],
    },
    {
      anchor: 4,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh02',
      heading: '想看执行细节，得多点一下',
      alt: 'Helmline 在完整回复上方显示执行摘要，画面使用虚构演示内容',
      body: [
        '在手机上，几次工具调用就可能把答案挤出屏幕。我在回复上方放了一行执行摘要，把每一步收在里面。',
        '代价是核对结果时得多点一下。回看以前的任务也可以展开摘要，查清答案是怎么来的。',
      ],
    },
    {
      anchor: 6,
      type: 'image',
      image: 'helmlineArchitectureZh',
      heading: '任务留在原来的电脑上',
      alt: 'iPhone 客户端连接用户控制的 Hermes Gateway，智能体执行、桌面工具、文件和模型留在主机',
      body: [
        '文件、工具和长任务都留在主机上。手机断线时，任务可能还在跑。重连后，应用要向 Gateway 核对进度。这样做有个门槛，使用者得自己部署兼容的 Gateway。',
      ],
    },
    {
      anchor: 7,
      type: 'image-text',
      portrait: true,
      image: 'helmlineScreenZh01',
      alt: 'Helmline 正式版会话列表与所属主机，画面使用虚构演示内容',
      heading: '任务没结束就切换主机，会怎样？',
      body: [
        '我给每个 Gateway 分配独立标识，凭据、运行记录和待发送的分享都跟着这个标识走。切换主机时，应用会清掉上一台的临时状态。分享队列里有一条找不到明确去向，应用就不会换台机器重发。',
        '这样就没法把几台主机的请求混在一个收件箱里看。好处是审批时还能分清，请求到底来自哪台机器。',
      ],
      detail: true,
    },
    {
      anchor: 8,
      type: 'text',
      heading: '从 iOS 分享面板发到哪台主机',
      body: [
        '我先把链接、文字和图片存入待发队列，录音则单独保存。录音存好了，转写可能还没开始。小组件和实时活动能带我回到这次任务，授权仍要进应用完成。',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'timeline',
      heading: '瞥一眼进度，能做哪些事？',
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
    },
    {
      anchor: 10,
      type: 'text',
      heading: '2026 年 9 月 10 日发布的版本',
      body: [
        '我在 iPhone 真机上做了测试。通过审核后，我在 App Store 发布了 1.0 版（构建号 5）。这一版有 SwiftUI 应用、分享扩展、小组件和实时活动，支持英语和简体中文。',
        '这个版本有多少人在用，大家操作时能不能选对授权范围，我还没有足够的数据来判断。',
      ],
    },
    {
      anchor: 2,
      type: 'gallery',
      heading: '1.0 版的六张商店图',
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
        '第三张是审批收件箱，第五张能看到切换主机的入口。六张截图里的会话和笔记都用演示内容。',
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
      heading: '从个人用法到提交审核',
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
      heading: '接下来我想验证的一件事',
      body: [
        '如果只看一条待审批请求，使用者能说清是哪台电脑会执行、权限会持续多久吗？在进一步简化授权之前，我想先验证这一点。',
      ],
    },
  ],
};
