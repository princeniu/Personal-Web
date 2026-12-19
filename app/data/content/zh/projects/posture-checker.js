export const postureProject = {
  slug: 'posture-checker',
  title: 'Posture Checker',
  description:
    '我为蓝牙坐姿传感器设计并开发了手机应用。它每秒采样一次。你俯身拿个东西，屏幕上的读数会变，手机却不会急着提醒你。',
  roles: ['产品设计', '移动端开发'],
  caseFacts: [
    {
      label: '原型',
      value: 'iOS 和 Android · React Native',
    },
    {
      label: '我负责的部分',
      value: '蓝牙配对、实时反馈和提醒',
    },
  ],
  summary: {
    title: 'Posture Checker',
    description:
      '我把蓝牙坐姿传感器接到手机应用里。读数每秒更新，什么时候发提醒，还得看这个姿势持续了多久。',
    modelType: 'phone',
    modelAlt: 'Posture Checker 应用界面在手机上展示',
  },
  sections: [
    {
      type: 'hero-image',
      image: 'postureApp',
      alt: 'Posture Checker 首页的蓝牙连接状态和实时坐姿',
    },
    {
      type: 'text',
      heading: '手机可以留在桌上吗？',
      body: [
        '我一天大部分时间都坐在桌前。用手机传感器测坐姿，手机得贴在背上跟着动。换成摄像头，座位又受限。让小型穿戴设备来测，手机就能留在桌上。',
      ],
    },
    {
      type: 'text',
      heading: '什么时候值得打断我？',
      body: [
        '俯身拿东西和长时间弓着背，单看一次读数很难区分。我看过的坐姿应用里，有的稍微动一下就提醒，有的要到晚上才给一份总结。我希望随时都能看到当前坐姿，保持同一个不良姿势久了，手机再提醒。',
      ],
    },
    {
      type: 'timeline',
      heading: '从传感器到手机',
      body: [
        '原型用蓝牙把自制的 Arduino 传感器和 React Native 应用连起来。除了姿势变化，我还得考虑收不到读数时，应用该怎么处理。',
      ],
      items: [
        {
          title: '同类应用',
          description: '比较不同应用如何处理短暂的姿势变化。',
        },
        {
          title: '传感器',
          description: '穿戴设备通过低功耗蓝牙发送读数。',
        },
        {
          title: '数据流',
          description: '区分要实时显示和需要留在本地的数据。',
        },
        {
          title: '界面',
          description: '把当前坐姿、趋势和设置分成三页。',
        },
        {
          title: '连接',
          description: '实现选设备、配对和断线重连。',
        },
        {
          title: '提醒',
          description: '让使用者决定等多久才发提醒。',
        },
      ],
    },
    {
      type: 'image-text',
      image: 'postureArchitecture',
      light: true,
      heading: '一次读数有三个去处',
      alt: '坐姿读数经蓝牙传入手机，分给存储、图表和通知三个模块',
      body: [
        '沿着图里的蓝牙模块往下看，到数据处理这一步，我把读数分给了三个模块。图表立即更新，本地存储留下历史记录，通知模块则要判断这个姿势持续了多久。',
      ],
    },
    {
      type: 'image-text',
      image: 'postureActivity',
      heading: '手机找不到传感器怎么办？',
      alt: '蓝牙搜索失败时返回重试，成功时开始监测坐姿',
      body: [
        '流程图中间的“Device Found?”是个岔路口。找不到设备时，应用会提示重试或报错。我写了配对和断线重连逻辑，让监测能在恢复连接后继续。',
      ],
    },
    {
      type: 'text',
      heading: '为什么每秒采样一次？',
      body: [
        '我选了低功耗蓝牙，省去连接线，也能控制耗电。要判断的是一个姿势持续了几秒。采样再快，连一瞬间的小动作也会记下来。',
        '读数先保存在手机上，断网了也能看历史记录。原型用 Firebase 处理登录和同步。',
      ],
    },
    {
      type: 'image',
      image: 'postureWireframe',
      light: true,
      heading: '首页要留给什么？',
      alt: '实时坐姿、每日统计和设置的线框图',
      body: [
        '我把首页最大的一块地方留给当前坐姿。每日目标和趋势放在统计页，设备信息和通知放进设置。',
      ],
    },
    {
      type: 'image',
      image: 'posturePrototype',
      dark: true,
      heading: '读数还在更新吗？',
      alt: '首页的连接状态和实时坐姿，旁边是统计页与设置页',
      body: ['我把连接状态放在坐姿图上方。先看设备有没有连上，再看传感器测到了什么。'],
    },
    {
      type: 'comparison-columns',
      image: 'postureFinalApp',
      light: true,
      heading: '读数可以变，提醒可以等',
      alt: '六张应用实图展示配对、实时坐姿、历史记录及通知设置',
      body: [
        '看第一排，从左到右是配对前、选择设备和收到第一笔读数的画面。坐姿每秒更新。',
        '等多久再提醒，由使用者自己设。如果我俯身拿完东西就坐直了，手机会保持安静。弓着背一直没动，超过设定的时间，才会收到提醒。',
      ],
    },
    {
      type: 'metrics',
      heading: '原型做到了什么',
      body: ['下面的数字记录了原型已经实现的功能。'],
      metrics: [
        {
          value: '2',
          label: '个原型平台（iOS 和 Android）',
        },
        {
          value: '1',
          label: '集成定制 BLE 坐姿传感器',
        },
        {
          value: '5+',
          label: '核心界面（状态、目标、趋势、历史、设置）',
        },
        {
          value: '1 Hz',
          label: '坐姿采样频率',
        },
      ],
      evidence: [
        {
          label: '蓝牙连接',
          value: '我实现了设备配对，也处理了实时传输中断后的重连。',
        },
        {
          label: '提醒时机',
          value: '不良坐姿持续多久才提醒，由使用者设定。',
        },
        {
          label: '历史记录',
          value: '图表展示坐直和弓背各占多长时间，以及当天的目标进度。',
        },
      ],
    },
    {
      type: 'outcome',
      image: 'postureTeam',
      heading: '用上整整一天，还想知道什么？',
      body: [
        '这版原型能按设定的时长发提醒。真用上一整天，人们会在什么时候觉得提醒有用，又会在什么时候关掉它？过几天还愿不愿意用？这些问题还得靠持续试用来回答。',
      ],
    },
  ],
};
