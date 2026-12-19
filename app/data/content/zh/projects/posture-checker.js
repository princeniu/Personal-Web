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
      '手机每秒收到一次坐姿读数。该等多久再打断你？我把提醒延迟做成了可调的设置。',
    modelType: 'phone',
    modelAlt: 'Posture Checker 应用界面在手机上展示',
  },
  sections: [
    {
      type: 'hero-image',
      image: 'postureApp',
      alt: 'Posture Checker 首页的蓝牙连接状态和实时坐姿',
      anchor: 1,
    },
    {
      type: 'text',
      heading: '手机还是放在桌上方便',
      body: [
        '我一天大半时间都坐在桌前。用手机里的传感器测坐姿，手机就得跟着我的背一起动。用摄像头，又得一直坐在它拍得到的地方。换成一个小小的穿戴式传感器，手机放在桌上就行。',
      ],
      anchor: 2,
    },
    {
      type: 'text',
      heading: '哪一次俯身值得打断我？',
      body: [
        '我看过的应用里，有的姿势一变就提醒，有的到了一天结束才给个总结。我想随时看得见读数，又不希望弯一下腰就被手机打断。',
      ],
      anchor: 3,
    },
    {
      type: 'comparison-columns',
      image: 'postureFinalApp',
      light: true,
      heading: '读数可以变，提醒可以等',
      alt: '六张应用实图展示配对、实时坐姿、历史记录及通知设置',
      body: [
        '俯身拿个东西，图表就会跟着变。要是在设定的时间内坐直，手机就不会发提醒。至于等多久，我把这个选择留给了使用者。',
        '上排从左到右是配对前、选择设备和收到第一笔读数。下排中间是超过设定时长才会出现的提醒，右边是设置。',
      ],
      anchor: 10,
    },
    {
      type: 'image-text',
      image: 'postureArchitecture',
      light: true,
      heading: '一笔读数，分三路走',
      alt: '坐姿读数经蓝牙传入手机，分给存储、图表和通知三个模块',
      body: [
        '沿着蓝牙模块的连线找到 Data Processing。这里分出去三条线。图表马上更新，历史记录存进手机，提醒要再等计时条件满足。',
      ],
      anchor: 5,
    },
    {
      type: 'image-text',
      image: 'postureActivity',
      heading: '断线后，怎么接着看？',
      alt: '蓝牙搜索失败时返回重试，成功时开始监测坐姿',
      body: [
        '流程图里的“Device Found?”是个岔路口。找不到传感器时，应用会提示重试或显示错误。我实现了配对和重连，让中断的监测可以继续。',
      ],
      anchor: 6,
    },
    {
      type: 'text',
      heading: '一秒一次，够用吗？',
      body: [
        '我要判断的是一个姿势有没有持续好几秒。再采得密些，短促的小动作也会记得更细。我选了每秒一次，用低功耗蓝牙连接传感器，减少耗电。',
        '历史读数存在手机上，离线也能看。原型用 Firebase 做登录和同步。',
      ],
      anchor: 7,
    },
    {
      type: 'image',
      image: 'postureWireframe',
      light: true,
      heading: '打开应用，先看现在',
      alt: '实时坐姿、每日统计和设置的线框图',
      body: [
        '我把最大的区域留给当前读数。每日目标和趋势放到另一屏，设备信息和提醒放进设置。',
      ],
      anchor: 8,
    },
    {
      type: 'image',
      image: 'posturePrototype',
      dark: true,
      heading: '图没动，是我坐得稳，还是断线了？',
      alt: '首页的连接状态和实时坐姿，旁边是统计页与设置页',
      body: ['我把连接状态放在坐姿图上面。先看手机还连不连得上，再看传感器读到了什么。'],
      anchor: 9,
    },
    {
      type: 'timeline',
      heading: '传感器和应用怎么接起来',
      body: [
        '我把定制的 Arduino 传感器接进 React Native 应用。除了处理姿势变化，我还得考虑读数突然停了怎么办。',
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
      anchor: 4,
      detail: true,
    },
    {
      type: 'metrics',
      heading: '原型能演示哪些操作？',
      body: [],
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
      anchor: 11,
    },
    {
      type: 'outcome',
      image: 'postureTeam',
      heading: '用上一整天，什么时候会把提醒关掉？',
      body: [
        '原型能演示一次提醒为什么会发，为什么没发。真用上一整天，哪些提醒有用，什么时候会嫌烦，过几天还愿不愿意开着，我还没测过。',
      ],
      anchor: 12,
    },
  ],
};
