import { getPostBySlug, getAllPosts, getHeadings, compileMDXContent } from '@/lib/mdx';
import TableOfContents from '@/components/blog/TableOfContents';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | My Blog`,
    description: post.summary,
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
        <Link href="/blog" className="text-blue-600 hover:underline">
          Back to blog
        </Link>
      </div>
    );
  }

  // Compile MDX content with math support
  const { content: MDXContent } = await compileMDXContent(post.content, slug);

  // Extract headings for TOC
  const headings = getHeadings(post.content);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm font-['Roboto_Mono']">
        <Link href="/" className="text-[#4A2E2E] hover:text-[#7D3339]">
          Home
        </Link>
        <span className="mx-2 text-[#4A2E2E]/50">/</span>
        <Link href="/blog" className="text-[#4A2E2E] hover:text-[#7D3339]">
          Blog
        </Link>
        <span className="mx-2 text-[#4A2E2E]/50">/</span>
        <span className="text-[#7D3339]">{post.title}</span>
      </nav>

      {/* Article Header */}
      <header className="max-w-4xl mx-auto mb-12 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span
            className="px-3 py-1 text-sm rounded-full"
            style={{ backgroundColor: '#7D3339', color: 'white' }}
          >
            {post.category}
          </span>
          <time className="text-sm" style={{ color: '#6B4444' }}>
            {formatDate(post.date)}
          </time>
        </div>
        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ color: '#4A2E2E', fontFamily: "'Crimson Text', serif" }}
        >
          {post.title}
        </h1>
        <p className="text-xl" style={{ color: '#6B4444' }}>
          {post.summary}
        </p>
        {post.tags.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs rounded-full border"
                style={{
                  color: '#4A2E2E',
                  borderColor: 'rgba(74, 46, 46, 0.2)',
                  fontFamily: "'Roboto Mono', monospace",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Article Content with TOC */}
      <div className="flex gap-8">
        <article
          className="flex-1 max-w-3xl mx-auto mdx-content prose"
          style={{ color: '#4A2E2E' }}
        >
          {MDXContent}
        </article>
        {headings.length > 0 && (
          <TableOfContents headings={headings} />
        )}
      </div>

      {/* Back to blog link */}
      <div className="max-w-4xl mx-auto mt-16 pt-8 text-center border-t" style={{ borderColor: 'rgba(74, 46, 46, 0.15)' }}>
        <Link
          href="/blog"
          className="inline-flex items-center font-['Roboto_Mono'] text-sm hover:underline"
          style={{ color: '#7D3339' }}
        >
          ← Back to Blog
        </Link>
      </div>
    </div>
  );
}
