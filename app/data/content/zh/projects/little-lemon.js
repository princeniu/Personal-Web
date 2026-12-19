export const littleLemonProject = {
  slug: 'little-lemon',
  title: 'Little Lemon Restaurant',
  description:
    '这是我在 Google UX 设计证书课程里做的结课原型。我把人数和日期放在餐厅详情页，选好餐厅就能查有没有空位。',
  roles: ['用户研究', 'UX 设计', '界面设计', '响应式设计'],
  summary: {
    title: 'Little Lemon',
    description:
      '一家餐厅看着不错，今天晚上还有四个人的位子吗？我把人数和时间留在详情页，方便随时改。',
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
      anchor: 1,
    },
    {
      type: 'gallery',
      heading: '查得到空位，桌子就订好了吗？',
      images: ['littleLemonHero', 'littleLemonDetails'],
      imageAlts: [
        '可以按人数、日期、时间和地点筛选的餐厅列表',
        '餐厅详情页的人数选择、日期、时间和空位查询按钮',
      ],
      body: [
        '第一张图里，人数、日期、时间和地点都可以筛选。选中餐厅以后，临时多来一个人，也可以留在第二张图的详情页里改。',
        '在餐厅详情页改完人数和时间，点下方的“View Full Availability”，查的是还有哪些时段能订。到这一步，餐厅还没给你留桌。',
      ],
      anchor: 6,
    },
    {
      type: 'text',
      heading: '先放照片，还是先放筛选条件？',
      body: [
        '做访谈、看其他订位产品时，我想弄清楚，大家选餐厅以前要先知道什么。手机上能不能看清菜单？这家店到了那个时间，坐不坐得下这么多人？我把筛选条件排在照片前面，点进详情页以后，也让人数、日期和时间留在手边。',
      ],
      anchor: 5,
    },
    {
      type: 'text',
      heading: '我在测试里留意哪些停顿？',
      body: [
        '我请参与者找一道菜、订一桌，再核对订单。我留意他们在哪一步停下来，又在哪一步退回上一页。之后我改了订位过程里的进度提示，也让手机上的菜单分类更显眼。',
      ],
      anchor: 7,
    },
    {
      type: 'text',
      heading: '为什么图里的店叫 American Prime？',
      body: [
        'Little Lemon 是课程项目名，题目是为一家社区地中海餐厅设计体验。图里的 American Prime 是我在手机原型里用的示例餐厅。',
      ],
      anchor: 2,
      detail: true,
    },
    {
      type: 'text',
      heading: '留点地方看看菜',
      body: [
        '选餐厅时，我也想看看菜和店里的样子。手机上要给照片留地方，找菜单、订位和点餐的入口也得够得着。',
      ],
      anchor: 3,
      detail: true,
    },
    {
      type: 'text',
      heading: '换到电脑上',
      body: [
        '桌面上有更大的地方放图，主要操作的先后顺序没变。我也为字号、对比度、键盘焦点和点按区域写了规范。',
      ],
      anchor: 8,
      detail: true,
    },
    {
      type: 'timeline',
      heading: '从访谈到 Figma 原型',
      body: [],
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
      anchor: 4,
      detail: true,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: '下一轮，我会在哪一步停下来问？',
      body: [
        '下次测试，等对方选完时间，我想问一句，能跟朋友说位子已经订好了吗？这两张图只到查询空位。要知道确认提示够不够清楚，还得接着往下测。',
      ],
      anchor: 9,
    },
  ],
};
