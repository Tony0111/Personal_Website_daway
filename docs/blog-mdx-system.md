# 博客系统 MDX 完整技术文档

## 一、系统概述

本博客系统采用 **Next.js 16 (App Router)** 架构，使用 **@next/mdx** 原生方案实现 MDX 内容的渲染。

### 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Next.js | 16.1.6 | React 框架 (App Router) |
| @next/mdx | ^16.1.6 | MDX 原生支持 |
| @mdx-js/loader | ^3.1.1 | MDX 编译加载器 |
| @mdx-js/react | ^3.1.1 | MDX React 组件 |
| gray-matter | ^4.0.3 | 解析 MDX frontmatter |
| remark-gfm | ^4.0.1 | GitHub 风格 Markdown |
| rehype-slug | ^6.0.0 | 为标题添加 ID |
| rehype-autolink-headings | ^7.1.0 | 标题自动添加链接 |

---

## 二、项目文件结构

```
项目根目录/
├── content/                          # MDX 内容目录
│   └── posts/
│       └── pytorch-tensor-basics.mdx    # MDX 文章文件
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── blog/
│   │   │   ├── page.tsx             # 博客列表页
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # 文章详情页 (动态路由)
│   │   ├── layout.tsx               # 根布局
│   │   ├── page.tsx                # 首页
│   │   └── globals.css              # 全局样式
│   │
│   ├── components/
│   │   └── blog/
│   │       ├── BlogListClient.tsx      # 列表客户端组件
│   │       ├── CardList.tsx            # 卡片列表组件
│   │       ├── TimelineView.tsx        # 时间轴视图
│   │       ├── TimelineMonths.tsx      # 月份时间轴
│   │       ├── TimelineNav.tsx         # 时间轴导航
│   │       ├── TimelineHeader.tsx      # 时间轴头部
│   │       ├── CardView.tsx           # 卡片视图
│   │       └── TableOfContents.tsx     # 目录导航
│   │
│   ├── data/
│   │   └── posts.ts                 # 文章元数据 (10篇)
│   │
│   └── lib/
│       └── mdx.ts                   # MDX 文件操作库
│
├── docs/                            # 文档目录
├── next.config.ts                   # Next.js 配置 (含 MDX 配置)
├── package.json                     # 项目依赖
└── tsconfig.json                   # TypeScript 配置
```

---

## 三、核心配置文件

### 3.1 next.config.ts

```typescript
import type { NextConfig } from "next";
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  remarkPlugins: [remarkGfm],
  rehypePlugins: [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap" }],
  ],
});

export default withMDX(nextConfig);
```

**配置说明**：
- `pageExtensions`: 添加 mdx 扩展名支持
- `remarkGfm`: 支持 GitHub 风格 Markdown (表格、删除线等)
- `rehypeSlug`: 为每个标题添加唯一的 ID (用于目录链接)
- `rehypeAutolinkHeadings`: 为标题自动添加锚点链接

### 3.2 package.json scripts

```json
{
  "scripts": {
    "dev": "next dev --webpack"
  }
}
```

**说明**：使用 `--webpack` 禁用 Turbopack，因为 Turbopack 与 MDX 存在兼容性问题。

---

## 四、数据结构

### 4.1 PostMeta 接口 (src/lib/mdx.ts)

```typescript
export interface PostMeta {
  slug: string;           // 文章唯一标识
  title: string;          // 文章标题
  date: string;          // 发布日期 (YYYY-MM-DD)
  summary: string;       // 文章摘要
  category: string;      // 分类
  tags: string[];        // 标签数组
  coverImage?: string;   // 封面图片 (可选)
}
```

### 4.2 Post 接口 (继承 PostMeta)

```typescript
export interface Post extends PostMeta {
  content: string;       // MDX 正文内容
}
```

### 4.3 Heading 接口 (目录)

```typescript
export interface Heading {
  id: string;            // 标题 ID (用于锚点)
  text: string;          // 标题文本
  level: number;         // 标题级别 (3-6)
}
```

### 4.4 Post 接口 (src/data/posts.ts)

```typescript
export interface Post {
  id: string;                    // 文章唯一标识 (对应 MDX 文件名)
  title: string;
  summary: string;
  date: string;
  category: "深度学习" | "编程" | "医学" | "语言";
  series?: string;              // 系列名称
  seriesOrder?: number;         // 系列中的顺序
  tags: string[];
  coverImage?: string;
}
```

### 4.5 MDX Frontmatter 格式

```yaml
---
title: PyTorch 入门笔记
date: 2025-06-15
summary: 整理 PyTorch 学习过程中的核心概念
category: 深度学习
tags:
  - Python
  - PyTorch
  - 深度学习
coverImage: /images/blog/pytorch-basics.jpg
---

正文内容...
```

---

## 五、数据流

### 5.1 博客列表页数据流 (/blog)

