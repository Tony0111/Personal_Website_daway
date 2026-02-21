# Blog 视频渲染功能说明

## 一、功能概述

本博客系统支持在 MDX 文章中嵌入视频，使用 `<video>` 标签实现。

---

## 二、实现原理

### 1. 组件层面

创建 `Video` 组件处理视频渲染：

```tsx
// src/components/blog/Video.tsx
interface VideoProps {
  src: string;           // 视频文件路径
  alt?: string;          // 替代文本
  autoPlay?: boolean;    // 自动播放
  loop?: boolean;       // 循环播放
  muted?: boolean;      // 静音
  controls?: boolean;    // 显示控制条
}
```

### 2. MDX 集成

在 `src/lib/mdx.ts` 中引入 Video 组件：

```tsx
import Video from '@/components/blog/Video';

const { content, frontmatter } = await compileMDX({
  source,
  components: {
    video: Video,
  },
  // ...
});
```

### 3. 路径重写

修改 `src/lib/rehype-image-path.ts`，支持 video 标签的路径重写：

```tsx
// Handle video tags
if (node.tagName === 'video' && node.properties?.src) {
  const src = node.properties.src as string;
  if (src.startsWith('./') || (!src.startsWith('/') && !src.startsWith('http'))) {
    const cleanSrc = src.replace(/^.\//, '');
    node.properties.src = `/api/blog-images/${options.slug}/${cleanSrc}`;
  }
}
```

---

## 三、使用方法

### 1. 放置视频文件

将视频文件放入文章目录，例如：

```
content/posts/network/
├── index.mdx
├── hand-written-digit.mp4  # 视频文件
└── ...
```

### 2. 在 MDX 中引用

使用 `<video>` 标签：

```markdown
<video src="./hand-written-digit.mp4" controls />
```

### 3. 支持的属性

| 属性 | 类型 | 默认值 | 说明 |
|-----|------|--------|------|
| src | string | 必填 | 视频文件路径 |
| alt | string | - | 替代文本 |
| controls | boolean | true | 显示播放控制条 |
| autoPlay | boolean | false | 自动播放 |
| loop | boolean | false | 循环播放 |
| muted | boolean | false | 静音 |

### 4. 示例

```markdown
<!-- 基础用法 -->
<video src="./my-video.mp4" />

<!-- 带控制条 -->
<video src="./my-video.mp4" controls />

<!-- 自动播放（静音） -->
<video src="./my-video.mp4" autoPlay muted loop />
```

---

## 四、注意事项

1. **标题唯一性**：MDX 文章中的所有标题（h3-h6）文本必须唯一，否则会导致目录组件渲染错误（key 重复）

2. **视频格式**：推荐使用 MP4 格式（`video/mp4`），兼容性最好

3. **路径格式**：视频路径支持相对路径（以 `./` 开头），系统会自动重写为正确的 URL
