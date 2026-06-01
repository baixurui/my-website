## Why

个人品牌站需要一个有力的首屏入口。Hero Section 是访客到达时的第一印象 —— 需要在 3 秒内传达"我是谁、我做什么"的核心信息，并通过 CTA 引导访客进入项目区。当前站点仅有一个占位的欢迎语，缺少核心的品牌呈现。

## What Changes

- 新增 HeroSection 组件：全屏高度，垂直居中显示姓名、职业、一句话介绍
- 新增 CTA 按钮：点击后跳转到项目区域（锚点 `#projects`）
- 新增 ParticleCanvas 组件：基于 Canvas 的科技感粒子背景（节点 + 连线）
- 新增 useParticleSystem hook：管理 Canvas 粒子系统的渲染循环
- 新增 useTheme hook：管理亮色/暗色模式状态，同步到 `<html>` 的 `dark` class
- Header 注入防闪烁脚本：在 `<head>` 中添加 inline script，在 React 渲染前读取 localStorage 设置 `dark` class，避免亮/暗切换时的 FOUC
- App.tsx 集成 HeroSection，移除现有占位内容

## Capabilities

### New Capabilities

- `hero-section`: HeroSection 组件的布局、文案内容、CTA 按钮行为
- `particle-background`: Canvas 粒子背景的渲染逻辑、粒子行为、暗色/亮色模式适配
- `theme`: 亮色/暗色模式的状态管理、持久化（localStorage）、系统偏好跟随

### Modified Capabilities

（无 —— 当前没有已存在的 spec）

## Impact

- 新增文件：`src/components/hero/HeroSection.tsx`、`src/components/hero/ParticleCanvas.tsx`、`src/components/hero/HeroContent.tsx`、`src/hooks/useParticleSystem.ts`、`src/hooks/useTheme.ts`
- 修改文件：`src/App.tsx`（集成 HeroSection，移除占位内容）、`index.html`（注入防闪烁 inline script）
- 新增依赖：无（Canvas API 为浏览器原生能力，不需要第三方库）

---

## Out of Scope

- 不做任何入场动画（fade-in、slide-up 等）
- 不做导航栏
- 不做后端 API
- 不做项目区（`#projects` 锚点目标页面）—— CTA 只负责跳转行为
- 不做页脚或其他非 Hero 区域

## 设计参考

```
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│    ●  ●      ●    ●        ●       ●    ●                    │
│        ● ─── ●         ●     ●         ●     ●               │
│    ●      ●     ●    ●         ● ─── ●        ●              │
│       ●     ●         ●     ●         ●                      │
│    ●      ●       ● ─── ●       ●       ●                    │
│         ●     ●        ●     ●         ●                     │
│                                                              │
│                        ┌──────────┐                          │
│                        │   姓名    │                          │
│                        │ 职业/角色  │                          │
│                        │          │                          │
│                        │ 一句话介绍 │                          │
│                        │          │                          │
│                        │  [CTA 按钮] │                         │
│                        └──────────┘                          │
│                                                              │
└──────────────────────────────────────────────────────────────┘

Canvas 粒子层（z-0）：深色背景上漂浮青色/蓝色节点，近距离节点之间有连线
CSS 渐变叠加层（z-10）：从 Canvas 粒子颜色到背景色的渐变过渡
内容层（z-20）：居中文字 + CTA 按钮

亮色模式：白色/浅灰底色，深色粒子，深色文字
暗色模式：深色/黑色底色，青色/蓝色粒子，浅色文字
```
