# 项目部署依赖文档

## 项目概述

这是一个基于 **Next.js 16** + **React 19** 的个人博客网站，使用 MDX 作为内容格式，支持数学公式、代码高亮等功能。

---

## 环境要求

### 运行时环境

| 要求项 | 版本/说明 |
|--------|-----------|
| **Node.js** | 推荐 LTS 版本 (v18.x 或更高) |
| **npm** | 随 Node.js 一起安装 |
| **操作系统** | Windows / macOS / Linux 均可 |

### 检查 Node.js 版本

```bash
node --version
npm --version
```

---

## 完整依赖列表

### 生产依赖 (dependencies)

| 包名 | 版本 | 用途说明 |
|------|------|----------|
| `next` | 16.1.6 | Next.js React 框架 |
| `react` | 19.2.3 | React UI 库 |
| `react-dom` | 19.2.3 | React DOM 渲染 |
| `@mdx-js/loader` | 3.1.1 | MDX 文件加载器 |
| `@mdx-js/react` | 3.1.1 | MDX React 集成 |
| `@next/mdx` | 16.1.6 | Next.js MDX 支持 |
| `next-mdx-remote` | 6.0.0 | 远程 MDX 内容支持 |
| `framer-motion` | 12.34.1 | 动画效果库 |
| `gray-matter` | 4.0.3 | 解析 Markdown frontmatter 元数据 |
| `lucide-react` | 0.564.0 | 图标组件库 |
| `rehype` | 13.0.2 | HTML 处理框架 |
| `rehype-autolink-headings` | 7.1.0 | 标题自动添加链接 |
| `rehype-katex` | 7.0.1 | KaTeX 数学公式渲染 |
| `rehype-pretty-code` | 0.14.1 | 代码块美化高亮 |
| `rehype-slug` | 6.0.0 | 为标题添加 ID |
| `remark-gfm` | 4.0.1 | GitHub 风格 Markdown 支持 |
| `remark-math` | 6.0.0 | 数学公式解析 |
| `shiki` | 3.22.0 | 代码高亮引擎 (主题: one-dark-pro) |
| `unist-util-visit` | 5.1.0 | AST 遍历工具 |

### 开发依赖 (devDependencies)

| 包名 | 版本 | 用途说明 |
|------|------|----------|
| `tailwindcss` | ^4 | CSS 样式框架 |
| `@tailwindcss/postcss` | ^4 | PostCSS Tailwind 插件 |
| `typescript` | ^5 | TypeScript 编译器 |
| `@types/node` | ^20 | Node.js 类型定义 |
| `@types/react` | ^19 | React 类型定义 |
| `@types/react-dom` | ^19 | React DOM 类型定义 |
| `eslint` | ^9 | 代码检查工具 |
| `eslint-config-next` | 16.1.6 | Next.js ESLint 配置 |

---

## 安装依赖

### 1. 安装 Node.js

如果没有安装 Node.js，请访问 [Node.js 官网](https://nodejs.org/) 下载 LTS 版本。

### 2. 安装项目依赖

在项目根目录下运行：

```bash
npm install
```

这将根据 `package.json` 自动安装所有依赖。

### 3. 验证安装

```bash
# 检查依赖是否安装成功
npm list --depth=0
```

---

## 构建与运行

### 开发模式

```bash
npm run dev
```

访问 http://localhost:3000

### 生产构建

```bash
npm run build
```

构建完成后，启动生产服务器：

```bash
npm run start
```

---

## 部署配置

### 部署到 Vercel (推荐)

1. 将代码推送到 GitHub 仓库
2. 访问 [Vercel](https://vercel.com) 并使用 GitHub 登录
3. 点击 "Add New..." -> "Project"
4. 导入你的 GitHub 仓库
5. Vercel 会自动检测 Next.js 项目并配置
6. 点击 "Deploy" 即可

### 部署到自己的服务器

#### 1. 构建项目

```bash
npm run build
```

#### 2. 启动服务

```bash
npm run start
```

#### 3. 使用 PM2 管理进程 (推荐)

```bash
# 安装 PM2
npm install -g pm2

# 启动应用
pm2 start npm --name "my-blog" -- start

# 查看状态
pm2 status

# 开机自启
pm2 save
pm2 startup
```

#### 4. 使用 Nginx 反向代理

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 环境变量

项目当前没有强制要求环境变量，但如果需要配置，请创建 `.env.local` 文件：

```bash
# .env.local 示例
# Next.js 默认端口
PORT=3000
```

---

## 目录结构说明

```
项目根目录/
├── content/posts/          # 博客文章 (MDX 格式)
├── public/                 # 静态资源
├── src/
│   ├── app/               # Next.js App Router 页面
│   │   ├── api/           # API 路由
│   │   ├── blog/          # 博客页面
│   │   ├── contact/       # 联系页面
│   │   └── portfolio/     # 作品集页面
│   ├── components/        # React 组件
│   └── lib/               # 工具函数
├── package.json           # 依赖配置
├── next.config.ts         # Next.js 配置
├── tsconfig.json          # TypeScript 配置
├── postcss.config.mjs     # PostCSS/Tailwind 配置
└── eslint.config.mjs      # ESLint 配置
```

---

## 功能特性

- [x] MDX 博客文章支持
- [x] 代码高亮 (Shiki + rehype-pretty-code)
- [x] 数学公式支持 (KaTeX)
- [x] 暗色模式支持
- [x] 响应式设计 (Tailwind CSS)
- [x] 动画效果 (Framer Motion)
- [x] 图片/视频动态加载 API

---

## 常见问题

### Q: 构建时内存不足

```bash
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Q: 端口被占用

```bash
# 指定端口
npm run start -- -p 8080

# 或设置环境变量
PORT=8080 npm run start
```

### Q: 更新依赖后出现问题

```bash
# 清理缓存并重新安装
rm -rf node_modules .next
npm install
npm run build
```

---

## 技术栈汇总

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16.1.6 |
| UI 库 | React 19.2.3 |
| 语言 | TypeScript 5 |
| 样式 | Tailwind CSS 4 |
| 动画 | Framer Motion 12.34.1 |
| 图标 | Lucide React 0.564.0 |
| 字体 | DM Sans (Google Fonts) |
| 代码高亮 | Shiki 3.22.0 |
| 数学公式 | KaTeX |
| 内容格式 | MDX |

---

## 文档信息

- 创建日期: 2026-02-21
- 项目版本: 0.1.0
