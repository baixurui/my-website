# Particle Background

## Purpose

在 Hero 区域背景层使用 Canvas 绘制动态科技粒子效果（浮动节点 + 近距离连线），通过 CSS 变量适配亮色/暗色模式。包含性能优化策略（visibility 暂停、移动端降密度、reduced-motion 尊重）。

## Requirements

### Requirement: Canvas 粒子渲染

系统 SHALL 在 Hero 区域背景层使用 Canvas 绘制动态粒子效果，包括浮动节点和近距离节点之间的连线。

#### Scenario: 粒子背景正常渲染

- **WHEN** 页面加载完成且 JavaScript 可用
- **THEN** Hero 区域背景显示 Canvas 元素
- **THEN** Canvas 中绘制有多个浮动粒子节点
- **THEN** 距离接近的粒子之间有半透明连线

#### Scenario: Canvas 不支持或 JavaScript 禁用时的退化

- **WHEN** 浏览器不支持 Canvas API 或 JavaScript 被禁用
- **THEN** Hero 背景显示 CSS 静态渐变背景作为 fallback
- **THEN** 文字内容和 CTA 按钮正常可见

### Requirement: 粒子暗色/亮色模式适配

系统 SHALL 根据当前主题模式切换粒子和背景颜色。

#### Scenario: 暗色模式粒子颜色

- **WHEN** `<html>` 上有 `dark` class
- **THEN** 粒子颜色为青色/蓝色系
- **THEN** Canvas 背景色为深色（近黑色）

#### Scenario: 亮色模式粒子颜色

- **WHEN** `<html>` 上没有 `dark` class
- **THEN** 粒子颜色为深灰色系
- **THEN** Canvas 背景色为浅色

### Requirement: 性能优化

系统 SHALL 在特定条件下降低或停止粒子动画以优化性能。

#### Scenario: 标签页不可见时暂停动画

- **WHEN** 用户切换到其他浏览器标签页（`visibilitychange` 事件触发且 `document.hidden === true`）
- **THEN** Canvas 的 `requestAnimationFrame` 循环暂停
- **THEN** 用户切换回标签页时恢复动画

#### Scenario: 用户偏好减少动画

- **WHEN** 用户系统开启了 `prefers-reduced-motion`
- **THEN** Canvas 粒子动画不运行
- **THEN** Hero 背景显示 CSS 静态渐变

#### Scenario: 移动端降低粒子密度

- **WHEN** 设备屏幕宽度 < 768px
- **THEN** 粒子数量相比桌面端减少约 50%

### Requirement: Canvas 响应式尺寸

系统 SHALL 在窗口尺寸变化时重新适配 Canvas 画布尺寸。

#### Scenario: 窗口 resize

- **WHEN** 用户调整浏览器窗口大小
- **THEN** Canvas 画布尺寸在 resize 结束后重新计算（debounce 150ms）
- **THEN** 粒子系统在新的画布范围内正常渲染

#### Scenario: Retina 屏幕清晰渲染

- **WHEN** 设备的 `devicePixelRatio` > 1
- **THEN** Canvas 内部分辨率按 `devicePixelRatio` 倍数提升（最大 2x）
- **THEN** 粒子边缘清晰无锯齿

### Requirement: Canvas 可访问性

系统 SHALL 将 Canvas 背景标记为装饰性内容，不影响屏幕阅读器用户体验。

#### Scenario: 屏幕阅读器忽略 Canvas

- **WHEN** 屏幕阅读器访问 Hero 区域
- **THEN** Canvas 元素具有 `aria-hidden="true"` 属性
- **THEN** 屏幕阅读器不尝试解读 Canvas 内容
- **THEN** 文字内容（姓名、职业、介绍、CTA）仍然可被阅读
