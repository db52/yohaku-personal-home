export type SocialLink = {
  label: string
  value: string
  href: string
}

export type SiteLink = {
  type: string
  title: string
  description: string
  href: string
}

export type Project = {
  type: string
  title: string
  description: string
  href: string
  tags: string[]
}

export type ProfileData = {
  person: {
    name: string
    displayName: string
    avatarText: string
    handle: string
    shortLine: string
    intro: string
    bio: string
    status: string
    timezone: string
  }
  socials: SocialLink[]
  sites: SiteLink[]
  projects: Project[]
  now: {
    quote: string
    body: string
    bullets: string[]
  }
}

export const profile: ProfileData = {
  person: {
    name: '風憩',
    displayName: '風憩 Hals',
    avatarText: '憩',
    handle: '@kiromoee · db52',
    shortLine: 'quiet builder · playful thinker',
    intro:
      '这里放一些关于我、社交媒体、个人网站和项目的入口。它不是简历，也不是作品集的硬推销，更像一个安静的索引：把正在做的、曾经做过的，以及想让朋友找到的东西放在一起。',
    bio:
      '喜欢技术、游戏、博客系统和一些会让生活变得更轻一点的小工具。偶尔写作，偶尔折腾服务，更多时候在观察世界。',
    status: 'Available for quiet conversations',
    timezone: 'Asia / Shanghai',
  },
  socials: [
    { label: 'X / Twitter', value: '@kiromoee', href: 'https://x.com/kiromoee' },
    { label: 'GitHub', value: 'db52', href: 'https://github.com/db52' },
    { label: 'Email', value: '9033306@gmail.com', href: 'mailto:9033306@gmail.com' },
    { label: 'Bilibili', value: '357423218', href: 'https://space.bilibili.com/357423218' },
  ],
  sites: [
    {
      type: 'blog',
      title: '風が憩う',
      description: '记录游戏、日常、技术与一些安静思考的博客。',
      href: 'https://gloriar.com',
    },
    {
      type: 'image host',
      title: 'Image Garden',
      description: '存放文章配图、截图和一些视觉素材的地方。',
      href: 'https://img.gloriar.com',
    },
    {
      type: 'custom',
      title: 'More links',
      description: '可以换成导航页、状态页、相册、游戏资料库或任何独立站点。',
      href: '#',
    },
  ],
  projects: [
    {
      type: 'open source',
      title: 'Personal Lab',
      description: '一些实验性仓库、自动化脚本、站点维护和 AI 相关的小工具。',
      href: 'https://github.com/db52',
      tags: ['GitHub', 'Automation', 'AI'],
    },
    {
      type: 'page',
      title: 'Bilibili 追番',
      description: '把个人追番记录做成可浏览的独立页面，轻轻放进个人站点系统里。',
      href: 'https://gloriar.com/bangumi',
      tags: ['Yohaku', 'MX Space', 'API'],
    },
  ],
  now: {
    quote: '把复杂的东西安放好，再留一点余白给生活。',
    body:
      '页面整体保持 Yohaku 式的克制：柔和中性色、轻边框、低饱和强调色、弱动效和充足留白。内容集中在 src/profile.ts 中维护。',
    bullets: ['社交媒体链接与用户名', '个人网站、博客、图床、状态页', '项目卡片、标签、外链', '简介、近况、联系偏好'],
  },
}
