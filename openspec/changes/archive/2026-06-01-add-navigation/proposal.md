## Why

当前站点仅有 Hero Section 作为唯一入口，访客无法感知站点还包含哪些内容区域。缺少全局导航栏导致：浏览体验不连贯，无法快速跳转到其他 Section；Theme toggle 临时挂在 Hero 右下角，长期位置不合理。需要在 Hero 之上添加一个固定导航栏作为全局导航骨架。

## What Changes

- 新增 Navbar 组件：固定在页面顶部，左侧显示 logo/名字，右侧显示导航链接（首页、项目、联系我）
- 导航链接使用锚点 `#home`、`#projects`、`#contact`，利用已有的 `scroll-behavior: smooth` 实现平滑滚动
- 导航栏背景：初始半透明，页面向下滚动后启用 `backdrop-blur` + 不透明背景（玻璃态效果）
- 将 theme toggle 按钮从 HeroSection 迁移到 Navbar 右侧
- 移动端适配：导航链接收缩为汉堡菜单（单击展开，非多级下拉）

## Capabilities

### New Capabilities

- `navigation`: 全局固定导航栏，包含 logo、锚点链接（平滑滚动）、滚动驱动的背景模糊效果、移动端汉堡菜单，以及从 HeroSection 迁移来的 theme toggle

### Modified Capabilities

（无 — theme toggle 位置迁移不涉及 spec 级别行为变更，导航栏不改变现有 spec 的 requirements）

## Impact

- 新增文件：`src/components/navigation/Navbar.tsx`、`src/hooks/useScrollPosition.ts`
- 修改文件：`src/components/hero/HeroSection.tsx`（移除 theme toggle 按钮和相关 import）、`src/App.tsx`（在 ThemeProvider 内插入 Navbar）
- HeroSection 不再持有 theme toggle，代码量小幅缩减
- 无新增第三方依赖

## 设计参考

```
┌──────────────────────────────────────────────────────────────┐
│  Navbar (fixed, top-0, z-50)                                 │
│  ┌───────────────┬──────────────────────────┬──────────────┐ │
│  │  白白白        │    首页  项目  联系我     │   ☀   ☰      │ │
│  │  (logo/name)  │    (nav links, hidden    │ toggle menu  │ │
│  │               │     on mobile)           │              │ │
│  └───────────────┴──────────────────────────┴──────────────┘ │
│  scroll > 50px → backdrop-blur-md + bg-opacity increases     │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│                    Hero Section (#home)                      │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## Out of Scope

- 不做搜索功能
- 不做多级下拉菜单（移动端仅单层展开）
- 不做用户登录和注册
- 不做 `#projects` 和 `#contact` 的目标区域内容 — 导航只负责跳转行为
