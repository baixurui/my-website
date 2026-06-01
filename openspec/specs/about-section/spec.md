# about-section Specification

## Purpose
TBD - created by archiving change add-about-section. Update Purpose after archive.
## Requirements
### Requirement: 关于我区域结构

系统 SHALL 在项目展示区下方渲染一个关于我区域，包含个人照片、简介文字和品牌标签。

#### Scenario: 用户滚动到关于我区域

- **WHEN** 用户滚动页面到项目区下方
- **THEN** 页面显示关于我区域（`#about` 锚点）
- **THEN** 区域标题为 "关于我"
- **THEN** 区域包含左侧照片和右侧 3 段简介文字
- **THEN** 区域下方显示品牌标签 "赋范空间"

### Requirement: 响应式布局

系统 SHALL 根据屏幕宽度调整关于我区域的布局。

#### Scenario: 桌面端左右排列

- **WHEN** 屏幕宽度 ≥ 768px
- **THEN** 照片在左侧（约 40% 宽度），文字在右侧（约 60% 宽度）

#### Scenario: 移动端上下堆叠

- **WHEN** 屏幕宽度 < 768px
- **THEN** 照片在上方，简介文字在下方，品牌标签在最下方

### Requirement: 照片加载失败回退

系统 SHALL 在个人照片加载失败时显示占位图，不破坏页面布局。

#### Scenario: 照片文件不存在或加载失败

- **WHEN** 照片文件无法加载（404 或网络错误）
- **THEN** 照片区域显示 SVG 占位图（灰色人像轮廓）
- **THEN** 布局不发生位移或变形
- **THEN** 其余内容（简介、品牌标签）正常显示

### Requirement: 图片懒加载

系统 SHALL 对个人照片使用浏览器原生懒加载。

#### Scenario: 照片在视口外时不加载

- **WHEN** 页面首次加载且关于我区域尚未进入视口
- **THEN** 照片不立即加载
- **THEN** 用户滚动到附近时浏览器开始加载照片

