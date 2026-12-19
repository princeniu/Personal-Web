export const littleLemonProject = {
  slug: 'little-lemon',
  title: 'Little Lemon Restaurant',
  description:
    '这是我在 Google UX 设计证书课程里做的结课原型。我把人数和日期放在餐厅详情页，选好餐厅就能查有没有空位。',
  roles: ['用户研究', 'UX 设计', '界面设计', '响应式设计'],
  summary: {
    title: 'Little Lemon',
    description:
      '这是 Google UX 设计证书课程的结课原型。我观察了参与者怎么找菜品、预订座位和查看订单。',
    modelType: 'phone',
    modelAlt: '手机上展示的 Little Lemon 餐厅 App 页面',
    quickFacts: [
      {
        label: '角色',
        value: 'UX Designer',
      },
      {
        label: '方法',
        value: '用户研究、可用性测试、响应式设计',
      },
      {
        label: '工具',
        value: 'Figma',
      },
      {
        label: '结果',
        value: 'Google UX Design Certificate capstone case study',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'littleLemonHero',
      alt: 'Little Lemon 的餐厅列表，可以按人数、日期、时间和地点筛选',
    },
    {
      type: 'text',
      heading: '从一家社区餐厅出发',
      body: [
        '课程给的题目是为一家社区里的地中海餐厅做设计。我从顾客怎样比较几家餐厅开始，一直做到选定餐厅、预订座位。这里展示的是手机原型。',
      ],
    },
    {
      type: 'text',
      heading: '手机上要给什么留位置？',
      body: [
        '顾客想看看菜品和用餐环境，也要找菜单、订座和下单。手机屏幕小，我得决定哪些操作值得排在照片前面。',
      ],
    },
    {
      type: 'timeline',
      heading: '从访谈到原型',
      body: [
        '我从访谈开始，画草图，再用 Figma 做成可以操作的原型。测试时遇到让人犹豫的地方，我就回去改设计。',
      ],
      items: [
        {
          title: '访谈',
          description: '了解订位前后和操作过程中，顾客分别需要哪些信息。',
        },
        {
          title: '梳理过程',
          description: '分别画出初次到访和再次光顾的步骤。',
        },
        {
          title: '草图',
          description: '比较菜单、订位和下单入口的几种排法。',
        },
        {
          title: '原型',
          description: '在 Figma 里做出订位和确认流程。',
        },
        {
          title: '测试',
          description: '观察参与者操作，再回头改菜单和预订步骤。',
        },
      ],
    },
    {
      type: 'text',
      heading: '订位前，人们想先知道什么？',
      body: [
        '做访谈、看其他订位应用时，我关心的是顾客下决定前需要的信息。看菜单要不要横着拖？能不能很快知道那天有没有适合这一桌人数的空位？',
        '我把筛选条件放在餐厅照片上方。点进详情，人数、日期和时间仍然可以改。',
      ],
    },
    {
      type: 'gallery',
      heading: '选好餐厅，查一查还有没有位子',
      images: ['littleLemonHero', 'littleLemonDetails'],
      imageAlts: [
        '可以按人数、日期、时间和地点筛选的餐厅列表',
        '餐厅详情页的人数选择、日期、时间和空位查询按钮',
      ],
      body: [
        '第一张图里，顾客能按人数、日期、时间或地点筛选餐厅。第二张是餐厅详情，可以改人数和时间，再查有没有空位。图里还没到确认预订这一步。',
      ],
    },
    {
      type: 'text',
      heading: '到底订好了没有？',
      body: [
        '我请参与者找一道菜、订桌，再看一遍订单，留意他们在哪里停下来，什么时候又退回上一页。',
        '我改了订位过程中的进度提示，让手机上的菜单分类更容易辨认。确认页也得让人一眼看出已经订好了。',
      ],
    },
    {
      type: 'text',
      heading: '在不同屏幕上找同一个入口',
      body: [
        '选颜色的同时，我也定了字号、对比度、键盘焦点样式和点击区域的大小。换到大屏幕，照片能放得更大，主要操作的顺序保持不变。',
      ],
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: '下一步想验证什么？',
      body: [
        '图里的“View Full Availability”只负责查询时段。顾客能不能分清“我选了一个时间”和“餐厅确认留了位子”？这是我接下来想再测的地方。这里的截图只展示了前一段流程。',
      ],
    },
  ],
};
