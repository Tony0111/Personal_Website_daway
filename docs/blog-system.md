# 博客系统技术文档

## 概述

本文档详细介绍博客系统的实现原理，包括目录结构、数据流、各组件职责等。

---

## 目录结构

### 内容目录 (`content/posts/`)

```
content/posts/
├── pytorch-tensor-basics/
│   ├── index.mdx          # 文章内容
│   └── cover.jpg         # 封面图片（可选）
│
└── gradient-descent-epistemology/
    ├── index.mdx
    └── cover.png
```

**关键设计**：
- 每篇文章一个独立的文件夹
- 文章内容放在 `index.mdx` 文件中
- 封面图片命名为 `cover.{jpg,jpeg,png,webp,gif}`，系统会自动检测

### 源码目录 (`src/`)

```
src/
├── lib/
│   ├── mdx.ts            # 服务器端 MDX 读取（Node.js）
│   └── posts.ts          # 客户端类型和辅助函数
│
├── app/
│   ├── blog/
│   │   ├── page.tsx      # 博客列表页（服务器组件）
│   │   └── [slug]/
│   │       └── page.tsx  # 文章详情页
│
└── components/
    └── blog/
        ├── BlogListClient.tsx   # 博客列表客户端组件
        ├── CardList.tsx         # 文章卡片列表
        ├── TimelineMonths.tsx  # 时间线月份显示
        ├── TimelineNav.tsx     # 时间线导航
        ├── TimelineView.tsx    # 时间线视图
        ├── CardView.tsx        # 卡片视图
        ├── TableOfContents.tsx  # 目录组件
        └── MDXRenderer.tsx      # MDX 内容渲染器
```

---

## 数据类型定义

### PostMeta 接口 (`src/lib/posts.ts`)

```typescript
export interface PostMeta {
  slug: string;           // URL 路径标识符
  id: string;             // 文章唯一 ID（与 slug 相同）
  title: string;          // 文章标题
  date: string;           // 发布日期（ISO 格式）
  summary: string;        // 文章摘要
  category: string;       // 分类（深度学习/编程/医学/语言）
  tags: string[];         // 标签数组
  coverImage?: string;    // 封面图片路径（可选）
  series?: string;        // 系列名称（可选）
  seriesOrder?: number;    // 系列中的顺序（可选）
}

export interface Post extends PostMeta {
  content: string;        // 文章正文（MDX 内容）
}
```

---

## 核心模块详解

### 1. MDX 读取模块 (`src/lib/mdx.ts`)

这是服务器端模块，负责从文件系统读取 MDX 文件：

```typescript
// 关键函数

// 1. 获取所有文章的文件夹名
export function getPostSlugs(): string[]

// 2. 根据 slug 获取单篇文章
export function getPostBySlug(slug: string): Post | null

// 3. 获取所有文章（元数据）
export function getAllPosts(): PostMeta[]

// 4. 提取文章标题
export function getHeadings(content: string): Heading[]
```

**核心逻辑**：

1. **getPostSlugs()**: 读取 `content/posts/` 目录，返回所有子文件夹名称

2. **getPostBySlug(slug)**:
   - 读取 `${slug}/index.mdx` 文件
   - 使用 `gray-matter` 解析 frontmatter
   - 自动查找封面图片（`cover.jpg/png/webp/gif`）
   - 返回完整的 Post 对象

3. **封面图片查找**:
   ```typescript
   function findCoverImage(postDir: string, slug: string): string | undefined {
     const extensions = ['jpg', 'jpeg', 'png', 'webp', 'gif'];
     for (const ext of extensions) {
       const coverPath = path.join(postDir, `cover.${ext}`);
       if (fs.existsSync(coverPath)) {
         return `/images/blog/${slug}/cover.${ext}`;
       }
     }
     return undefined;
   }
   ```

### 2. 客户端类型模块 (`src/lib/posts.ts`)

这个文件只包含类型定义和纯函数，不含任何服务器端代码（fs、path 等），专门供客户端组件使用：

- `PostMeta` / `Post` 类型
- `getMonthFromDate()` - 日期格式化
- `groupPostsByYearAndMonth()` - 按年月分组
- `getUniqueMonths()` - 获取所有月份
- `getPostsByCategory()` - 按分类筛选

---

## 数据流

### 博客列表页数据流

