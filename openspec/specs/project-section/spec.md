# project-section Specification

## Purpose
TBD - created by archiving change add-project-section. Update Purpose after archive.
## Requirements
### Requirement: 项目 Section 结构与锚点

系统 SHALL 在 Hero Section 下方渲染一个项目展示区域，并作为 `#projects` 锚点的跳转目标。

#### Scenario: 用户通过 Hero CTA 跳转到项目区

- **WHEN** 用户点击 Hero Section 中的 "查看我的项目" CTA 按钮
- **THEN** 页面平滑滚动到项目展示区（`#projects` 锚点）
- **THEN** 项目展示区顶部与页面顶部保持适当的间距（非贴顶）

#### Scenario: 用户通过导航栏跳转到项目区

- **WHEN** 用户在导航栏中点击 "项目" 链接
- **THEN** 页面平滑滚动到 `#projects` 锚点位置

### Requirement: 项目卡片展示

系统 SHALL 以卡片式布局展示至少 4 个项目，每张卡片包含项目截图、名称、简介和 GitHub 链接。

#### Scenario: 用户浏览项目卡片

- **WHEN** 用户滚动到项目展示区
- **THEN** 页面显示至少 4 张项目卡片
- **THEN** 每张卡片包含：项目截图（`<img>`）、项目名称、项目简介文字、GitHub 链接

#### Scenario: 项目缺少截图时的退化

- **WHEN** 某个项目的截图图片加载失败或不存在
- **THEN** 卡片中截图区域显示带渐变色背景的占位块
- **THEN** 项目名称和简介仍然正常显示

#### Scenario: 项目缺少 GitHub 链接时的退化

- **WHEN** 某个项目暂无 GitHub 仓库链接
- **THEN** 该项目的 GitHub 链接按钮不渲染
- **THEN** 卡片其余内容（截图、名称、简介）正常显示

### Requirement: 鼠标悬浮微特效

系统 SHALL 在鼠标悬浮于项目卡片时触发轻微的视觉特效。

#### Scenario: 桌面端鼠标悬浮

- **WHEN** 用户在桌面端将鼠标悬停在项目卡片上
- **THEN** 卡片微微上浮（向上平移 4px）
- **THEN** 卡片阴影增强
- **THEN** 过渡动画持续约 200ms，使用 ease 缓动

#### Scenario: 移动端触摸

- **WHEN** 用户在触摸设备上点击或触碰项目卡片
- **THEN** 卡片不发生持续的悬浮状态变化（触摸设备无 hover 态）

### Requirement: 响应式布局

系统 SHALL 根据屏幕宽度调整项目卡片的列数。

#### Scenario: 桌面端 2 列布局

- **WHEN** 屏幕宽度 ≥ 768px
- **THEN** 项目卡片以 2 列网格排列

#### Scenario: 移动端 1 列布局

- **WHEN** 屏幕宽度 < 768px
- **THEN** 项目卡片以 1 列垂直堆叠排列

### Requirement: 图片懒加载

系统 SHALL 对所有项目截图使用浏览器原生懒加载。

#### Scenario: 项目截图懒加载

- **WHEN** 页面首次加载且项目展示区尚未进入视口
- **THEN** 项目截图不立即加载
- **THEN** 用户滚动到项目区附近时，截图才开始加载（浏览器原生 `loading="lazy"` 行为）

