# Tasks: add-seo

## 1. SEO 配置

- [x] 1.1 更新 `index.html`：替换 `<title>` 为 "白白白 — 全栈工程师"，添加 `<meta name="description">`，添加 Open Graph 标签（og:title、og:description、og:image、og:type、og:url）
- [x] 1.2 创建 `public/robots.txt`：允许所有爬虫（`User-agent: *` / `Allow: /`），预留 Sitemap 占位行

## 2. 语义化审查与修复

- [x] 2.1 审查 `src/App.tsx`：添加 `<main>` 标签包裹 HeroSection/ProjectSection/AboutSection
- [x] 2.2 审查 HeroSection、ProjectSection、AboutSection、Navbar 中的标题层级：Hero `h1` → 项目/关于 `h2`，确保 `<h1>` 唯一

## 3. 验证

- [x] 3.1 运行 `npm run build` 验证构建成功，检查 `dist/` 中 robots.txt 存在且 meta 标签正确
