import ScrollReveal from "@/components/ScrollReveal";
import BlogListClient from "@/components/blog/BlogListClient";
import { getAllPosts, PostMeta } from "@/lib/mdx";

export default function BlogPage() {
  const posts: PostMeta[] = getAllPosts();

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: "#F8E9D8" }}>
      <ScrollReveal>
        <div className="w-full max-w-[1200px] mx-auto px-6 pt-[120px] pb-[80px]">
          {/* 页面标题 */}
          <div className="flex flex-col items-center text-center gap-[24px] mb-[60px]">
            <div
              className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]"
              style={{ color: "#4A2E2E" }}
            >
              Blog
            </div>
            <h1
              className="font-['Crimson_Text'] text-[48px] tracking-[-0.04em] leading-[105%]"
              style={{ color: "#4A2E2E", fontFamily: "'Crimson Text', serif" }}
            >
              学 习 记 录
            </h1>
            <p
              className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f] max-w-[500px]"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              边学边写，记录成长路上的每一步。
            </p>
          </div>

          {/* 文章列表 */}
          <BlogListClient posts={posts} />
        </div>
      </ScrollReveal>
    </div>
  );
}
