## Why

Hero CTA 按钮和导航栏的「项目」链接都指向 `#projects` 锚点，但页面上不存在 `#projects` 对应的内容区域，点击后无实际跳转目标。需要实现这个缺失的 Section，让 Hero 的 CTA 和导航栏的项目链接有实质性的落脚点。

## What Changes

- 新增 ProjectSection 组件：位于 Hero Section 下方，提供 `id="projects"` 锚点目标
- 卡片式项目展示：每张卡片包含项目截图、项目名称、项目简介、GitHub 链接
- 最少展示 4 个项目
- 鼠标悬浮微特效：卡片 hover 时轻微上浮 + 阴影增强
- Hero CTA 的 `#projects` 锚点保持不变，现在有实际目标可跳转
- 导航栏的「项目」链接同样自然对接 `#projects`

## Capabilities

### New Capabilities

- `project-section`: 项目展示区，位于 Hero 下方，使用卡片式布局展示至少 4 个项目（截图+名称+简介+GitHub 链接），包含 hover 悬浮微特效。提供 `id="projects"` 锚点目标，供 Hero CTA 和导航栏链接跳转。

### Modified Capabilities

（无 — Hero CTA 和 Nav 的 spec 均已定义 `#projects` 锚点，无需修改 spec 文本）

## Impact

- 新增文件：`src/components/projects/ProjectSection.tsx`、`src/components/projects/ProjectCard.tsx`、`src/data/projects.ts`
- 修改文件：无（HeroContent CTA 已指向 `#projects`，Navbar 已包含「项目」链接，均无需改动）
- 无新增第三方依赖

## 设计参考

```
┌──────────────────────────────────────────────────────────────┐
│                      Hero Section (#home)                    │
│                          [CTA → #projects]                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  #projects                                                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │  ┌────┐  │ │  ┌────┐  │ │  ┌────┐  │ │  ┌────┐  │       │
│  │  │截图│  │ │  │截图│  │ │  │截图│  │ │  │截图│  │       │
│  │  └────┘  │ │  └────┘  │ │  └────┘  │ │  └────┘  │       │
│  │  项目名   │ │  项目名   │ │  项目名   │ │  项目名   │       │
│  │  简介     │ │  简介     │ │  简介     │ │  简介     │       │
│  │  [GitHub] │ │  [GitHub] │ │  [GitHub] │ │  [GitHub] │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
│       ↑ hover: translate-y-[-4px] + shadow-lg               │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Out of Scope

- 不做项目详情页
- 不做项目搜索/筛选功能
