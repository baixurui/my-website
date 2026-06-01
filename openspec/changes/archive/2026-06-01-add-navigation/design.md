## Context

站点当前仅有 HeroSection 一个页面区域，theme toggle 临时挂在 Hero 右下角。需要添加全局导航栏作为页面骨架，同时将 theme toggle 迁移到合理位置。导航栏需要与现有的粒子背景、主题系统和平滑滚动机制协同工作。

## Goals / Non-Goals

**Goals:**
- 固定在页面顶部的导航栏，左侧 logo/名字，右侧导航链接
- 滚动驱动的背景模糊效果：页面顶部时透明，滚下后显示 backdrop-blur + 半透明背景
- 导航链接锚点跳转（`#home`、`#projects`、`#contact`），利用已有 `scroll-behavior: smooth`
- Theme toggle 从 HeroSection 迁移到 Navbar
- 移动端：链接收起为汉堡菜单，点击展开

**Non-Goals:**
- 不做搜索、多级下拉菜单、用户登录注册
- 不做导航链接的当前页高亮（active link detection）
- 不做 `#projects` 和 `#contact` 区域的内容实现

## Decisions

### D1: 滚动检测使用自定义 `useScrollPosition` hook

**考虑过的替代方案：**
- Intersection Observer：适合检测某个元素是否在视口内，但对「滚动距离 > 阈值」的逻辑过于间接
- `scroll` 事件 + throttle：简单直接

**选择理由：** 只需判断 `scrollY > 50` 切换一个 boolean，不需要 Intersection Observer 的复杂度。使用 `useEffect` + `scroll` 事件监听 + `requestAnimationFrame` 节流，开销极小。

### D2: Navbar z-index 设为 50

```
z-50:  Navbar (fixed, top-0)
z-30:  (theme toggle 移出，此 z 层空出)
z-20:  HeroContent
z-10:  vignette gradient
z-0:   ParticleCanvas
```

Navbar 在所有内容之上。HeroSection 的 theme toggle 按钮及相关 z-30 样式全部移除。

### D3: 移动端使用汉堡菜单，单层展开

```
Desktop (> 768px):   [Logo]              [首页  项目  联系我  ☀]
Mobile (< 768px):    [Logo]                              [☀  ☰]
                     (点击 ☰ 展开) →    [首页]
                                        [项目]
                                        [联系我]
```

展开面板为垂直排列的链接列表，点击任一链接后面板自动收起。使用 React `useState` 控制展开/收起，无需第三方库。

### D4: 背景模糊渐变策略

```
scrollY = 0:
  bg-transparent, no backdrop-blur
  → 粒子背景完全可见

scrollY > 50:
  bg-white/70 dark:bg-gray-950/70 + backdrop-blur-md
  → 玻璃态效果，导航栏与背景分离

过渡使用 CSS transition: backdrop-filter 0.3s ease
```

两个状态之间用 Tailwind 的 `transition-colors` 实现平滑过渡。`backdrop-blur` 的过渡需要 CSS `transition` 属性手动指定。

### D5: Theme toggle 直接复用 `useTheme` hook

Navbar 导入 `useTheme`，渲染与 HeroSection 中原有 toggle 相同的按钮（仅位置和样式微调）。HeroSection 中移除 toggle 相关代码（import、渲染、z-30）。

## Risks / Trade-offs

- **[移动端汉堡菜单]** → `aria-expanded` + `aria-controls` 确保可访问性。面板展开时焦点应自动移入第一个链接。
- **[z-index 堆叠]** → Navbar z-50 确保高于一切内容。未来添加 modal/drawer 时需使用 z-[60] 以上。
- **[scroll 事件性能]** → `requestAnimationFrame` 节流确保不在主线程上触发多余渲染。`<meta viewport>` 中无 `user-scalable=no`，不影响默认行为。
- **[backdrop-blur 浏览器兼容]** → Firefox 默认支持 `backdrop-filter`，Safari 需 `-webkit-backdrop-filter`（Tailwind v4 自动处理前缀）。
