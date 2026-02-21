# Blog 系统修复说明文档

## 一、问题描述

### 原始问题
1. **Turbopack 兼容性问题**：Next.js 16 使用 Turbopack 作为默认打包工具，与 `next-mdx-remote` 不兼容，导致 Turbopack panic
2. **数据源问题**：博客列表页读取的是 `content/posts/` 目录下的 MDX 文件（只有1个），而不是 `src/data/posts.ts` 中定义的10篇文章
3. **类型不一致**：组件使用 `PostMeta` 类型，但实际数据来自 `src/data/posts.ts` 的 `Post` 类型

---

## 二、修复方案

### 方案概述
1. 创建 `MdxContent.tsx` 客户端组件，使用 dynamic import 解决 Turbopack 兼容性
2. 修改博客列表页读取 `src/data/posts.ts` 作为数据源
3. 统一组件类型从 `PostMeta` 改为 `Post`

### 修改的文件列表

| 文件路径 | 修改内容 |
|---------|---------|
| `src/components/blog/MdxContent.tsx` | **新建** - 客户端组件，使用 dynamic import |
| `src/app/blog/page.tsx` | 改为从 `src/data/posts.ts` 导入数据 |
| `src/components/blog/BlogListClient.tsx` | 类型从 `PostMeta` 改为 `Post` |
| `src/components/blog/CardList.tsx` | 类型从 `PostMeta` 改为 `Post` |
| `src/components/blog/TimelineMonths.tsx` | 类型从 `PostMeta` 改为 `Post` |

---

## 三、详细修改内容

### 1. 新建 MdxContent.tsx
**路径**: `src/components/blog/MdxContent.tsx`

```tsx
"use client";

import dynamic from 'next/dynamic';
import type { MDXRemoteSerializeResult } from 'next-mdx-remote';

interface MdxContentProps {
  source: MDXRemoteSerializeResult;
}

// 使用 dynamic import 解决 Turbopack 兼容性问题
const MDXRemote = dynamic(
  () => import('next-mdx-remote').then((mod) => mod.MDXRemote),
  { ssr: false }
);

export default function MdxContent({ source }: MdxContentProps) {
  return (
    <div className="mdx-content prose prose-lg max-w-none">
      <MDXRemote {...source} />
    </div>
  );
}
```

### 2. 修改 blog/page.tsx
**路径**: `src/app/blog/page.tsx`

修改前：
```tsx
import { getAllPosts } from "@/lib/mdx";

export default function BlogPage() {
  const posts = getAllPosts();
```

修改后：
```tsx
import { posts as postsData, Post } from "@/data/posts";

export default function BlogPage() {
  const posts: Post[] = postsData;
```

### 3. 修改 BlogListClient.tsx
**路径**: `src/components/blog/BlogListClient.tsx`

修改前：
```tsx
import { PostMeta } from "@/lib/mdx";

interface BlogListClientProps {
  posts: PostMeta[];
}
```

修改后：
```tsx
import { Post } from "@/data/posts";

interface BlogListClientProps {
  posts: Post[];
}
```

### 4. 修改 CardList.tsx
**路径**: `src/components/blog/CardList.tsx`

修改前：
```tsx
import { PostMeta } from "@/lib/mdx";

interface CardListProps {
  posts: PostMeta[];
}
```

修改后：
```tsx
import { Post } from "@/data/posts";

interface CardListProps {
  posts: Post[];
}
```

### 5. 修改 TimelineMonths.tsx
**路径**: `src/components/blog/TimelineMonths.tsx`

修改前：
```tsx
import { PostMeta } from "@/lib/mdx";

interface TimelineMonthsProps {
  posts: PostMeta[];
}
```

修改后：
```tsx
import { Post } from "@/data/posts";

interface TimelineMonthsProps {
  posts: Post[];
}
```

### 6. 修改 blog/[slug]/page.tsx
**路径**: `src/app/blog/[slug]/page.tsx`

删除未使用的导入：
```tsx
// 删除这一行
import { MDXRemoteSerializeResult } from 'next-mdx-remote';

// 添加 MdxContent 组件
import MdxContent from '@/components/blog/MdxContent';
```

