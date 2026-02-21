# Blog 功能说明文档

## 一、项目概述

本项目是一个基于 **Next.js 16 + React 19 + TypeScript** 的个人博客系统，采用 **MDX** 作为内容格式，支持静态页面生成。

### 技术栈

| 技术类别 | 具体技术 |
|---------|---------|
| 前端框架 | Next.js 16.1.6 (App Router) |
| UI库 | React 19.2.3 |
| 语言 | TypeScript 5 |
| 样式 | Tailwind CSS 4 |
| 动画 | Framer Motion 12.34.1 |
| Markdown处理 | next-mdx-remote 6.0.0, gray-matter 4.0.3 |

---

## 二、项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── blog/               # Blog模块
│   │   ├── page.tsx       # Blog列表页
│   │   └── [slug]/page.tsx # Blog详情页(动态路由)
├── components/             # 组件目录
│   └── blog/               # Blog相关组件
├── lib/                    # 工具库
│   ├── mdx.ts              # MDX解析核心逻辑
│   └── mdx-options.ts      # MDX配置
└── data/                   # 数据文件
    └── posts.ts            # 博客文章元数据

content/
└── posts/                  # MDX文章存储目录
```

---

## 三、数据结构

### PostMeta 接口

```typescript
interface PostMeta {
  slug: string;        // 文章slug (唯一标识)
  id: string;          // 与slug相同，用于兼容性
  title: string;       // 文章标题
  date: string;        // 发布日期 (ISO格式)
  summary: string;    // 文章摘要
  category: string;    // 分类
  tags: string[];      // 标签数组
  coverImage?: string; // 封面图片URL
}
```

### MDX Frontmatter 字段

```yaml
---
title: string          # 标题
date: string           # 日期 (YYYY-MM-DD)
summary: string        # 摘要
category: string       # 分类
tags:                  # 标签
  - tag1
  - tag2
coverImage: string     # 封面图路径
---
```

---

## 四、核心功能

### 1. 文章列表展示

- 支持多种视图模式：卡片视图、时间线视图
- 分类筛选功能
- 时间线月份导航

### 2. 分类筛选

支持以下分类：
- 全部
- 深度学习
- 编程
- 医学
- 语言

### 3. 时间线导航

- 按年份分组展示文章
- 月份时间轴，点击可跳转到对应文章
- 支持时间线视图和卡片视图切换

### 4. 文章详情页

- 渲染MDX内容
- 支持代码高亮
- 自动生成目录导航
- 面包屑导航

### 5. 目录导航

- 自动从MDX内容中提取标题
- 支持点击跳转
- 当前章节高亮

### 6. 系列文章

支持文章系列功能：
- `series`: 系列名称
- `seriesOrder`: 系列中的顺序

---

## 五、API 接口

### 核心函数 (src/lib/mdx.ts)

| 函数 | 功能 |
|-----|------|
| `getPostSlugs()` | 获取所有文章的文件名列表 |
| `getPostBySlug(slug)` | 根据slug获取单篇文章(含内容) |
| `getAllPosts()` | 获取所有文章元数据(按日期倒序) |
| `getHeadings(content)` | 从MDX内容中提取目录标题 |

### 辅助函数 (src/data/posts.ts)

| 函数 | 功能 |
|-----|------|
| `getMonthFromDate(date)` | 从日期提取月份 |
| `getUniqueMonths(postsData)` | 获取所有不重复月份 |
| `getPostsByMonth(month, postsData)` | 获取指定月份的文章 |
| `getPostsByCategory(category, postsData)` | 按分类筛选文章 |
| `groupPostsByYearAndMonth(postsData)` | 按年份月份分组 |
| `getYearRange(postsData)` | 获取年份范围 |

---

## 六、路由结构

| 路由 | 页面 |
|-----|------|
| `/blog` | 博客列表页 |
| `/blog/[slug]` | 博客文章详情页 |

---

## 七、组件列表

| 组件 | 功能 |
|-----|------|
| `BlogListClient.tsx` | Blog列表客户端组件(包含分类筛选) |
| `CardList.tsx` | 文章卡片列表组件 |
| `CardView.tsx` | 卡片视图组件 |
| `TimelineView.tsx` | 时间线视图组件 |
| `TimelineMonths.tsx` | 月份时间线导航组件 |
| `TimelineNav.tsx` | 时间线导航组件 |
| `TimelineHeader.tsx` | 时间线头部组件 |
| `TableOfContents.tsx` | 文章目录组件 |

---

## 八、SEO 优化

- 使用 `generateStaticParams` 实现静态页面生成
- 使用 `generateMetadata` 生成页面标题和描述

---

## 九、添加新文章

1. 在 `content/posts/` 目录下创建新的 `.mdx` 文件
2. 在文件头部添加 Frontmatter：

```yaml
---
title: 文章标题
date: 2025-01-01
summary: 文章摘要
category: 分类名称
tags:
  - 标签1
  - 标签2
coverImage: /images/cover.jpg
---
```

3. 编写文章内容（支持MDX语法）

---

## 十、数据流

```
MDX文件 → gray-matter解析 → next-mdx-remote渲染 → 前端展示
```