```
┌─────────────────────────────────────────────────────────────┐
│                   src/data/posts.ts                         │
│                (静态元数据数组 - 10篇文章)                    │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              src/app/blog/page.tsx                          │
│                   (Server Component)                        │
│  const posts: Post[] = postsData                            │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│        src/components/blog/BlogListClient.tsx               │
│                  (Client Component)                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • useState: selectedCategory                        │   │
│  │ • useMemo: filteredPosts, timelineData             │   │
│  │ • 分类筛选: 全部/深度学习/编程/医学/语言              │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌────────────────────┐    ┌──────────────────────────┐  │
│  │ TimelineMonths.tsx │    │    CardList.tsx          │  │
│  │  (月份时间轴)      │    │   (文章卡片网格)          │  │
│  └────────────────────┘    └──────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼ 点击文章卡片
              /blog/{post.id} (跳转详情页)
```

### 5.2 文章详情页数据流 (/blog/[slug])

```
┌─────────────────────────────────────────────────────────────┐
│  URL: /blog/pytorch-tensor-basics                           │
│           ↓ params.slug = "pytorch-tensor-basics"           │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│            src/lib/mdx.ts                                   │
│  getPostBySlug(slug)                                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ 1. 读取 content/posts/{slug}.mdx 文件              │   │
│  │ 2. gray-matter 解析 frontmatter                     │   │
│  │ 3. 返回 Post 对象 (含 content)                     │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
┌─────────────────────────┐  ┌─────────────────────────────┐
│ getHeadings()          │  │ Dynamic Import             │
│ 提取 ###-###### 标题    │  │ import(`../../../../       │
│ 生成 headings 数组      │  │   content/posts/           │
└─────────────────────────┘  │   ${slug}.mdx`)           │
                             └────────────┬─────────────┘
                                           │
                                           ▼
┌─────────────────────────────────────────────────────────────┐
│           src/app/blog/[slug]/page.tsx                     │
│                    (Server Component)                       │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ • generateStaticParams() - 静态生成所有文章路径     │   │
│  │ • generateMetadata() - SEO 元数据                  │   │
│  │ • Page Component - 渲染页面                         │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────┬──────────────────────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
┌─────────────────────────┐  ┌─────────────────────────────┐
│ <MDXContent />         │  │ <TableOfContents />        │
│ (MDX 渲染内容)         │  │ (文章目录导航)              │
│                        │  │ • headings 高亮             │
│ • Breadcrumb           │  │ • 点击平滑滚动              │
│ • Cover Image          │  │ • 响应式显示               │
│ • Header               │  │                            │
│ • Tags                 │  │                            │
└─────────────────────────┘  └─────────────────────────────┘
```

---

## 六、核心函数详解

### 6.1 src/lib/mdx.ts

| 函数 | 功能 | 返回值 |
|------|------|--------|
| `getPostSlugs()` | 获取 content/posts/ 下所有 MDX 文件名 | `string[]` |
| `getPostBySlug(slug)` | 根据 slug 读取单个 MDX 文件 | `Post \| null` |
| `getAllPosts()` | 获取所有文章元数据 (不含 content) | `PostMeta[]` |
| `getHeadings(content)` | 从 MDX 内容提取标题 | `Heading[]` |

#### getPostBySlug 源码分析

```typescript
export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(postsDirectory, `${realSlug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);  // 解析 frontmatter

  // 处理日期格式
  let dateStr = data.date;
  if (dateStr instanceof Date) {
    dateStr = dateStr.toISOString();
  } else if (typeof dateStr !== 'string') {
    dateStr = new Date().toISOString();
  }

  return {
    slug: realSlug,
    title: data.title || 'Untitled',
    date: dateStr,
    summary: data.summary || '',
    category: data.category || 'Uncategorized',
    tags: data.tags || [],
    coverImage: data.coverImage,
    content,  // 原始 MDX 内容
  };
}
```

#### getHeadings 源码分析

```typescript
function extractHeadings(content: string): Heading[] {
  const headingRegex = /^(#{3,6})\s+(.+)$/gm;  // 匹配 ### - ######
  const headings: Heading[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;       // # 的数量 (3-6)
    const text = match[2].trim();        // 标题文本
    const id = text
      .toLowerCase()
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s-]/g, '')  // 移除非法字符
      .replace(/\s+/g, '-');             // 空格转 -

    headings.push({ id, text, level });
  }

  return headings;
}
```

### 6.2 src/data/posts.ts 辅助函数

| 函数 | 功能 |
|------|------|
| `getMonthFromDate(date)` | 从日期提取月份 (格式: "YY.MM") |
| `getUniqueMonths(postsData)` | 获取所有不重复月份 |
| `getPostsByMonth(month, postsData)` | 获取指定月份的文章 |
| `getPostsByCategory(category, postsData)` | 按分类筛选文章 |
| `groupPostsByYearAndMonth(postsData)` | 按年份月份分组 |
| `getYearRange(postsData)` | 获取年份范围 |

---

## 七、路由结构

### 7.1 路由表

| 路由 | 文件 | 说明 |
|------|------|------|
| `/blog` | `src/app/blog/page.tsx` | 博客列表页 |
| `/blog/[slug]` | `src/app/blog/[slug]/page.tsx` | 文章详情页 |

### 7.2 动态路由 [slug]

`[slug]` 是 Next.js App Router 的动态路由参数：

```
URL: /blog/pytorch-tensor-basics
     └── slug = "pytorch-tensor-basics"
