import type { NextConfig } from "next";
import createMDX from '@next/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  webpack: (config, { isServer, dev }) => {
    // Fix "Unable to snapshot resolve dependencies" warning
    // Use memory cache in development to avoid filesystem snapshot issues
    if (dev) {
      config.cache = {
        type: 'memory',
      };
    }
    return config;
  },
};

const withMDX = createMDX({
  remarkPlugins: [remarkGfm, remarkMath],
  rehypePlugins: [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap" }],
    rehypeKatex,
  ],
});

export default withMDX(nextConfig);
