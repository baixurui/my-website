# Tasks: add-navigation

## 1. 基础设施（业务逻辑）

- [x] 1.1 创建 `useScrollPosition` hook（`src/hooks/useScrollPosition.ts`）：监听 `scroll` 事件，使用 `requestAnimationFrame` 节流，返回当前 `scrollY` 值。组件卸载时清理事件监听。

## 2. Navbar UI 组件

- [x] 2.1 创建 `Navbar` 组件基本结构（`src/components/navigation/Navbar.tsx`）：`<nav>` 语义标签，`fixed top-0` 定位，z-50，左右布局（左侧名字 + 右侧链接列表），链接使用锚点 `#home`、`#projects`、`#contact`
- [x] 2.2 为 Navbar 添加滚动驱动背景模糊：使用 `useScrollPosition`，当 `scrollY > 50` 时切换 CSS 类（`bg-transparent` → `bg-white/70 dark:bg-gray-950/70 backdrop-blur-md`），添加 `transition` 平滑过渡
- [x] 2.3 为 Navbar 添加移动端汉堡菜单：屏幕宽度 < 768px 时隐藏链接，显示汉堡按钮（☰），点击展开垂直链接面板，点击链接后自动收起。添加 `aria-expanded`、`aria-controls` 可访问性属性
- [x] 2.4 将 theme toggle 按钮集成到 Navbar 右侧：导入 `useTheme` hook，渲染切换按钮（☀/☾），添加 `aria-label`

## 3. 集成与清理

- [x] 3.1 从 `HeroSection.tsx` 中移除 theme toggle 按钮：删除 toggle 按钮元素、`useTheme` import、相关 `z-30` 定位样式
- [x] 3.2 更新 `src/App.tsx`：在 `<ThemeProvider>` 内的 `<HeroSection>` 之前插入 `<Navbar />`
- [x] 3.3 运行 `npm run build` 验证构建成功，运行 `npm run dev` 验证导航栏在浏览器中正常显示（桌面端 + 移动端响应式、滚动模糊、锚点跳转）
