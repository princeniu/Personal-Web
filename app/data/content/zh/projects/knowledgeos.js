export const knowledgeosProject = {
  slug: 'knowledgeos',
  title: 'KnowledgeOS',
  description:
    '做项目时，我要是改了主意，前后两种说法都能在聊天记录里搜到。下次接着做，AI 该听哪次的？我做了 KnowledgeOS，让 AI 把最新决定和依据写回同一页 Markdown。',
  url: 'https://github.com/princeniu/KnowledgeOS',
  linkLabel: '查看 Starter Vault',
  caseFacts: [
    {
      label: '时间',
      value: '2026 年 5 月至今',
    },
    {
      label: '状态',
      value: '个人运行系统 · 公开 Starter Vault 模板',
    },
  ],
  caseBrief: {
    label: '我怎么分工',
    items: [
      {
        label: '我',
        value: '决定项目往哪走，也决定哪些信息值得长期保留。',
      },
      {
        label: 'AI 助手',
        value: '查找已有页面，把新进展补进去，留下能查回去的出处。',
      },
      {
        label: '公开版',
        value: 'Starter Vault 里有模板和检查工具，个人笔记留在本机。',
      },
    ],
  },
  roles: ['信息架构', 'AI 工作流设计', '自动化开发'],
  summary: {
    title: 'KnowledgeOS',
    description:
      '我把项目决定和原始记录放在同一页，交给 AI 更新。重新打开项目时，我能查到上次为什么改主意。',
    modelType: 'knowledgeSystem',
    modelAlt: 'KnowledgeOS 系统架构与 Markdown 知识库预览',
    preview: {
      eyebrow: '本机知识库',
      status: '运行中',
      subtitle: '让 AI 更新项目记录，保留决定的依据。',
      flowItems: [
        {
          title: '采集',
          detail: '对话 · 工作记录',
        },
        {
          title: '综合',
          detail: '当前判断 · 关联链接',
        },
        {
          title: '审计',
          detail: '结构 · 备份',
        },
      ],
      footerItems: ['Markdown 知识库', 'Codex + Hermes', 'Git 备份', '每周回顾'],
    },
    quickFacts: [
      {
        label: '角色',
        value: '独立设计与开发',
      },
      {
        label: '方法',
        value: '信息架构、工作流设计、定期复核',
      },
      {
        label: '工具',
        value: 'Markdown、Obsidian、Codex、Hermes Agent、Python、Git',
      },
      {
        label: '成果',
        value: '个人系统和公开模板',
      },
    ],
  },
  sections: [
    {
      type: 'hero-image',
      image: 'knowledgeosHeroBannerZh',
      alt: 'KnowledgeOS 概念图，展示碎片信息如何进入结构化知识系统',
      anchor: 1,
    },
    {
      type: 'image',
      image: 'knowledgeosCompiledTruthZh',
      heading: '这个决定现在还算数吗？',
      alt: '一份脱敏的 KnowledgeOS 项目记忆页面，展示当前判断、证据时间线和关联关系',
      body: [
        '这是一张脱敏后的项目页。左上角是现在的决定。要是和我记得的不一样，就顺着下面的时间线，翻回当时的记录。',
      ],
      anchor: 9,
    },
    {
      type: 'text',
      heading: '一条新消息，该改哪一页？',
      body: [
        '一件事聊了三回，要是每次都新建一篇笔记，下次我还得把三篇都读一遍。我给系统定了个规矩，先找这个项目有没有现成的记录。',
        '如果这次讨论改变了原来的决定，就更新那一页，留下改动的来由。单独一个新话题，才考虑另开一页。',
      ],
      anchor: 2,
    },
    {
      type: 'text',
      heading: '为什么不把聊天记录全存下来',
      body: [
        '一段对话里可能只有最后一句改变了项目方向。把前面试过的每个说法都存成结论，很难分清哪些还有效。',
      ],
      anchor: 4,
      detail: true,
    },
    {
      type: 'image',
      image: 'knowledgeosVaultStructureZh',
      heading: '先找到旧记录，再决定写不写',
      alt: 'KnowledgeOS 知识库结构与 agent 工作流，用于评估、分类、更新和审查知识',
      body: [
        '我按项目、研究主题和工作流程组织文件。助手先筛掉不该保留的内容，再查相关页面。如果只是在重复已经记下来的事，就不用再写一条。',
      ],
      anchor: 8,
    },
    {
      type: 'text',
      heading: '什么值得留到下次',
      body: [
        '下次再聊这个项目，这条信息能省掉一次解释吗？会影响一个决定吗？我把这些问题写进了筛选规则。',
        '长期偏好可以留在助手的记忆里。涉及项目的决定、研究出处和能反复用到的步骤，则写进知识库。',
      ],
      anchor: 5,
      detail: true,
    },
    {
      type: 'text',
      heading: '我为什么选 Markdown',
      body: [
        '助手改了哪个字，我想自己看得到。用普通文本，打开文件就能读，比较两次 Git 记录也能看出差别。换个编辑器，笔记照样能用。',
        '页面上保留出处的做法参考了 LLM Wiki。把人物、项目和概念连起来的思路来自 GBrain。',
      ],
      anchor: 12,
      detail: true,
    },
    {
      type: 'image',
      image: 'knowledgeosArchitectureZh',
      heading: '几种视图，读的是同一份文件',
      alt: 'KnowledgeOS 早期架构图，含输入层、原 agent 维护层、Markdown 知识库和衍生输出',
      body: [
        '图里是早期设计。中间那组 Markdown 文件放在本机，我能在 Obsidian 里读，也能用编辑器直接改。每周生成的 HTML 报告从这些文件里取内容，Git 负责保留历史版本。',
      ],
      anchor: 7,
    },
    {
      type: 'text',
      heading: '谁能改正式记录',
      body: [
        '早期那张图里，采集和维护都由 Hermes Agent 负责。2026 年 9 月 30 日起，我把正式页面的维护交给了 Codex。Hermes 仍然可以提出更新建议，参与备份和生成视图。',
        '正式改动排队写入。同一页有几处要改，就一处一处来。',
      ],
      anchor: 3,
    },
    {
      type: 'image',
      image: 'knowledgeosWeeklyReviewZh',
      heading: '一周过去，哪些说法得改了',
      alt: 'KnowledgeOS 每周审查或维护审计产物，展示自动化综合与结构检查',
      body: [
        '日常记录里有了新进展，每周回顾时就要看看项目页上的判断还成不成立。另一项检查专门找打不开的链接、缺少出处的条目和没填完的占位文字。',
      ],
      anchor: 10,
    },
    {
      type: 'metrics',
      heading: '2026 年 5 月的一次检查',
      body: [
        '当时知识库里有 100 多份 Markdown 文件，内部链接超过 450 条。那次检查没有发现失效链接。',
      ],
      metrics: [
        {
          value: '100+',
          label: 'Markdown 文件',
        },
        {
          value: '450+',
          label: '内部链接',
        },
        {
          value: '0',
          label: '当次发现的失效链接',
        },
        {
          value: '4',
          label: '定期任务，含备份',
        },
        {
          value: 'Git 备份',
          label: '保留文件历史',
        },
      ],
      evidence: [
        {
          label: '四项任务怎么算',
          value: '日常采集、每周回顾和维护检查各算一项，另外一项是 Git 备份。',
        },
        {
          label: '这次检查的范围',
          value:
            '能打开链接，只能说明目标还在。页面上的判断是否过时，还得回到原来的依据。',
        },
        {
          label: '日期',
          value:
            '这些数字记录的是 5 月的版本，早于 9 月的维护交接。没有测量这套系统节省了多少时间。',
        },
      ],
      anchor: 11,
    },
    {
      type: 'timeline',
      heading: '从第一批笔记到定期复核',
      body: [],
      items: [
        {
          title: '查旧记录',
          description: '找出跨几次对话就很难查回的决定。',
        },
        {
          title: '定目录',
          description: '给项目、研究和回顾记录安排位置。',
        },
        {
          title: '写规则',
          description: '划清忽略、合并和新建记录的条件。',
        },
        {
          title: '接入助手',
          description: '让助手先按规则筛选和整理。',
        },
        {
          title: '补出处',
          description: '把当前决定连到当时的记录。',
        },
        {
          title: '做维护',
          description: '定期查链接、生成报告并备份。',
        },
      ],
      anchor: 6,
      detail: true,
    },
    {
      type: 'text',
      heading: '把方法公开，笔记留给自己',
      body: [
        '我把可以复用的部分单独做成了 Starter Vault。你可以换成自己的分类，用模板记录一个决定，等项目有变化，再打开每周回顾页复核。',
        '模板还带有隐私扫描和内部链接检查工具。代码和示例放在 https://github.com/princeniu/KnowledgeOS',
      ],
      anchor: 13,
    },
    {
      type: 'outcome',
      image: 'knowledgeosReflectionBg',
      backgroundOverlayOpacity: 0.72,
      heading: '下次打开项目时',
      body: [
        '下次接着做，我想先知道上回定了什么。要是我又改了主意，还能翻到当时那条依据，看看究竟是情况变了，还是我记错了。',
      ],
      anchor: 14,
    },
  ],
};
