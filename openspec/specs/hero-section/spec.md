# Hero Section

## Purpose

提供全屏高度的 Hero 首屏区域，居中展示用户姓名、职业和一句话介绍，包含 CTA 按钮引导访客跳转到项目区。支持亮色/暗色模式适配。

## Requirements

### Requirement: Hero 区域展示

系统 SHALL 在页面首屏渲染一个全屏高度的 Hero 区域，垂直水平居中展示用户姓名、职业和一句话介绍。

#### Scenario: 用户首次访问页面

- **WHEN** 用户在浏览器中打开网站
- **THEN** 页面首屏显示全屏高度的 Hero 区域
- **THEN** Hero 区域垂直水平居中显示姓名（大字标题）、职业（副标题）、一句话介绍（正文）

#### Scenario: 响应式布局 — 移动端

- **WHEN** 用户在宽度 < 640px 的设备上访问
- **THEN** Hero 区域依然占据全屏高度
- **THEN** 文字大小按 Tailwind 响应式断点缩小（标题 `text-3xl` → `text-5xl` @ sm+）

#### Scenario: 视口高度不足

- **WHEN** 视口高度小于 500px（如横屏手机或键盘弹出）
- **THEN** Hero 区域最小高度为视口高度（`min-h-screen`），内容不被裁剪
- **THEN** 内容可向下滚动查看完整信息

### Requirement: CTA 按钮

系统 SHALL 在 Hero 区域提供一个 CTA 按钮，点击后跳转到项目区域。

#### Scenario: 用户点击 CTA 按钮

- **WHEN** 用户点击 "查看我的项目" CTA 按钮
- **THEN** 页面平滑滚动到 `#projects` 锚点位置

#### Scenario: CTA 按钮可访问性 — 键盘导航

- **WHEN** 用户使用 Tab 键导航到 CTA 按钮
- **THEN** 按钮具有可见的 focus ring 样式
- **THEN** 用户按下 Enter 键触发跳转行为

#### Scenario: `#projects` 锚点不存在时的退化行为

- **WHEN** 用户点击 CTA 按钮但页面中不存在 `#projects` 元素
- **THEN** 页面不发生滚动，也不抛出异常

### Requirement: 亮色/暗色模式适配

系统 SHALL 根据当前主题模式调整 Hero 区域的文字颜色和背景样式。

#### Scenario: 暗色模式下 Hero 展示

- **WHEN** 当前主题为暗色模式（`<html>` 上有 `dark` class）
- **THEN** Hero 文字为浅色（`text-white` 或等价值）
- **THEN** Hero 背景区域为深色

#### Scenario: 亮色模式下 Hero 展示

- **WHEN** 当前主题为亮色模式（`<html>` 上没有 `dark` class）
- **THEN** Hero 文字为深色（`text-gray-900` 或等价值）
- **THEN** Hero 背景区域为浅色
