export const etongueProject = {
  slug: 'etongue-sensory-platform',
  title: 'E-Tongue Sensory Decision Support Platform',
  description:
    '我参与设计了一份品尝问卷和一套研发看板，把人的品尝结果和电子舌的读数放在一起。3 位评审员试填问卷时，我们发现有些题的评分尺度前后不一致。',
  roles: [
    'UX Researcher + UI Designer',
    'Human Factor Product Design',
    '决策支持 UX',
    '原型设计',
    '可用性测试',
  ],
  opening: {
    focus: {
      x: 0.66,
      y: 0.38,
    },
    context: '课程团队项目 · 研究原型',
    section: 9,
    slide: 1,
    jump: 12,
    action: '评审员实际测试了什么',
    caption:
      '这是研发看板，60 分、配方建议和节省金额都是示例。我们请评审员测试的是另一端的品尝问卷。',
  },
  summary: {
    title: 'E-Tongue Sensory Platform',
    description:
      '我参与设计了品尝问卷和研发看板。3 位评审员试填后，我们发现，换一道题，评分尺度也可能跟着变。',
    ctaLabel: '查看研究过程',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 1,
      type: 'text',
      heading: '一口尝下来，怎么记？',
      body: [
        '觉得甜，和喜欢这个甜度，是两件事。评审员要分别记录味道有多强、自己有多喜欢。食品研发人员拿到这些回答，还要看同一样品的仪器读数。我和团队给这两种任务各做了一个界面。',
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
      heading: '问卷里的尺度变了',
      body: [
        '团队请评审员边填边说出自己的想法。遇到陌生的感官术语，题目旁边的解释帮上了忙。麻烦出在换题的时候，前一题熟悉的打分方式，下一题不一定适用。',
      ],
      metrics: [
        {
          value: '3',
          label: '参与试填的评审员',
        },
        {
          value: '19–60',
          label: '参与者年龄',
        },
        {
          value: '3',
          label: '问卷任务',
        },
      ],
      evidence: [
        {
          label: '量表',
          value: '有些题目用了不同的评分尺度，评审员得重新判断怎么打分。',
        },
        {
          label: '选项',
          value: '描述品尝感受的几个情绪选项很难区分。',
        },
        {
          label: '进度',
          value: '评审员需要更清楚的起点，也想知道已经填到哪一步。',
        },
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
      anchor: 2,
      type: 'text',
      heading: '课程任务',
      body: [
        '在人因产品设计课上，我们研究食品研发人员怎样结合仪器读数和经过部分训练的评审员反馈，比较不同样品。',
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
      heading: '一条配方建议，依据在哪里？',
      body: [
        '在研发看板里，我们把建议、样品信息和测量结果放在一起。看到一条调整配方的建议，研发人员还能往下看，判断哪些数据值得再查。',
      ],
    },
    {
      anchor: 9,
      type: 'gallery',
      heading: '两列条形图，测的是两件事',
      images: ['etongueTasteProfile', 'etongueIssfScore'],
      body: [
        '第一张图保留了仪器的九个测量维度和测试条件。翻到第二张，紫色一列是电子舌测到的酸味、苦味等，蓝色一列是评审员给口感打的分，比如有多顺滑。两列不能逐行比高低。',
        '60 分、调整建议、置信度、风险和节省金额都是演示用的。',
      ],
      imageAlts: [
        '九轴味觉图谱和仪器测量条件',
        '食品研发看板示例，紫色为电子舌味觉数据，蓝色为评审员的质地评分',
      ],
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
      anchor: 11,
      type: 'image-text',
      image: 'etongueSensorCloseup',
      heading: '为什么要保留测试条件',
      alt: 'E-Tongue 传感器探针特写，用作感测工作流设计语境',
      body: [
        '样品制备、校准和重复测量都会影响读数的解释。图里的探针是做界面时参考的设备。',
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
      body: [
        '测量和分析页之后是建议页。样品和评审员名单可以单独配置。各页数字均为演示数据。',
      ],
      imageAlts: [
        '配置仪器测试',
        '对照仪器和评审员的结果',
        '概念建议与依据',
        '配置产品和评审场次',
      ],
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'etongueSensorCloseup',
      heading: '问卷试过了，研发看板呢？',
      body: [
        '3 位评审员试填后，我们把统一量表、改清选项和显示填写进度列为下一步。改完效果如何，还没有复测数据。',
        '至于看完这张图要不要改配方，得请做食品研发的人拿着样品和数据来试。',
      ],
    },
  ],
};
