# navigation Specification

## Purpose
TBD - created by archiving change add-navigation. Update Purpose after archive.
## Requirements
### Requirement: 导航栏结构与布局

系统 SHALL 在页面顶部渲染一个固定导航栏，左侧展示品牌标识（名字或 logo），右侧展示导航链接列表。

#### Scenario: 用户访问任意页面

- **WHEN** 用户打开网站
- **THEN** 页面顶部显示固定导航栏（`position: fixed, top: 0`）
- **THEN** 导航栏左侧显示 "白白白" 作为品牌标识
- **THEN** 导航栏右侧显示三个链接：首页、项目、联系我

#### Scenario: 响应式布局 — 移动端

- **WHEN** 设备屏幕宽度 < 768px
- **THEN** 右侧导航链接隐藏，显示汉堡菜单按钮（☰）
- **THEN** 点击汉堡按钮后展开垂直链接列表
- **THEN** 点击任一链接后面板自动收起

### Requirement: 锚点跳转

系统 SHALL 通过锚点链接实现导航栏到各页面 Section 的平滑滚动跳转。

#### Scenario: 点击导航链接跳转

- **WHEN** 用户点击导航栏中的 "项目" 链接
- **THEN** 页面平滑滚动到 `#projects` 锚点位置
- **WHEN** 用户点击 "联系我" 链接
- **THEN** 页面平滑滚动到 `#contact` 锚点位置
- **WHEN** 用户点击 "首页" 链接
- **THEN** 页面平滑滚动到 `#home` 锚点位置（页面顶部）

#### Scenario: 锚点目标不存在时的退化行为

- **WHEN** 用户点击导航链接但页面上不存在对应的锚点元素
- **THEN** 页面不发生滚动
- **THEN** 不抛出异常，不影响其他导航功能

### Requirement: 滚动驱动的背景模糊

系统 SHALL 根据页面滚动位置动态调整导航栏背景的透明度和模糊效果。

#### Scenario: 页面在顶部时导航栏透明

- **WHEN** 页面滚动位置 Y = 0（在顶部）
- **THEN** 导航栏背景为透明（`bg-transparent`）
- **THEN** 导航栏无 backdrop-blur 效果

#### Scenario: 页面向下滚动后导航栏启用模糊

- **WHEN** 页面滚动位置 Y > 50px
- **THEN** 导航栏背景变为半透明白色（亮色模式）或半透明深色（暗色模式）
- **THEN** 导航栏启用 `backdrop-blur-md` 模糊效果
- **THEN** 背景透明度和模糊效果的切换使用 CSS transition 平滑过渡（`transition-colors` + `transition-[backdrop-filter]`）

### Requirement: 主题切换按钮

系统 SHALL 在导航栏右侧提供主题切换按钮，允许用户在亮色和暗色模式之间切换。

#### Scenario: 点击主题切换按钮

- **WHEN** 用户在导航栏中点击主题切换按钮
- **THEN** 主题在亮色和暗色之间切换（复用现有 `useTheme` hook）
- **THEN** 按钮图标随主题变化（暗色模式显示 ☀，亮色模式显示 ☾）

#### Scenario: 主题切换按钮可访问性

- **WHEN** 屏幕阅读器访问主题切换按钮
- **THEN** 按钮具有描述性 `aria-label`（"切换到暗色模式" / "切换到亮色模式"）
- **THEN** 按钮可通过键盘（Tab → Enter/Space）激活

### Requirement: 移动端汉堡菜单可访问性

系统 SHALL 确保移动端汉堡菜单对键盘和屏幕阅读器用户可访问。

#### Scenario: 汉堡菜单展开/收起

- **WHEN** 用户点击汉堡菜单按钮
- **THEN** 按钮的 `aria-expanded` 属性反映当前展开状态
- **THEN** 展开时 `aria-expanded="true"`，收起时 `aria-expanded="false"`
- **THEN** 按钮的 `aria-controls` 指向导航链接面板的 `id`

#### Scenario: 键盘操作汉堡菜单

- **WHEN** 用户使用 Tab 键聚焦到汉堡菜单按钮
- **THEN** 按钮显示可见的 focus ring
- **THEN** 用户按 Enter 或 Space 键展开/收起导航面板
- **THEN** 展开后面板内第一个链接自动获得焦点

