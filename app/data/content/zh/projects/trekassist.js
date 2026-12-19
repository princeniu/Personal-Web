export const trekassistProject = {
  slug: 'trekassist',
  title: 'TrekAssist',
  description:
    '我和团队一起设计、测试了黄石公园的电子墨水屏导览器。9 位参与者里，有 7 位在开启省电模式时出了错。我们重新设计了电量提示和设置入口，让两者的关系更明显。',
  roles: ['人因工程', '安全关键 UX', '可用性测试', '电子墨水屏界面', '户外导航'],
  opening: {
    focus: { x: 0.76, y: 0.58 },
    context: '团队原型 · 人因研究，2025 年',
    section: 11,
    jump: 9,
    action: '测试时发生了什么',
    caption:
      '右上角的电池图标显示电量。要省电，还得在设置里找到“电池与设备维护”，再打开最下面的开关。这个版本暂无复测数据。',
  },
  summary: {
    title: 'TrekAssist',
    description:
      '我参与设计了一款电子墨水屏导览器。测试时，9 人里有 7 人在开启省电模式时出错。我和团队根据测试结果调整了开关入口。',
    ctaLabel: '查看测试发现',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 9,
      type: 'metrics',
      heading: '看到了电量，去哪里开省电模式？',
      body: [
        '我参与了 9 位使用者的原型测试，每人要做 6 项任务。查看天气预警、查找目的地大多很顺利。到了开启省电模式这一步，问题就出现了。屏幕能告诉人们还剩多少电，却没说清去哪里省电。',
      ],
      sample: {
        count: 7,
        total: 9,
        label: '开启省电模式时至少出过一次错的人数',
      },
      metrics: [
        {
          value: '22.8 秒',
          label: '这项任务的平均用时',
        },
        {
          value: '5.3/7',
          label: '这项任务的易用性评分',
        },
      ],
      evidence: [
        {
          label: '7/9 怎么读',
          value: '一个人即使出错好几次，也只计一人。仅凭这个数字，无法判断最后有几人完成了任务。',
        },
        {
          label: '记录方法',
          value:
            '我记录了任务完成情况、用时、出错和尝试次数、易用性评分，也收集了参与者的意见。以上数据来自修改前的原型。',
        },
      ],
    },
    {
      anchor: 8,
      type: 'text',
      heading: '六项测试任务',
      body: [
        '查看天气预警，通过紧急入口联系护林员，开始猛犸温泉的导览，查找黄石湖的信息，寻找长途徒步安全提示，开启省电模式。',
      ],
      detail: true,
    },
    {
      anchor: 10,
      focus: { x: 0.91, y: 0.12 },
      type: 'image',
      image: 'trekassistPostTestConcept',
      light: true,
      heading: '我们改了哪些地方',
      alt: '修改后的原型，右上角是省电设置，红色用于天气预警和紧急求助',
      body: [
        '我和团队先改了省电设置的入口。看这组图的右上角，左栏“电池与设备维护”下面有了“省电”提示，开关就列在旁边的面板里。',
        '参与者也提到，有些信息在灰度画面里很难分辨。我们给预警、已打开的开关和地图定位点加了少量颜色。电量低时主动提示仍是一个设想。改完之后，没有第二轮任务用时或出错人数可供比较。',
      ],
    },
    {
      anchor: 11,
      type: 'image',
      image: 'trekassistSettings',
      light: true,
      heading: '放大看省电设置',
      alt: 'TrekAssist 设置页面，包含电池和低电量选项',
      body: [
        '左栏提示省电开关在哪一组，右栏最下面能直接看到开关状态。下次可以从设置页之外开始，记录参与者为了省电，第一下会点哪里。',
      ],
      detail: true,
    },
    {
      anchor: 2,
      type: 'text',
      heading: '每秒最多刷新一次，怎么做导览？',
      body: [
        '我们用 Figma 做的是太阳能导览器原型。设定的屏幕只有 800 × 600 像素，颜色有限，每秒最多刷新一次。靠动画交代变化，很可能看不见中间几帧。停在任意一个画面上，都得能看出目的地、当前警告和下一步能做什么。',
      ],
    },
    {
      anchor: 1,
      type: 'image',
      image: 'trekassistHomeAlert',
      reveal: true,
      alt: 'TrekAssist 首页，包含天气警报和导航选项',
      heading: '关掉弹窗后，预警还在',
      body: ['首页弹窗关掉后，雷暴预警还留在四个主入口上方。右上角并排放着电池图标和设置齿轮。'],
      light: true,
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: '看预警和呼叫护林员，操作有何区别？',
      images: ['trekassistAlertModal', 'trekassistEmergencyConfirmation', 'trekassistMapMammoth'],
      body: [
        '我参与了天气预警和紧急求助流程的设计。预警可以关掉，地图上仍能看到。呼叫护林员涉及实际求助，原型会先让人确认，再继续呼叫。',
      ],
      imageAlts: [
        '雷暴预警弹窗和确认按钮',
        '紧急求助弹窗询问是否要呼叫护林员',
        '地图顶部保留天气预警，左下角是紧急求助按钮',
      ],
    },
    {
      anchor: 3,
      type: 'text',
      heading: '哪些信息要一直留在屏幕上？',
      body: [
        '规划路线时，可以慢慢翻目的地。天气突变时，最好不用退出地图就能看见警告。我们按这个区别安排屏幕上常驻的信息和可以点进去再看的内容。',
      ],
      detail: true,
    },
    {
      anchor: 4,
      type: 'timeline',
      heading: '原型是怎么改出来的',
      items: [
        {
          title: '画两套路径',
          description: '一套从找目的地开始，一套从安全需求开始。',
        },
        {
          title: '做原型',
          description: '在电子墨水屏上安排大按钮和静态画面。',
        },
        {
          title: '做测试',
          description: '观察 9 位参与者尝试 6 项任务。',
        },
        {
          title: '改界面',
          description: '调整省电入口、预警、地图标记和求助操作。',
        },
      ],
      detail: true,
    },
    {
      anchor: 5,
      type: 'image',
      image: 'trekassistDiscoveryFlow',
      light: true,
      heading: '查找目的地的流程',
      alt: 'TrekAssist 探索流程的用户界面流程图',
      body: ['我们画出查找地点和导览的路径，再逐步检查，游客走到这里需要求助，能不能找到入口。'],
      detail: true,
    },
    {
      anchor: 6,
      type: 'image',
      image: 'trekassistSafetyFlow',
      light: true,
      heading: '地图上的紧急求助路径',
      alt: 'TrekAssist 安全流程的用户界面流程图',
      body: ['地图顶部有预警，左下角有紧急求助按钮。图里可以看到导航途中还有哪些安全操作。'],
      detail: true,
    },
    {
      anchor: 12,
      type: 'gallery',
      heading: '导览和徒步提示',
      images: ['trekassistGuidedTours', 'trekassistGuidedTourMammoth', 'trekassistSafetyScreen'],
      body: ['从导览列表可以进入猛犸温泉详情页，游客在选路线前也能先看安全提示。'],
      detail: true,
      imageAlts: ['黄石公园导览列表', '猛犸温泉导览详情', '徒步前可查阅的安全提示'],
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'trekassistGrandPrismaticBg',
      backgroundOverlayOpacity: 0.68,
      heading: '下次测试，我会再看第一下点在哪里',
      body: [
        '平均用时能说明任务花了多久，却看不出参与者有没有先点电池图标。下次对照新旧两版，我会把第一次点击的位置、出错人数和用时放在一起看。',
      ],
    },
  ],
};
