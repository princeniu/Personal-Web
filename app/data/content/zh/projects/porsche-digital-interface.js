export const porscheProject = {
  slug: 'porsche-digital-interface',
  title: 'Porsche Digital Interface',
  description:
    '司机说出目的地后，车机在等确认，还是已经开始导航？我把两种状态画进交互流程，也写清了指令失败时界面该给出什么反馈。',
  roles: ['UX Research', 'UX Design', 'UI Design', 'Product Design', 'Prototyping'],
  opening: {
    focus: { x: 0.58, y: 0.2 },
    context: '保时捷亚太 · 2024 年 UX/UI 设计实习',
    section: 8,
    slide: 1,
    jump: 3,
    action: '对照两条车机提示',
    caption: '原型在地图上方请司机确认目的地。等待确认时，地图仍然可见。',
  },
  summary: {
    title: 'Porsche Digital Interface',
    description:
      '司机说出目的地，车机应该怎么确认？我梳理了语音和触控两条导航路径，把每一步的反馈写进交给工程团队的组件规范。',
    ctaLabel: '查看车机设计',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 3,
      type: 'comparison',
      heading: '司机还需要操作吗？',
      body: [
        '这两张图对应导航流程里的两个状态。一张告诉司机车机已经执行，另一张还需要司机做决定。',
      ],
      images: ['porscheWireframeNavigation', 'porschePrototype'],
      imageAlts: ['导航线框图提示已经开始导航', '地图上方等待确认目的地的导航原型'],
      views: [
        {
          crop: {
            x: 360,
            y: 0,
            width: 700,
            height: 280,
          },
          caption: '“已为您导航至[目的地]”。线框图告诉司机，导航已经开始。',
        },
        {
          crop: {
            x: 310,
            y: 12,
            width: 600,
            height: 240,
          },
          caption: '“请确认导航至[目的地]”。原型里还有一个“确认”按钮，等司机作答。',
        },
      ],
    },
    {
      anchor: 2,
      type: 'text',
      heading: '我在车机项目里做了什么',
      body: [
        '在保时捷亚太实习时，我和设计师、工程师一起做 Taycan 车机的交互原型。我用 Figma 画界面，写组件规范，再向团队演示语音和触控两条导航路径。',
      ],
    },
    {
      anchor: 5,
      focus: { x: 0.744, y: 0.389 },
      type: 'image',
      image: 'porscheFlowchart',
      light: true,
      heading: '车机没听清时，接下来怎么办？',
      alt: '语音交互流程图，右上角的红色分支标出导航指令、系统反馈和出错后的处理',
      body: [
        '看图右上角的红色分支。司机可能怎么说，车机怎么回应，没听懂时怎样重试，我都把它们画在同一条路径上。这样和工程师讨论时，可以逐步检查失败后能从哪里继续。',
      ],
    },
    {
      anchor: 6,
      type: 'text',
      heading: '语音和触控之间怎么切换',
      body: [
        '建议要能关掉。车机认出目的地后，还得让司机知道要不要确认。我在规范里说明，从语音切到触控时，哪些反馈应该继续留在屏幕上。',
      ],
    },
    {
      anchor: 8,
      type: 'gallery',
      heading: '菜单与目的地确认原型',
      images: ['porscheHome', 'porschePrototype'],
      body: [
        '从应用网格切换到地图，快捷栏仍在左边。确认目的地的提示浮在地图上方，不必换一个页面。',
      ],
      imageAlts: [
        '车载应用网格，左侧有常用快捷键',
        '地图上显示“请确认导航至[目的地]”和“确认”按钮',
      ],
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: '主菜单和地图的线框图',
      images: ['porscheWireframeMain', 'porscheWireframeNavigation'],
      body: [
        '我比较了带常用快捷键的网格菜单和把控件放在边上的地图。常用操作离主界面越近，留给次要操作的空间就越少。',
      ],
      detail: true,
      imageAlts: ['带快捷栏和语音指令栏的应用网格', '地图上方显示导航状态的线框图'],
    },
    {
      anchor: 1,
      type: 'image',
      image: 'porscheHome',
      reveal: true,
      alt: 'Porsche Digital Interface 主屏幕',
      heading: '完整的车机首页',
      body: ['司机可以从网格里选择下一项任务，常用控件单独放在左侧。'],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: '从检查已有流程到写规范',
      items: [
        {
          title: '检查现状',
          description: '看已有流程、其他车机方案和驾驶分心相关指南。',
        },
        {
          title: '梳理路径',
          description: '把导航、巡航、车道保持和泊车辅助画成流程图，也画出重试路径。',
        },
        {
          title: '做原型',
          description: '比较菜单密度、控件位置和语音指令后的反馈。',
        },
        {
          title: '交给工程团队',
          description: '写下组件状态和动效，再和工程师一起核对实现。',
        },
      ],
      detail: true,
    },
    {
      anchor: 9,
      type: 'text',
      heading: '交付规范之后，又改了什么',
      body: [
        '我和工程师一起调整了组件复用方式，把几段重复的过渡合到一起，也改了动效时长和素材大小。这几件事是同时做的，不能把加载时间的变化单独归到其中一项。',
      ],
    },
    {
      anchor: 10,
      type: 'metrics',
      heading: '我交付的内容和团队记录的结果',
      metrics: [
        {
          value: '4',
          label: '套交互流程',
        },
        {
          value: '12+',
          label: '份高保真组件规范',
        },
      ],
      evidence: [
        {
          label: '我的部分',
          value: '我写了组件在不同状态下的表现，也向设计和工程团队讲解了各条路径。',
        },
        {
          label: '团队记录',
          value:
            '这轮迭代中，团队记录到界面加载时间缩短了 30%。现有资料没有计时方法和基准值，也无法据此判断驾驶分心程度、安全性或量产情况。',
        },
      ],
    },
    {
      anchor: 11,
      type: 'outcome',
      image: 'porscheOutcome',
      heading: '我后来会多问一句',
      body: [
        '看一条提示时，我会先问，读到这里，使用者以为哪一步已经完成了？在这套导航流程里，换一个动词，司机接下来要不要操作就变了。',
      ],
    },
  ],
};
