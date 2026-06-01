export interface Project {
  name: string
  description: string
  image: string
  github?: string
}

export const projects: Project[] = [
  {
    name: '个人品牌站',
    description: '基于 React 19 + Vite + TypeScript + Tailwind CSS 构建的个人网站，支持亮色/暗色主题切换，Canvas 粒子背景。',
    image: '/my-website/images/projects/website.png',
    github: 'https://github.com/example/my-website',
  },
  {
    name: '任务管理工具',
    description: '全栈任务管理应用，支持看板视图、拖拽排序、实时协作。前端 React + 后端 Node.js + WebSocket。',
    image: '/my-website/images/projects/task-manager.png',
    github: 'https://github.com/example/task-manager',
  },
  {
    name: '天气卡片生成器',
    description: '输入城市名称生成精美的天气信息卡片，支持导出为 PNG 图片分享。使用 OpenWeatherMap API。',
    image: '/my-website/images/projects/weather-card.png',
    github: 'https://github.com/example/weather-card',
  },
  {
    name: 'Markdown 笔记',
    description: '本地优先的 Markdown 编辑器，支持实时预览、语法高亮、标签管理。基于 Electron 构建桌面应用。',
    image: '/my-website/images/projects/md-notes.png',
  },
]
