# Tasks: add-hero-section

## 1. 主题基础设施

- [x] 1.1 在 `index.html` 的 `<head>` 中注入 anti-FOUC inline script：读取 localStorage 的 theme 值，在 DOM 渲染前为 `<html>` 添加 `dark` class
- [x] 1.2 创建 `useTheme` hook（`src/hooks/useTheme.ts`）：管理 `'light'` / `'dark'` 状态，读写 localStorage，暴露 `toggleTheme` 方法

## 2. 粒子系统（业务逻辑，无 UI）

- [x] 2.1 创建 `useParticleSystem` hook 核心（`src/hooks/useParticleSystem.ts`）：初始化粒子数组（位置、速度、半径），实现 `requestAnimationFrame` 渲染循环，绘制节点和近距离连线
- [x] 2.2 为 `useParticleSystem` 添加性能优化：Page Visibility API 暂停/恢复动画，`prefers-reduced-motion` 降级为静态渐变，移动端粒子密度减半，debounce resize handler，`devicePixelRatio` 适配（最大 2x）

## 3. Hero UI 组件

- [x] 3.1 创建 `ParticleCanvas` 组件（`src/components/hero/ParticleCanvas.tsx`）：挂载 `<canvas>` 元素，使用 `useParticleSystem` hook，设置 `aria-hidden="true"`
- [x] 3.2 创建 `HeroContent` 组件（`src/components/hero/HeroContent.tsx`）：居中展示姓名/职业/一句话介绍 + CTA 按钮（跳转 `#projects`），文字颜色适配亮/暗模式
- [x] 3.3 创建 `HeroSection` 组件（`src/components/hero/HeroSection.tsx`）：组合 ParticleCanvas（z-0）、CSS 渐变叠加层（z-10）、HeroContent（z-20），使用 `dvh` 适配移动端高度，加入 theme toggle 按钮（过渡方案，后续移至导航栏）

## 4. 集成与验证

- [x] 4.1 更新 `src/App.tsx`：集成 ThemeProvider + HeroSection，移除现有占位内容
- [x] 4.2 配置 Vite `base` 路径：在 `vite.config.ts` 中设置 `base: '/my-website/'`
- [x] 4.3 运行 `npm run build` 验证构建成功，运行 `npm run dev` 验证 Hero 在浏览器中正常显示
