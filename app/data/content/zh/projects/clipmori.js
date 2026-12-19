export const clipmoriProject = {
  slug: 'clipmori',
  title: '拾贴 · Clipmori',
  description:
    '两段文字开头差不多，光看第一行，怎么知道该贴哪段？我给 Mac 做了个剪贴板工具。选中一张卡片，按空格就能看全文。',
  roles: ['交互设计', 'macOS 开发', 'SwiftUI / AppKit'],
  url: 'https://github.com/princeniu/LocalPaste/releases/latest',
  linkLabel: '下载 macOS 版本',
  caseFacts: [
    {
      label: '时间',
      value: '2026 年 9 月',
    },
    {
      label: '状态',
      value: 'macOS 早期版本 · 已签名、公证的安装包',
    },
  ],
  caseBrief: {
    label: '9 月早期版',
    items: [
      {
        label: '历史记录',
        value: '保存在这台 Mac 上。文件只保存引用。',
      },
      {
        label: '隐私',
        value: '这一版的历史和备份都未加密。',
      },
      {
        label: '更新',
        value: '当时需要手动更新。上方链接指向最新发布版。',
      },
    ],
  },
  summary: {
    title: '拾贴 · Clipmori',
    description:
      '我做了一个 Mac 剪贴板工具。按空格能读完整段文字，确认之后再选要不要保留格式。',
    modelType: 'macosUtility',
    modelAlt: '拾贴 · Clipmori',
  },
  sections: [
    {
      type: 'hero-image',
      image: {
        src: '/projects/clipmori/cover-zh.webp',
        srcSet:
          '/projects/clipmori/cover-zh-640.webp 640w, /projects/clipmori/cover-zh-1120.webp 1120w, /projects/clipmori/cover-zh.webp 1672w',
        width: 1672,
        height: 941,
      },
      alt: '拾贴项目封面：横向历史卡片与搜索界面',
      anchor: 1,
    },
    {
      type: 'video',
      heading: '按空格，看卡片里没显示完的部分',
      body: [],
      src: '/projects/clipmori/demo-zh.mp4',
      poster: '/projects/clipmori/cover-zh.webp',
      caption:
        '这段 20 秒的无声演示用真实界面和示例内容剪成。看搜索框下方的卡片怎样展开，再看收藏的条目。',
      anchor: 3,
    },
    {
      type: 'text',
      heading: '要不要把格式也贴过去？',
      body: [
        '从网页上复制一段话，字体和颜色可能也跟着过来了。我把选择留到粘贴时，可以照原样贴，也可以只贴文字。',
      ],
      anchor: 2,
    },
    {
      type: 'timeline',
      heading: '历史记录里留下什么',
      body: [],
      items: [
        {
          title: '文字和图片',
          description: '横向翻卡片，记得关键词就直接搜。',
        },
        {
          title: '文件',
          description: '保存原文件的引用，文件本身留在原处。',
        },
        {
          title: '合并备份',
          description: '导入前先预览。合并时保留本机已有的记录。',
        },
      ],
      anchor: 4,
    },
    {
      type: 'text',
      heading: '这版拾贴怎么交付',
      body: [
        '我用 SwiftUI 和 AppKit 写界面，用 SwiftData 保存历史。9 月的早期版做过隔离回归测试和真机检查，安装包已签名并通过 Apple 公证。',
        '拾贴的源码在 https://github.com/princeniu/LocalPaste',
      ],
      anchor: 5,
    },
  ],
};
