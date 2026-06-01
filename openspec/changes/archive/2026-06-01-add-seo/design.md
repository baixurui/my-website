## Context

站点面向公开访问，需确保搜索引擎能正确抓取和索引。GitHub Pages 托管，无服务端渲染，所有 SEO 标签必须在静态 HTML 中提供。robots.txt 放置在 `public/` 目录下，Vite 构建时直接复制到 `dist/`。

## Goals / Non-Goals

**Goals:**
- `<title>` 设置为描述性标题
- `<meta name="description">` 提供页面摘要
- Open Graph 标签支持社交分享（微信、Twitter、LinkedIn 等）
- robots.txt 放在 `public/` 根目录
- 审查组件语义化标签，修复不符合标准的地方

**Non-Goals:**
- 不做 sitemap、JSON-LD、社交媒体追踪

## Decisions

### D1: Meta 标签直接写在 `index.html` 中

Vite 的 `index.html` 是入口模板，构建时原样复制到 `dist/`。meta 标签写在 `<head>` 中无需任何插件或运行时注入。React Helmet 等库对此场景过度——我们的页面是 SPA 单页，不需要动态切换 head。

### D2: robots.txt 内容

```
User-agent: *
Allow: /

Sitemap: https://<username>.github.io/my-website/sitemap.xml
```

允许所有爬虫完全访问。Sitemap 行留作占位（当前不做 sitemap，但 URL 已预留以便后续添加时无需修改 robots.txt）。

### D3: Open Graph 标签

```html
<meta property="og:title" content="白白白 — 全栈工程师" />
<meta property="og:description" content="专注于构建高性能 Web 应用..." />
<meta property="og:image" content="https://.../og-image.png" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://...github.io/my-website/" />
```

OG 图片建议使用 1200×630 分辨率的站点预览图。当前阶段使用占位路径，后续制作实际图片后替换。

### D4: 语义化 HTML 审查清单

审查以下要点：
- `<nav>` 已用于导航栏 ✓（已实现）
- `<section>` 已用于各页面区域 ✓（已实现）
- `<article>` 已用于项目卡片 ✓（已实现）
- `<main>` 包裹主要内容区域 ✗（当前缺失）→ 需在 App.tsx 中添加
- `<h1>` 层级：Hero 中的姓名应为 `<h1>`，项目标题应为 `<h2>` → 需审查调整
- `<footer>` 不存在 — 但 footer 不在当前 scope，留待后续

## Risks / Trade-offs

- **[OG 图片不存在]** → 社交分享时无预览图，但不影响 SEO。后续可制作实际截图替换。
- **[SPA 限制]** → 搜索引擎对 SPA 的抓取能力已显著提升（Google 可执行 JS），但纯静态 meta 标签始终是基础保障。
