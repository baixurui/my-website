# Tasks: add-project-section

## 1. 数据层（业务逻辑）

- [x] 1.1 创建项目数据类型与静态数据（`src/data/projects.ts`）：定义 `Project` 接口（name、description、image、github），创建包含至少 4 个项目的静态数组，`github` 为可选字段

## 2. 项目 UI 组件

- [x] 2.1 创建 `ProjectCard` 组件（`src/components/projects/ProjectCard.tsx`）：渲染单张项目卡片，包含截图（`loading="lazy"` + 加载失败占位渐变色块）、项目名称、简介、GitHub 外链（`target="_blank"` + `rel="noopener noreferrer"`），github 为空时不渲染链接。hover 微特效：`translate-y-[-4px]` + `shadow-lg`，`transition` 200ms
- [x] 2.2 创建 `ProjectSection` 组件（`src/components/projects/ProjectSection.tsx`）：`<section id="projects">` 锚点容器，标题 "我的项目"，响应式网格布局（1 列 / 2 列），导入 `projects` 数据，渲染 `ProjectCard` 列表

## 3. 集成与验证

- [x] 3.1 更新 `src/App.tsx`：在 `<HeroSection>` 之后插入 `<ProjectSection />`
- [x] 3.2 运行 `npm run build` 验证构建成功，运行 `npm run dev` 验证项目区正常显示（卡片布局、hover 特效、CTA 跳转、图片懒加载）