修改渲染部分：
```tsx
// 修改前
<MDXRemote {...mdxSource} />

// 修改后
<MdxContent source={mdxSource} />
```

---

## 四、数据流

### 博客列表页数据流
```
src/data/posts.ts (10篇文章元数据)
         ↓
    博客列表页 /blog
         ↓ 链接: /blog/${post.id}
    点击文章卡片
```

### 文章详情页数据流
```
URL: /blog/${slug}
         ↓
    getPostBySlug(slug) 读取 content/posts/${slug}.mdx
         ↓
    serializeMdx() 序列化 MDX 内容
         ↓
    <MdxContent /> 渲染正文
```

---

## 五、如何添加新文章

### 步骤 1: 在 src/data/posts.ts 添加元数据

```typescript
// 在 posts 数组中添加
{
  id: "my-new-post",           // 文章标识（必须与MDX文件名一致）
  title: "我的新文章标题",
  summary: "文章摘要内容",
  date: "2025-01-15",
  category: "编程",              // 分类: 深度学习 | 编程 | 医学 | 语言
  tags: ["React", "前端"],       // 标签
  coverImage: "/images/...",   // 封面图（可选）
}
```

### 步骤 2: 创建 MDX 文件

在 `content/posts/` 目录下创建文件：`my-new-post.mdx`

```mdx
---
title: 我的新文章标题
date: 2025-01-15
summary: 文章摘要内容
category: 编程
tags:
  - React
  - 前端
coverImage: /images/...
---

这里写文章正文内容...

## 二级标题

正文内容...
```

---

## 六、文件结构

```
项目根目录/
├── content/
│   └── posts/
│       ├── pytorch-tensor-basics.mdx    # 现有MDX文章
│       └── my-new-post.mdx              # 新增MDX文章
├── src/
│   ├── app/
│   │   ├── blog/
│   │   │   ├── page.tsx                 # 博客列表页
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # 文章详情页
│   │   └── ...
│   ├── components/
│   │   └── blog/
│   │       ├── MdxContent.tsx           # MDX渲染组件（新建）
│   │       ├── BlogListClient.tsx
│   │       ├── CardList.tsx
│   │       ├── CardView.tsx
│   │       ├── TimelineView.tsx
│   │       ├── TimelineMonths.tsx
│   │       ├── TimelineNav.tsx
│   │       ├── TimelineHeader.tsx
│   │       └── TableOfContents.tsx
│   ├── data/
│   │   └── posts.ts                     # 文章元数据数组
│   └── lib/
│       ├── mdx.ts                       # MDX文件操作函数
│       └── mdx-options.ts               # MDX序列化配置
├── docs/
│   └── blog-fix-docs.md                 # 本文档
└── package.json
```

---

## 七、核心概念解释

### [slug] 是什么？
- `[slug]` 是 Next.js App Router 的动态路由语法
- 匹配 `/blog/任意值` 的 URL
- 例如：`/blog/pytorch-tensor-basics` 中 `slug = "pytorch-tensor-basics"`

### src/data/posts.ts vs content/posts/
| 位置 | 用途 | 数量 |
|------|------|------|
| `src/data/posts.ts` | 博客列表页展示的元数据（标题、摘要、分类等） | 10篇 |
| `content/posts/*.mdx` | 文章正文内容（MDX格式） | 1篇 |

### Post vs PostMeta
| 类型 | 来源 | 包含内容 |
|------|------|---------|
| `Post` | `src/data/posts.ts` | 列表展示用：id, title, summary, date, category, tags |
| `PostMeta` | `src/lib/mdx.ts` | MDX解析用：包含 content 字段 |

---

## 八、注意事项

1. **文章ID必须一致**：`src/data/posts.ts` 中的 `id` 必须与 `content/posts/` 下的 MDX 文件名完全一致
2. **开发服务器**：修改后需要重启 `npm run dev`
3. **分类选项**：目前支持 "全部"、"深度学习"、"编程"、"医学"、"语言"