```

### 7.3 静态生成 (generateStaticParams)

```typescript
export async function generateStaticParams() {
  const posts = getAllPosts();  // 读取 content/posts/*.mdx
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
```

### 7.4 SEO 元数据 (generateMetadata)

```typescript
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return {
    title: `${post.title} | My Blog`,
    description: post.summary,
  };
}
```

---

## 八、MDX 渲染流程

### 8.1 渲染步骤

```
步骤 1: 动态导入 MDX 文件
        const MDXContent = (await import(
          `../../../../content/posts/${slug}.mdx`
        )).default;

步骤 2: @next/mdx + webpack 编译 MDX
        • @mdx-js/loader 处理 .mdx 文件
        • remarkGfm 处理 Markdown 语法
        • rehypeSlug 添加标题 ID
        • rehypeAutolinkHeadings 添加锚点

步骤 3: 渲染 React 组件
        <article className="mdx-content">
          <MDXContent />
        </article>
```

### 8.2 目录生成

```typescript
// 从 MDX 内容中提取标题
const headings = getHeadings(post.content);

// 传递给目录组件
<TableOfContents headings={headings} />
```

---

## 九、组件详解

### 9.1 博客列表页组件链

```
BlogPage (page.tsx - Server)
  └── BlogListClient.tsx (Client)
        ├── TimelineMonths.tsx    (月份时间轴)
        │     └── useState: highlightedPostId
        │     └── useEffect: IntersectionObserver
        │
        ├── CardList.tsx          (文章卡片)
        │     └── Link: /blog/${post.id}
        │
        └── 分类筛选
              └── useState: selectedCategory
              └── useMemo: filteredPosts
```

### 9.2 文章详情页组件

```
BlogPostPage ([slug]/page.tsx - Server)
  ├── Breadcrumb (面包屑导航)
  ├── Cover Image (封面图)
  ├── Header (文章头部)
  │     ├── Category (分类标签)
  │     ├── Date (发布日期)
  │     ├── Title (标题)
  │     ├── Summary (摘要)
  │     └── Tags (标签列表)
  │
  ├── MDXContent (MDX 渲染内容)
  │     └── @next/mdx + webpack 编译
  │
  └── TableOfContents (目录导航)
        ├── headings 列表
        ├── IntersectionObserver (高亮)
        └── 点击平滑滚动
```

---

## 十、如何添加新文章

### 步骤 1: 在 src/data/posts.ts 添加元数据

```typescript
// 在 posts 数组中添加
{
  id: "my-new-post",           // 必须与 MDX 文件名一致
  title: "我的新文章标题",
  summary: "文章摘要内容",
  date: "2025-01-15",
  category: "编程",
  tags: ["React", "前端"],
  coverImage: "/images/blog/my-new-post.jpg",
}
```

### 步骤 2: 创建 MDX 文件

在 `content/posts/` 目录下创建 `my-new-post.mdx`:

```mdx
---
title: 我的新文章标题
date: 2025-01-15
summary: 文章摘要内容
category: 编程
tags:
  - React
  - 前端
coverImage: /images/blog/my-new-post.jpg
---

## 一级标题

正文内容...

### 二级标题

更多内容...

## 代码示例

```javascript
console.log("Hello World");
```
```

---

## 十一、双数据源设计

本博客系统采用**双数据源**设计：

### 数据源对比

| 数据源 | 位置 | 用途 | 文章数量 |
|--------|------|------|----------|
| `src/data/posts.ts` | 静态数组 | 博客列表页展示 | 10篇 |
| `content/posts/*.mdx` | 文件系统 | 文章详情页正文 | 1篇 |

### 关联机制

```
posts.ts 中的 id 字段  ===  MDX 文件名
         ↓
   /blog/${post.id}
         ↓
  读取 content/posts/${id}.mdx
```

**注意**：列表页显示的文章数量取决于 `posts.ts` 中的数据，详情页渲染的内容取决于 `content/posts/` 下的 MDX 文件。

---

## 十二、注意事项

1. **文章 ID 必须一致**：`posts.ts` 中的 `id` 必须与 `content/posts/` 下的 MDX 文件名完全一致
2. **开发命令**：使用 `npm run dev` (已配置 --webpack)
3. **分类选项**：支持 "全部"、"深度学习"、"编程"、"医学"、"语言"
4. **标题级别**：目录提取 `###` 到 `######` 标题 (h3-h6)
5. **静态生成**：通过 `generateStaticParams` 实现构建时预渲染

---

## 十三、依赖包清单

### 生产依赖

```json
{
  "@mdx-js/loader": "^3.1.1",
  "@mdx-js/react": "^3.1.1",
  "@next/mdx": "^16.1.6",
  "gray-matter": "^4.0.3",
  "rehype": "^13.0.2",
  "rehype-autolink-headings": "^7.1.0",
  "rehype-slug": "^6.0.0",
  "remark-gfm": "^4.0.1"
}
```

### 开发依赖

```json
{
  "@types/node": "^20",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "eslint-config-next": "16.1.6",
  "typescript": "^5"
}
```
