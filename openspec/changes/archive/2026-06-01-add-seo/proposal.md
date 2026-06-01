## Why

站点上线后需要被搜索引擎正确索引。当前 `index.html` 仅有一个占位 title "my-website"，缺少 meta description、Open Graph 标签和 robots.txt，搜索引擎无法正确理解页面内容。站点内容已基本就绪（Hero、项目区、关于我），是时候做 SEO 基础建设。

## What Changes

- 设置 `<title>` 为有意义的页面标题（"白白白 — 全栈工程师"）
- 添加 `<meta name="description">` 页面描述
- 添加 Open Graph 标签（`og:title`、`og:description`、`og:image`、`og:type`）用于社交分享预览
- 在 `public/` 目录下添加 `robots.txt`，允许所有爬虫索引
- 审查并修复现有组件中的语义化 HTML 问题（如有 `aria-*` 缺失或标签使用不当）

## Capabilities

### New Capabilities

- `seo`: 搜索引擎优化基础配置，包括页面元数据（title/meta/OG）、robots.txt 爬虫策略、语义化 HTML 审查

### Modified Capabilities

（无）

## Impact

- 修改文件：`index.html`（title + meta + OG tags）
- 新增文件：`public/robots.txt`
- 审查（可能修改）：现有组件中的语义化 HTML 使用情况
- 无新增第三方依赖

## Out of Scope

- 不做 sitemap.xml 生成
- 不做结构化数据（JSON-LD / Schema.org）
- 不做社交媒体追踪像素
