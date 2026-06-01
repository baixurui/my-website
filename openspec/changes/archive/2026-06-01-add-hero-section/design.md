## Context

个人品牌站目前只有一个占位的 "My Website" 欢迎语。需要添加 Hero Section 作为首屏入口。技术栈为 React 19 + TypeScript (strict) + Tailwind CSS v4 + Vite 8，部署于 GitHub Pages (`/my-website/`)。项目约束要求首屏 < 2 秒、响应式适配、支持亮/暗模式。

## Goals / Non-Goals

**Goals:**
- 提供全屏高度的 Hero 区域，居中展示姓名、职业、一句话介绍
- Canvas 粒子背景作为装饰层，叠加在 CSS 渐变底之上
- 支持亮色/暗色模式，Hero 各层随主题切换
- 粒子系统性能可控，不影响首屏加载指标
- CTA 按钮可跳转到项目区（`#projects` 锚点）

**Non-Goals:**
- 不做入场动画或滚动驱动的动效
- 不做导航栏（theme toggle 暂放在 Hero 内作为过渡方案）
- 不做 `#projects` 目标区的内容
- 不引入第三方粒子/动画库

## Decisions

### D1: Canvas 粒子采用自定义实现，不引入第三方库

**考虑过的替代方案：**
- `@tsparticles/react`：功能强大但增加 ~60 KB bundle，且粒子样式模板化，缺乏个人品牌所需的独特性
- Three.js / WebGL：实现节点连线效果需要额外 shader 代码，对此场景过度
- 纯 CSS 动画：无法实现节点+连线交互感

**选择理由：** Canvas 2D API 是浏览器原生能力，零依赖。约 100 行代码即可实现节点浮动 + 近距离连线效果，完全控制视觉风格。

### D2: 粒子背景使用独立 Canvas 层 + CSS 渐变叠加

```
┌──────────────────────────────────────┐
│  z-20: HeroContent (文字 + CTA)      │
│  z-10: Gradient Overlay (CSS div)    │
│  z-0:  ParticleCanvas (<canvas>)     │
└──────────────────────────────────────┘
```

Canvas 负责绘制粒子和连线，CSS 渐变层叠加在 Canvas 之上提供深度感。两层分别控制，粒子数量/颜色和渐变方向互不影响。亮/暗模式切换时同时更新粒子颜色和渐变色。

### D3: Theme 使用 Tailwind v4 class 策略 + localStorage 持久化

```
初始化流程:
  1. <head> 内 inline script 在 DOM 渲染前执行
  2. 检查 localStorage('theme') → 'dark' | 'light'
  3. 如无记录，fallback 到 prefers-color-scheme
  4. 立即给 <html> 添加 dark class
  5. React 挂载后，useTheme hook 接管读写
```

**选择理由：** Tailwind v4 的 `dark:` 前缀依赖 `<html>` 上的 `dark` class。inline script 可避免亮/暗切换时的闪烁（FOUC）。localStorage 保留用户选择，系统偏好作为后备。

### D4: useParticleSystem hook 封装所有 Canvas 逻辑

Hook 职责：
- 创建和管理 `requestAnimationFrame` 渲染循环
- 初始化粒子数组（位置、速度、半径）
- 每一帧更新位置 + 绘制节点 + 绘制近距离连线
- 监听 `resize` 事件，debounce 后重建 Canvas 尺寸
- 监听 `prefers-reduced-motion` 媒体查询变更
- 返回 `canvasRef` 供组件挂载

**选择理由：** 将 Canvas 逻辑从 React 组件中分离，组件只需 `<canvas ref={canvasRef} />`。Hook 可独立测试，组件保持简洁。

### D5: 粒子颜色使用 CSS 变量，通过 `dark` class 切换

```css
:root {
  --particle-color: 51 65 85;        /* slate-700 */
  --particle-bg: 248 250 252;        /* slate-50 */
}
.dark {
  --particle-color: 0 255 255;       /* cyan */
  --particle-bg: 10 10 10;           /* near-black */
}
```

Canvas 读取 CSS 变量值，`dark` class 变化时粒子颜色在下一帧自动更新，无需 React state 参与 Canvas 重绘。

## Risks / Trade-offs

- **[Canvas 兼容性]** → Canvas 2D API 覆盖率 > 97%（caniuse）。JS 禁用或 Canvas 不支持时，CSS 渐变底仍然可见，文字内容不受影响。
- **[移动端性能]** → 屏幕宽度 < 768px 时粒子数量减少 50%，`devicePixelRatio > 2` 时使用 2x 而非实际值。
- **[prefers-reduced-motion]** → 检测到该偏好时跳过粒子动画，仅显示 CSS 渐变背景。
- **[dvh 兼容性]** → `dvh` 单位在旧浏览器不支持。使用 `100vh` 作为 fallback：`min-h-screen`（Tailwind 使用 `100vh`），同时在 `<meta viewport>` 已有 `viewport-fit=cover` 时补充 `min-h-dvh`。
- **[Theme toggle 位置不理想]** → 长期应移至导航栏，但目前无 nav。Toggling 按钮放在 Hero 右下角固定位置，后续迁移成本低。
