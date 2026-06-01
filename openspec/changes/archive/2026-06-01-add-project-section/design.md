## Context

导航栏「项目」链接和 Hero CTA 按钮均指向 `#projects` 锚点，但页面尚无对应的内容区域。需要在 Hero 下方添加项目展示 Section，作为 `#projects` 的锚点目标。数据使用静态数组（至少 4 个项目），无需后端或 CMS。

## Goals / Non-Goals

**Goals:**
- Hero 下方展示项目 Section，`<section id="projects">` 作为锚点目标
- 卡片式布局，每张卡包含：项目截图、名称、简介、GitHub 链接
- 至少 4 个项目卡片
- 鼠标悬浮时卡片轻微上浮 + 阴影增强（~200ms transition）
- 响应式：桌面端 2 列，移动端 1 列
- 所有截图使用 `loading="lazy"` 懒加载

**Non-Goals:**
- 不做项目详情页、项目搜索/筛选
- 不做卡片入场动画（仅 hover 微特效）
- 不引入第三方 UI 库

## Decisions

### D1: 项目数据使用静态 TypeScript 数组

```
src/data/projects.ts

interface Project {
  name: string
  description: string
  image: string        // 截图路径
  github: string       // GitHub URL
}

export const projects: Project[] = [ ... ]
```

组件从静态文件导入，无需 useEffect/fetch。未来切换为 CMS 或 API 时只需替换数据源。

### D2: 卡片布局使用 CSS Grid

```
Desktop (>= 768px):  2 columns
  ┌──────┐ ┌──────┐
  │ Card │ │ Card │
  └──────┘ └──────┘
  ┌──────┐ ┌──────┐
  │ Card │ │ Card │
  └──────┘ └──────┘

Mobile (< 768px):    1 column
  ┌──────┐
  │ Card │
  └──────┘
  ┌──────┐
  │ Card │
  └──────┘
```

使用 Tailwind `grid grid-cols-1 md:grid-cols-2 gap-6`。不引入复杂的 masonry 布局——保持简单可靠。

### D3: Hover 微特效使用 CSS transition

```css
transition: transform 0.2s ease, box-shadow 0.2s ease;

hover: {
  transform: translateY(-4px);
  box-shadow: shadow-lg → shadow-xl;
}
```

纯 CSS 方案，无需 JS 事件处理。符合 `out-of-scope` 中「不做动画效果」约束——hover 过渡不属于动画范畴。

### D4: 截图使用本地静态资源 + lazy loading

截图存放在 `public/images/projects/` 目录下，每个项目的 `image` 字段引用该路径。`<img loading="lazy">` 满足 CLAUDE.md 的要求。对于缺失的截图，使用 CSS 占位背景色（`bg-gray-200 dark:bg-gray-800`）作为 fallback。

### D5: GitHub 链接使用新标签页打开

`<a href={github} target="_blank" rel="noopener noreferrer">` —— 安全实践，防止 `window.opener` 攻击。

## Risks / Trade-offs

- **[截图缺失]** → 初始阶段可能没有实际截图。占位方案：给每个卡片一个带项目名首字母的彩色占位块，通过 Tailwind 的 `bg-gradient-to-br` 生成唯一色彩。
- **[GitHub 链接为空]** → 如果某个项目暂无 GitHub 仓库，链接按钮应隐藏而非渲染一个无效链接。数据层用可选字段 `github?: string` 处理。
- **[移动端触摸无 hover]** → 移动端 hover 效果不可见。使用 `@media (hover: hover)` 或 Tailwind 的 `hover:` 前缀（自动在触摸设备上忽略），无需额外处理。
