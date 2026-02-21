import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { visit } from 'unist-util-visit';
import rehypePrettyCode from 'rehype-pretty-code';
import { rehypeRewriteImagePath } from './rehype-image-path';
import Video from '@/components/blog/Video';

// Custom rehype plugin to generate unique heading IDs
function rehypeUniqueHeadings() {
  return (tree: any) => {
    const idCount: Record<string, number> = {};

    visit(tree, 'element', (node) => {
      if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(node.tagName)) {
        const textContent = node.children
          .filter((child: any) => child.type === 'text')
          .map((child: any) => child.value)
          .join('');

        const baseId = textContent
          .toLowerCase()
          .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s-]/g, '')
          .replace(/\s+/g, '-');

        // Generate unique ID
        let id = baseId;
        if (idCount[baseId] !== undefined) {
          idCount[baseId]++;
          id = `${baseId}-${idCount[baseId]}`;
        } else {
          idCount[baseId] = 0;
        }

        // Always set the id attribute
        node.properties.id = id;
      }
    });
  };
}

// Re-export types and helpers from posts.ts for server-side usage
export type { PostMeta, Post, TimelineMonth, TimelineYear } from './posts';
export {
  getMonthFromDate,
  groupPostsByYearAndMonth,
  getUniqueMonths,
  getPostsByCategory,
} from './posts';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export interface Heading {
  id: string;
  text: string;
  level: number;
}

function extractHeadings(content: string): Heading[] {
  const headingRegex = /^(#{3,6})\s+(.+)$/gm;
  const headings: Heading[] = [];
  const idCount: Record<string, number> = {};
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const baseId = text
      .toLowerCase()
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    // Generate unique ID by adding suffix for duplicates
    let id = baseId;
    if (idCount[baseId] !== undefined) {
      idCount[baseId]++;
      id = `${baseId}-${idCount[baseId]}`;
    } else {
      idCount[baseId] = 0;
    }

    headings.push({ id, text, level });
  }

  return headings;
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  // Read directories (each folder contains index.mdx)
  return fs.readdirSync(postsDirectory).filter((file) => {
    const fullPath = path.join(postsDirectory, file);
    return fs.statSync(fullPath).isDirectory();
  });
}

// Supported image extensions for cover images
const COVER_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'gif'];

/**
 * Find cover image in the post directory
 * Looks for: cover.jpg, cover.jpeg, cover.png, cover.webp, cover.gif
 */
function findCoverImage(postDir: string, slug: string): string | undefined {
  for (const ext of COVER_EXTENSIONS) {
    const coverPath = path.join(postDir, `cover.${ext}`);
    if (fs.existsSync(coverPath)) {
      return `/api/blog-images/${slug}/cover.${ext}`;
    }
  }
  return undefined;
}

export function getPostBySlug(slug: string): Post | null {
  const realSlug = slug.replace(/\.mdx$/, '');
  const fullPath = path.join(postsDirectory, realSlug, 'index.mdx');

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  // Get the post directory for cover image lookup
  const postDir = path.join(postsDirectory, realSlug);

  // Find cover image: first check frontmatter, then auto-detect
  let coverImage = data.coverImage;
  if (!coverImage) {
    coverImage = findCoverImage(postDir, realSlug);
  }

  // Ensure date is a string in ISO format
  let dateStr = data.date;
  if (dateStr instanceof Date) {
    dateStr = dateStr.toISOString();
  } else if (typeof dateStr !== 'string') {
    dateStr = new Date().toISOString();
  }

  return {
    slug: realSlug,
    id: realSlug,
    title: data.title || 'Untitled',
    date: dateStr,
    summary: data.summary || '',
    category: data.category || 'Uncategorized',
    tags: data.tags || [],
    coverImage,
    series: data.series,
    seriesOrder: data.seriesOrder,
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) return null;
      const { content, ...meta } = post;
      return meta;
    })
    .filter((post): post is PostMeta => post !== null)
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));

  return posts;
}

export function getHeadings(content: string): Heading[] {
  return extractHeadings(content);
}

// Compile MDX content with math support
export async function compileMDXContent(source: string, slug?: string) {
  const rehypePrettyCodeOptions = {
    theme: 'one-dark-pro',
    keepBackground: true,
    defaultLang: 'plaintext',
    onVisitLine(node: any) {
      // Prevent empty lines from collapsing
      if (node.children.length === 0) {
        node.children = [{ type: 'text', value: ' ' }];
      }
    },
    onVisitHighlightedLine(node: any) {
      if (!node.properties.className) {
        node.properties.className = [];
      }
      node.properties.className.push('highlighted');
    },
  };

  const { content, frontmatter } = await compileMDX({
    source,
    components: {
      video: Video,
    },
    options: {
      mdxOptions: {
        remarkPlugins: [remarkMath, remarkGfm],
        rehypePlugins: [
          slug ? [rehypeRewriteImagePath, { slug }] : [],
          rehypeUniqueHeadings,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          rehypeKatex,
          [rehypePrettyCode, rehypePrettyCodeOptions],
        ].filter(Boolean),
      },
    },
  });

  return { content, frontmatter };
}