```
用户访问 /blog
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  src/app/blog/page.tsx (服务器组件)                          │
│                                                             │
│  const posts = getAllPosts()  ──► 调用 mdx.ts              │
│                              (读取 content/posts/)          │
└─────────────────────────────────────────────────────────────┘
       │
       │ 传递 PostMeta[] 给客户端
       ▼
┌─────────────────────────────────────────────────────────────┐
│  src/components/blog/BlogListClient.tsx (客户端组件)        │
│                                                             │
│  • 按分类筛选                                               │
│  • 按年月分组                                               │
│  • 管理 UI 状态                                             │
└─────────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  子组件                                                     │
│                                                             │
│  • TimelineMonths  - 时间线月份轴                           │
│  • CardList        - 文章卡片列表                           │
│  • CardView / TimelineView - 不同视图模式                  │
└─────────────────────────────────────────────────────────────┘
```

### 文章详情页数据流

```
用户访问 /blog/{slug}
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  src/app/blog/[slug]/page.tsx                               │
│                                                             │
│  1. generateStaticParams()                                  │
│     └── getAllPosts() → 生成所有静态路径                    │
│                                                             │
│  2. getPostBySlug(slug)                                     │
│     └── 读取 ${slug}/index.mdx                             │
│     └── 解析 frontmatter                                    │
│     └── 查找封面图片                                        │
└─────────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  渲染页面                                                   │
│                                                             │
│  • 封面图片 (next/image)                                    │
│  • 文章元信息 (标题/日期/分类/标签)                         │
│  • MDX 内容 (MDXRenderer)                                   │
│  • 目录 (TableOfContents)                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 组件职责

### 页面组件

| 组件 | 职责 |
|------|------|
| `src/app/blog/page.tsx` | 博客列表首页，调用 `getAllPosts()` 获取数据 |
| `src/app/blog/[slug]/page.tsx` | 文章详情页，调用 `getPostBySlug()` 获取内容 |

### 客户端组件

| 组件 | 职责 |
|------|------|
| `BlogListClient.tsx` | 博客列表主组件，管理筛选状态、时间线数据 |
| `CardList.tsx` | 渲染文章卡片网格 |
| `TimelineMonths.tsx` | 时间线月份轴组件 |
| `TimelineNav.tsx` | 时间线导航 |
| `TimelineView.tsx` | 时间线视图展示 |
| `CardView.tsx` | 卡片视图展示 |
| `MDXRenderer.tsx` | 动态加载并渲染 MDX 内容 |
| `TableOfContents.tsx` | 文章目录 |

---

## MDX 文件格式

### Frontmatter 定义

```yaml
---
title: 文章标题
date: 2025-01-15
summary: 文章摘要
category: 分类名称
tags:
  - 标签1
  - 标签2
coverImage: /images/blog/xxx.jpg  # 可选，会被自动检测覆盖
series: 系列名称                    # 可选
seriesOrder: 1                     # 可选
---
```

### 注意事项

1. **封面图片优先级**：
   - 如果 frontmatter 中指定了 `coverImage`，优先使用
   - 否则自动查找文件夹中的 `cover.{jpg,jpeg,png,webp,gif}`

2. **数学公式**：
   - 使用 `$$...$$` 包裹块级公式
   - 使用 `$...$` 包裹行内公式
   - 注意：MDX 中 `$[` 会被解析为 JSX 表达式，需用 `\$` 转义

---

## 分类系统

支持的分类：

```typescript
type Category = "全部" | "深度学习" | "编程" | "医学" | "语言";
```

分类在前端组件中硬编码，如果需要添加新分类，需要修改：

1. `src/components/blog/BlogListClient.tsx` 中的 `categories` 数组

---

## 静态页面生成 (SSG)

博客系统使用 Next.js 的静态生成：

1. **generateStaticParams()**:
   - 在构建时调用 `getAllPosts()`
   - 为每篇文章生成静态路径

2. **动态路由**:
   - `/blog` - 静态生成
   - `/blog/[slug]` - 静态生成每篇文章

---

## 常见问题

### Q: 如何添加新文章？

1. 在 `content/posts/` 下创建新文件夹
2. 在文件夹中创建 `index.mdx` 文件
3. 添加 `cover.jpg` 封面图片（可选）
4. 重启开发服务器

### Q: 如何修改分类？

修改 `src/components/blog/BlogListClient.tsx` 中的 `categories` 数组。

### Q: 为什么客户端组件不能导入 mdx.ts？

因为 `mdx.ts` 使用了 `fs` 和 `path` 等 Node.js 模块，这些模块不能在浏览器中运行。客户端组件应该从 `posts.ts` 导入类型和辅助函数。

---

## 文件变更记录

### 2024-02-19 迁移

- 将 `content/posts/*.mdx` 迁移到 `content/posts/*/index.mdx`
- 新增 `src/lib/posts.ts` 分离客户端代码
- 更新所有组件从正确的模块导入类型
