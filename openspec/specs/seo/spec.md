# SEO

## Purpose

为站点提供基础的搜索引擎优化配置，包括页面元数据（title/description/OG tags）、robots.txt 爬虫策略和语义化 HTML 结构，确保搜索引擎能正确抓取和索引页面内容。

## Requirements

### Requirement: 页面元数据

系统 SHALL 在 HTML `<head>` 中提供描述性的 title 和 meta description 标签。

#### Scenario: 搜索引擎抓取页面

- **WHEN** 搜索引擎爬虫访问网站
- **THEN** `<title>` 包含 "白白白 — 全栈工程师"
- **THEN** `<meta name="description">` 包含页面描述文字
- **THEN** `<meta name="viewport">` 存在（已配置，保持不变）

#### Scenario: 社交平台分享

- **WHEN** 用户在微信/Twitter/LinkedIn 等平台粘贴网站链接
- **THEN** 平台抓取到 `og:title`、`og:description`、`og:image`、`og:type` Open Graph 标签
- **THEN** 分享预览卡片显示标题和描述

### Requirement: robots.txt

系统 SHALL 在站点根目录提供 robots.txt 文件，允许搜索引擎爬虫索引。

#### Scenario: 爬虫访问 robots.txt

- **WHEN** 搜索引擎爬虫请求 `/robots.txt`
- **THEN** 返回 `User-agent: *` 和 `Allow: /` 指令
- **THEN** 爬虫被允许索引站点所有页面

### Requirement: 语义化 HTML

系统 SHALL 使用语义化 HTML 标签构建页面结构，提升可访问性和 SEO。

#### Scenario: 页面结构审查

- **WHEN** 审查页面 HTML 结构
- **THEN** 页面包含 `<main>` 标签包裹主内容区
- **THEN** 导航使用 `<nav>` 标签
- **THEN** 各内容区块使用 `<section>` 标签
- **THEN** 独立的文章/卡片使用 `<article>` 标签
- **THEN** 标题层级合理（`<h1>` 唯一，`<h2>` 用于区块标题）
