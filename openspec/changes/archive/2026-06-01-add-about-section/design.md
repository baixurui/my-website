## Context

站点已有 Hero、项目展示区，缺少个人介绍。需要在项目区下方添加"关于我"Section。照片使用本地静态资源，简介文字为静态内容，品牌标签为固定文本。

## Goals / Non-Goals

**Goals:**
- 左右分栏：桌面端照片在左侧 40% 宽度，文字在右侧 60%；移动端上下堆叠
- 照片缺失时使用 SVG 占位图，不破坏布局
- 3 段简介文字 + 底部品牌标签
- `id="about"` 锚点
- 图片懒加载

**Non-Goals:**
- 不做联系表单
- 不做技能条/时间线等复杂排版
- 不引入第三方 UI 库

## Decisions

### D1: 布局使用 CSS Grid

```
Desktop: grid-cols-[2fr_3fr]  → 照片 40% : 文字 60%
Mobile:  grid-cols-1           → 上下堆叠
```

**选择理由：** Tailwind 原生支持，语义清晰。相比 flexbox，Grid 在响应式断点切换时更直观（只需改 `grid-template-columns`）。

### D2: 照片缺失回退

```tsx
<img
  src="/my-website/images/avatar.jpg"
  alt="个人照片"
  loading="lazy"
  onError={(e) => {
    // 替换为 SVG 占位图
    e.currentTarget.src = 'data:image/svg+xml,...'
  }}
/>
```

使用 `onError` 钩子而非 state 切换——更少的代码，同样的效果。占位图为灰色圆形人像轮廓 SVG。

### D3: 简介数据使用内联静态文本

3 段文字直接写在 JSX 中，不需要数据层抽象。文字内容为硬编码的中文段落。

### D4: 品牌标签使用圆角 pill 样式

```
┌──────────┐
│ 赋范空间  │
└──────────┘
```

使用 `inline-block rounded-full px-4 py-2 bg-gray-900 text-white dark:bg-white dark:text-gray-900` 实现 pill 标签效果，响应亮/暗模式。

## Risks / Trade-offs

- **[照片不存在]** → `onError` 回退到 SVG 占位图，布局不变。
- **[长文本溢出]** → 简介文字区域使用 `max-w-prose` 限制行宽，保证可读性。
