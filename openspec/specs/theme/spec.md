# Theme

## Purpose

管理系统亮色/暗色主题模式，通过 `<html>` 上的 `dark` class 驱动 Tailwind CSS 样式切换。提供防闪烁（anti-FOUC）机制和用户偏好持久化（localStorage + 系统偏好后备）。

## Requirements

### Requirement: 主题状态管理

系统 SHALL 支持亮色和暗色两种主题模式，并在 `<html>` 元素上维护 `dark` class 以驱动 Tailwind CSS 的暗色模式样式。

#### Scenario: 首次加载时使用系统偏好

- **WHEN** 用户首次访问网站（localStorage 中无 `theme` 记录）
- **THEN** 系统检测 `prefers-color-scheme` 媒体查询
- **THEN** 若系统偏好为暗色，`<html>` 添加 `dark` class
- **THEN** 若系统偏好为亮色，`<html>` 不添加 `dark` class

#### Scenario: 首次加载时使用已保存的选择

- **WHEN** 用户之前选择过主题模式（localStorage 中有 `theme` 记录）
- **THEN** 系统使用 localStorage 中的值（`'dark'` 或 `'light'`）
- **THEN** 忽略系统偏好设置

### Requirement: 主题切换

系统 SHALL 提供一个主题切换按钮，允许用户在亮色和暗色模式之间切换。

#### Scenario: 从亮色切换到暗色

- **WHEN** 用户当前处于亮色模式并点击主题切换按钮
- **THEN** `<html>` 添加 `dark` class
- **THEN** localStorage 中 `theme` 值更新为 `'dark'`
- **THEN** 页面所有使用 `dark:` 前缀的 Tailwind 样式生效

#### Scenario: 从暗色切换到亮色

- **WHEN** 用户当前处于暗色模式并点击主题切换按钮
- **THEN** `<html>` 移除 `dark` class
- **THEN** localStorage 中 `theme` 值更新为 `'light'`
- **THEN** 页面恢复亮色样式

### Requirement: 防闪烁（Anti-FOUC）

系统 SHALL 在 React 渲染前通过 inline script 设置 `dark` class，防止亮/暗模式切换时出现明显的闪烁。

#### Scenario: 暗色模式下页面加载

- **WHEN** localStorage 中 `theme` 为 `'dark'`，用户刷新页面
- **THEN** `<head>` 中的 inline script 在 DOM 渲染前执行
- **THEN** `<html>` 在浏览器首次绘制前已拥有 `dark` class
- **THEN** 页面不会出现短暂亮色闪烁

#### Scenario: JavaScript 禁用时的退化

- **WHEN** 浏览器禁用 JavaScript
- **THEN** inline script 不会执行，但也不会有闪烁
- **THEN** 主题切换按钮不可见/不可用
- **THEN** 页面以浏览器默认样式呈现（无 `dark` class）

### Requirement: 主题切换按钮可访问性

系统 SHALL 确保主题切换按钮对键盘和屏幕阅读器用户可访问。

#### Scenario: 屏幕阅读器识别切换按钮

- **WHEN** 屏幕阅读器访问主题切换按钮
- **THEN** 按钮具有描述性 `aria-label`（如 "切换到暗色模式" / "切换到亮色模式"）
- **THEN** 按钮角色为 `button`，可通过键盘激活

#### Scenario: 键盘操作

- **WHEN** 用户使用 Tab 键聚焦到主题切换按钮
- **THEN** 按钮显示可见的 focus ring
- **THEN** 用户按 Enter 或 Space 键触发主题切换
