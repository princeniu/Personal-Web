export const etongueProject = {
  slug: 'etongue-sensory-platform',
  title: 'E-Tongue Sensory Decision Support Platform',
  description:
    '我在团队里参与用户研究和界面设计，把电子舌读数与人的品尝结果放在一起比较。3 位评审员试填问卷时，我们发现不同问题里的评分尺度不一致。',
  roles: [
    'UX Researcher + UI Designer',
    'Human Factor Product Design',
    '决策支持 UX',
    '原型设计',
    '可用性测试',
  ],
  opening: {
    focus: { x: 0.66, y: 0.38 },
    context: '课程团队项目 · 研究原型',
    section: 9,
    slide: 1,
    jump: 12,
    action: '评审员实际测试了什么',
    caption:
      '图里是食品研发人员的界面，分数、建议和节省金额都是示例。我们实际测试的是评审员问卷。',
  },
  summary: {
    title: 'E-Tongue Sensory Platform',
    description:
      '我参与设计了问卷和分析两套界面。3 位评审员试填问卷，帮我们发现了量表不一致的问题。',
    ctaLabel: '查看研究过程',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: '同一份评分，两种任务',
      body: [
        '评审员得用一致的尺度描述味道。研发人员想知道，人尝出来的结果和仪器测出来的结果哪里不同。我和团队把这两种任务拆成了两套界面。',
      ],
    },
    {
      anchor: 7,
      type: 'video',
      loop: true,
      image: 'etongueEarlyPrototype',
      heading: '早期原型演示',
      alt: '早期 E-Tongue 感官平台原型的视频演示',
      caption: '这段 34 秒的无声演示依次展示角色选择、样品、品尝问卷和一条示例建议。',
    },
    {
      anchor: 12,
      type: 'metrics',
      heading: '3 位评审员实际试了什么',
      body: [
        '团队观察了评审员完成 3 项问卷任务的过程，请他们边填边说出想法。遇到陌生词时，题目里的解释能帮上忙。但有些题目的量表前后不一致，描述情绪的选项也容易混淆。',
        '我们把统一量表、改清选项和显示填写进度列为接下来要改的地方。手头没有修改后的复测数据，也没有验证研发端的推荐结果。',
      ],
      metrics: [
        {
          value: '3',
          label: '参与测试的评审员',
        },
        {
          value: '19–60',
          label: '参与者年龄范围',
        },
        {
          value: '3',
          label: '观察的核心问卷任务',
        },
      ],
      evidence: [
        {
          label: '术语支持',
          value: '参与者认为流程内定义很有帮助，尤其是在感官术语陌生或技术性较强时。',
        },
        {
          label: '量表清晰度',
          value: '不一致的评分格式和不清晰的情绪反应标签造成困惑，并成为迭代重点。',
        },
        {
          label: '工作流预期',
          value: '测试暴露出用户期待更清晰起始状态、更强进度提示和更一致交互模式的地方。',
        },
      ],
    },
    {
      anchor: 2,
      type: 'text',
      heading: '课程任务',
      body: [
        '在人因产品设计课上，我们研究食品研发人员怎样结合仪器读数和经过部分训练的评审员反馈，比较不同样品。',
      ],
      detail: true,
    },
    {
      anchor: 3,
      type: 'image-text',
      image: 'etongueDeviceContext',
      heading: '仪器测量的是什么',
      alt: '作为领域参考的商用 E-Tongue 味觉感测仪器',
      body: [
        '电子舌用探针测量处理过的样品。原型把测试条件和读数放在一起，方便读者判断两次测量能不能直接比较。',
      ],
      detail: true,
    },
    {
      anchor: 6,
      type: 'timeline',
      heading: '我们怎么决定做哪一部分',
      items: [
        {
          title: '梳理过程',
          description: '从样品制备一直跟到产品决策。',
        },
        {
          title: '比较方案',
          description: '比较看板、样品对照工具和带建议的工作流程。',
        },
        {
          title: '区分使用者',
          description: '给品尝者和研发人员安排不同的入口。',
        },
        {
          title: '观察填写',
          description: '看评审员填问卷时在哪些地方犯了难。',
        },
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'text',
      heading: '人和仪器的结果不一致时',
      body: [
        '在研发端，两种来源的结果并排显示。看到调整配方的建议，研发人员可以先查是哪几项指标促成了这条建议。',
      ],
    },
    {
      anchor: 9,
      type: 'gallery',
      heading: '从味觉图谱到修改建议',
      images: ['etongueTasteProfile', 'etongueIssfScore'],
      body: [
        '第一张图保留仪器输出的九个维度和测试条件。第二张给出修改建议，也可以对照仪器和评审员的结果。置信度、风险和节省金额都是示例。',
      ],
      imageAlts: [
        '九轴味觉图谱和仪器测量条件',
        '“调整”建议示例，旁边可以比较仪器和评审员的感官数据',
      ],
    },
    {
      anchor: 8,
      type: 'text',
      heading: '一份评分里有什么',
      body: [
        '评审员要选择属性，评价味道的强弱、喜好程度和感受。研发人员可以把这些回答和同一样品的仪器读数对照起来。',
      ],
      detail: true,
    },
    {
      anchor: 5,
      type: 'image',
      image: 'etongueIssfDashboard',
      heading: '怎样读这张看板',
      alt: 'ISSF Dashboard 概念界面，展示 E-Tongue + 半训练评审混合方法与示意性的置信度状态栏',
      body: [
        '每份样品先显示喜好评分，往下可以看评审员选了哪些属性、强度如何、有什么感受。图里的准确率和相关性是为了演示排版放进去的，问卷测试没有测这两个指标。',
      ],
      detail: true,
    },
    {
      anchor: 10,
      type: 'gallery',
      heading: '研究原型的四个界面',
      images: [
        'etonguePrototypeMachineTesting',
        'etonguePrototypeAnalyzeResults',
        'etonguePrototypeFinalDecision',
        'etonguePrototypeConfigureProducts',
      ],
      body: ['测量和分析页之后是建议页。样品和评审员名单可以单独配置。各页数字均为演示数据。'],
      imageAlts: [
        '配置仪器测试',
        '对照仪器和评审员的结果',
        '概念建议与依据',
        '配置产品和评审场次',
      ],
    },
    {
      anchor: 11,
      type: 'image-text',
      image: 'etongueSensorCloseup',
      heading: '为什么要保留测试条件',
      alt: 'E-Tongue 传感器探针特写，用作感测工作流设计语境',
      body: ['样品制备、校准和重复测量都会影响读数的解释。图里的探针是做界面时参考的设备。'],
      detail: true,
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'etongueSensorCloseup',
      heading: '这次测试能回答什么',
      body: [
        '问卷测试给了我们修改量表的理由。至于比较界面能不能帮助研发人员做决定，还需要请真正做这项工作的人来试。',
      ],
    },
  ],
};
