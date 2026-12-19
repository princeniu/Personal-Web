export const trekassistProject = {
  slug: 'trekassist',
  title: 'TrekAssist',
  description:
    '我和团队为黄石公园设计了一款电子墨水屏导览器。测试时，我记录了 9 位参与者每项任务的用时和出错情况。查天气预警大多很顺利，可到了开省电模式这一步，9 人里有 7 人出过错。',
  roles: ['人因工程', '安全关键 UX', '可用性测试', '电子墨水屏界面', '户外导航'],
  opening: {
    focus: {
      x: 0.76,
      y: 0.58,
    },
    context: '团队原型 · 人因研究，2025 年',
    section: 11,
    jump: 9,
    action: '测试时发生了什么',
    caption:
      '改过的设置页。左栏的“Low Power”提示开关在哪一组，右下角显示它现在的状态。新版还没复测。',
  },
  summary: {
    title: 'TrekAssist',
    description:
      '9 个人试用我们做的黄石公园导览器，7 个人在开启省电模式时出过错。我和团队一起改了设置入口。',
    ctaLabel: '查看测试发现',
    modelType: 'laptop',
  },
  sections: [
    {
      anchor: 9,
      type: 'metrics',
      heading: '看得见电量，找得到开关吗？',
      body: [
        '导览器右上角就有电池图标。看一眼能知道还剩多少电，想省着点用，就得找到设置里的开关。下面是原型修改前，这项任务的测试记录。',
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
          label: '7 人怎么计数',
          value: '同一个人出错好几次也只算一人。这个数字看不出最后有几人完成了任务。',
        },
        {
          label: '我记了什么',
          value:
            '6 项任务中，我记录了完成情况、尝试次数、用时、错误和易用性评分，也记下了参与者的意见。',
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
      focus: {
        x: 0.91,
        y: 0.12,
      },
      type: 'image',
      image: 'trekassistPostTestConcept',
      light: true,
      heading: '把省电模式写进设置列表',
      alt: '修改后的原型，右上角是省电设置，红色用于天气预警和紧急求助',
      body: [
        '看这组图的右上角。我和团队在左栏“电池与设备维护”下补上了“Low Power”，旁边就是开关。这样还在看列表时，就有线索知道该选哪一组。',
        '参与者还提到，灰度画面里有些信息不好分辨。我们把有限的颜色留给预警、打开的开关和地图定位点。低电量时主动提示的想法还没试过。',
      ],
    },
    {
      anchor: 11,
      type: 'image',
      image: 'trekassistSettings',
      light: true,
      heading: '开关在右下角',
      alt: 'TrekAssist 设置页面，包含电池和低电量选项',
      body: [
        '左边告诉你从哪一组设置里找，右边能看出省电模式已经打开。这个画面只能说明进了设置页以后能看到什么。',
      ],
      detail: true,
    },
    {
      anchor: 2,
      type: 'text',
      heading: '屏幕一秒最多刷新一次',
      body: [
        '我们用 Figma 设计了一台太阳能导览器。目标屏幕只有 800 × 600 像素，颜色有限，每秒最多刷新一次。要是转场里有好几帧根本显示不出来，单看停下来的那一屏，还能不能认出目的地和预警？',
      ],
    },
    {
      anchor: 1,
      type: 'image',
      image: 'trekassistHomeAlert',
      reveal: true,
      alt: 'TrekAssist 首页，包含天气警报和导航选项',
      heading: '关掉弹窗后，预警还在',
      body: [
        '首页弹窗关掉后，雷暴预警还留在四个主入口上方。右上角并排放着电池图标和设置齿轮。',
      ],
      light: true,
    },
    {
      anchor: 7,
      type: 'gallery',
      heading: '关掉预警和呼叫护林员',
      images: [
        'trekassistAlertModal',
        'trekassistEmergencyConfirmation',
        'trekassistMapMammoth',
      ],
      body: [
        '我参与设计了天气预警和紧急求助两条流程。关掉弹窗，地图上还看得到预警。可要是点了呼叫护林员，原型会先让人确认，毕竟这一步会打扰到屏幕另一头的人。',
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
      body: [
        '我们画出查找地点和导览的路径，再逐步检查，游客走到这里需要求助，能不能找到入口。',
      ],
      detail: true,
    },
    {
      anchor: 6,
      type: 'image',
      image: 'trekassistSafetyFlow',
      light: true,
      heading: '地图上的紧急求助路径',
      alt: 'TrekAssist 安全流程的用户界面流程图',
      body: [
        '地图顶部有预警，左下角有紧急求助按钮。图里可以看到导航途中还有哪些安全操作。',
      ],
      detail: true,
    },
    {
      anchor: 12,
      type: 'gallery',
      heading: '导览和徒步提示',
      images: [
        'trekassistGuidedTours',
        'trekassistGuidedTourMammoth',
        'trekassistSafetyScreen',
      ],
      body: ['从导览列表可以进入猛犸温泉详情页，游客在选路线前也能先看安全提示。'],
      detail: true,
      imageAlts: ['黄石公园导览列表', '猛犸温泉导览详情', '徒步前可查阅的安全提示'],
    },
    {
      anchor: 13,
      type: 'outcome',
      image: 'trekassistGrandPrismaticBg',
      backgroundOverlayOpacity: 0.68,
      heading: '那 22.8 秒里，第一下点在哪儿？',
      body: [
        '平均花了 22.8 秒，可光看用时，我还是不知道大家有没有先去点右上角的电池图标。',
        '下次我想让两组人都从设置页外开始，分别试新旧两版。除了用时和出错人数，我还会记下每个人第一下点在哪里。',
      ],
    },
  ],
};
