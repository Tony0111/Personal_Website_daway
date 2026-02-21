import { visit } from 'unist-util-visit';
import type { Root } from 'hast';

export function rehypeRewriteImagePath(options: { slug: string }) {
  return (tree: Root) => {
    visit(tree, 'element', (node: any) => {
      // Handle img tags
      if (node.tagName === 'img' && node.properties?.src) {
        const src = node.properties.src as string;
        // Only handle relative paths (starting with ./ or not starting with / or http)
        if (src.startsWith('./') || (!src.startsWith('/') && !src.startsWith('http'))) {
          // Remove leading ./
          const cleanSrc = src.replace(/^.\//, '');
          node.properties.src = `/api/blog-images/${options.slug}/${cleanSrc}`;
        }
      }

      // Handle video tags
      if (node.tagName === 'video' && node.properties?.src) {
        const src = node.properties.src as string;
        if (src.startsWith('./') || (!src.startsWith('/') && !src.startsWith('http'))) {
          const cleanSrc = src.replace(/^.\//, '');
          node.properties.src = `/api/blog-images/${options.slug}/${cleanSrc}`;
        }
      }
    });
  };
}
