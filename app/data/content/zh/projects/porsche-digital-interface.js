export const porscheProject = {
  slug: 'porsche-digital-interface',
  title: 'Porsche Digital Interface',
  description:
    '司机说出目的地后，车机在等确认，还是已经开始导航？我把两种状态画进交互流程，也写清了指令失败时界面该给出什么反馈。',
  roles: ['UX Research', 'UX Design', 'UI Design', 'Product Design', 'Prototyping'],
  opening: {
    focus: {
      x: 0.58,
      y: 0.2,
    },
    context: '保时捷亚太 · 2024 年 UX/UI 设计实习',
    section: 8,
    slide: 1,
    jump: 3,
    action: '对照两条车机提示',
    caption: '地图上的目的地需要司机确认。',
  },
  summary: {
    title: 'Porsche Digital Interface',
    description:
      '司机说了目的地，车机该开始导航，还是再问一句？我把不同的反馈和重试方式写进了交互规范。',
    ctaLabel: '查看车机设计',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 3,
      type: 'comparison',
      heading: '“已为您导航”和“请确认导航”',
      body: [
        '看到“已为您导航”，司机就可以等下一条路线指引。换成“请确认导航”，轮到车机等司机答复了。我把确认按钮放在目的地下方，这样司机做决定时还能看见地图。',
        '线框图和地图原型各画了流程中的一个状态。',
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
      heading: '我在车机团队的工作',
      body: [
        '我在保时捷亚太实习时，和设计师、工程师一起为 Taycan 级别的座舱做保时捷通讯管理系统（PCM）的交互设计。我用 Figma 做原型，写组件规范，带着团队分别用语音和触控走了一遍导航流程。',
      ],
    },
    {
      anchor: 5,
      focus: {
        x: 0.744,
        y: 0.389,
      },
      type: 'image',
      image: 'porscheFlowchart',
      light: true,
      heading: '没听清，走右上角那条红线',
      alt: '语音交互流程图，右上角的红色分支标出导航指令、系统反馈和出错后的处理',
      body: [
        '右上角那条红线通向重试。交给工程师的流程图里，我把司机可能说的话、车机的答复和下一步能做的事连了起来。这样，一条指令没被听懂，工程师也能顺着线找到界面该怎么接。',
      ],
    },
    {
      anchor: 6,
      type: 'text',
      heading: '说到一半，改用手点',
      body: [
        '司机可以把建议关掉，也可以直接点屏幕确认目的地。我逐条写清，换成触控之后，刚才那条语音指令的哪些反馈还得留在屏幕上。',
      ],
    },
    {
      anchor: 8,
      type: 'gallery',
      heading: '从菜单切到地图，左边那一栏还在',
      images: ['porscheHome', 'porschePrototype'],
      body: [
        '对照两张原型图看，应用网格换成了地图，常用的快捷入口还在左边。目的地确认框叠在地图中间，司机还能看见附近的道路。',
      ],
      imageAlts: [
        '车载应用网格，左侧有常用快捷键',
        '地图上显示“请确认导航至[目的地]”和“确认”按钮',
      ],
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: '把常用操作放在外面，要让出多少空间？',
      images: ['porscheWireframeMain', 'porscheWireframeNavigation'],
      body: [
        '我在网格旁边留了一列快捷入口，又把地图控件排到边缘。常用操作随手就能点，留给次要操作的位置也少了。',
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
      heading: '主菜单全貌',
      body: ['从网格里开始一项新任务。常用操作单独留在左边。'],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: '四套流程是怎么交接的',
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
      body: [],
    },
    {
      anchor: 9,
      type: 'text',
      heading: '交付后，我和工程师还调了什么？',
      body: [
        '我和工程师一起复用了已有组件，合并重复的过渡，调整动效时长和资源大小。这几处是一起改的，很难单独算出哪一处省了多少加载时间。',
      ],
    },
    {
      anchor: 10,
      type: 'metrics',
      heading: '我交付的流程和规范',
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
          label: '我的工作',
          value: '我整理了各个交互状态，向设计和工程团队演示流程。',
        },
        {
          label: '团队记录',
          value:
            '团队记录的界面加载时间缩短了 30%。我没有当时的计时方法和基线，无法据此判断司机分心程度、安全性或量产情况。',
        },
      ],
      body: [],
    },
    {
      anchor: 11,
      type: 'outcome',
      image: 'porscheOutcome',
      heading: '一个动词的分量',
      body: [
        '后来再看车机里的提示，我会多问一句，司机读完以后，觉得哪件事已经办完了？如果他以为导航已经开始，车机却还在等答复，提示和按钮就得一起改。',
      ],
    },
  ],
};
