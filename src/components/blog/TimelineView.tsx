import Link from "next/link";
import { PostMeta } from "@/lib/posts";

interface TimelineViewProps {
  posts: PostMeta[];
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}月${day}日`;
}

function getYear(dateStr: string) {
  return new Date(dateStr).getFullYear();
}

function groupPostsByYear(posts: PostMeta[]): Map<number, PostMeta[]> {
  const grouped = new Map<number, PostMeta[]>();
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  for (const post of sortedPosts) {
    const year = getYear(post.date);
    if (!grouped.has(year)) {
      grouped.set(year, []);
    }
    grouped.get(year)!.push(post);
  }

  return grouped;
}

export default function TimelineView({ posts }: TimelineViewProps) {
  const groupedPosts = groupPostsByYear(posts);
  const years = Array.from(groupedPosts.keys()).sort((a, b) => b - a);

  return (
    <div className="flex flex-col gap-12">
      {years.map((year) => (
        <div key={year} className="flex flex-col gap-6">
          {/* 年份标签 */}
          <div className="flex items-center gap-4">
            <h2
              className="font-['Crimson_Text'] text-[28px] text-[#7D3339]"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              {year}
            </h2>
            <div
              className="flex-1 h-px"
              style={{ backgroundColor: "rgba(74, 46, 46, 0.15)" }}
            />
          </div>

          {/* 时间轴文章列表 */}
          <div className="flex flex-col gap-8">
            {groupedPosts.get(year)?.map((post, index) => (
              <div
                key={post.id}
                className="group relative pl-10 md:pl-[40px] transition-transform duration-200 ease-out hover:translate-x-1"
              >
                {/* 时间线 */}
                <div
                  className="absolute left-[11px] md:left-[19px] top-0 bottom-0 w-0.5 hidden md:block"
                  style={{
                    background: `linear-gradient(180deg, #7D3339 0%, #FF9D41 100%)`,
                  }}
                />

                {/* 圆点节点 */}
                <div
                  className="absolute left-0 md:left-[12px] top-1 w-3 h-3 rounded-full bg-[#F8E9D8] border-2 border-[#7D3339] hidden md:block transition-colors duration-200 group-hover:bg-[#7D3339]"
                  style={{
                    backgroundColor: "#F8E9D8",
                    borderColor: "#7D3339",
                  }}
                />

                {/* 文章卡片 */}
                <Link href={`/blog/${post.id}`} className="block">
                  <div className="flex flex-col gap-2">
                    {/* 月份日期 */}
                    <span
                      className="font-['Roboto_Mono'] text-[12px] text-[#929292]"
                      style={{ fontFamily: "'Roboto Mono', monospace" }}
                    >
                      {formatDate(post.date)}
                    </span>

                    {/* 分类 */}
                    <span
                      className="font-['Roboto_Mono'] text-[11px]"
                      style={{ color: "#D55D2E" }}
                    >
                      {post.category}
                    </span>

                    {/* 标题 */}
                    <h3
                      className="font-['DM_Sans'] text-[20px] font-bold text-[#4A2E2E] leading-[1.3] transition-colors duration-200 group-hover:text-[#7D3339]"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {post.title}
                    </h3>

                    {/* 摘要 */}
                    <p
                      className="font-['DM_Sans'] text-[14px] text-[#6f6f6f] line-clamp-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {post.summary}
                    </p>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-['Roboto_Mono'] text-[11px] px-2.5 py-1 rounded-full border"
                          style={{
                            color: "#4A2E2E",
                            borderColor: "rgba(74, 46, 46, 0.2)",
                            fontFamily: "'Roboto Mono', monospace",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* 移动端：年份分组显示 */}
      <div className="md:hidden flex flex-col gap-8">
        {posts
          .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
          )
          .map((post) => (
            <div
              key={post.id}
              className="group border-b border-[#4A2E2E]/10 pb-6 last:border-0"
            >
              <Link href={`/blog/${post.id}`} className="block">
                <div className="flex flex-col gap-2">
                  <span
                    className="font-['Roboto_Mono'] text-[12px] text-[#929292]"
                    style={{ fontFamily: "'Roboto Mono', monospace" }}
                  >
                    {formatDate(post.date)}
                  </span>
                  <span
                    className="font-['Roboto_Mono'] text-[11px]"
                    style={{ color: "#D55D2E" }}
                  >
                    {post.category}
                  </span>
                  <h3
                    className="font-['DM_Sans'] text-[18px] font-bold text-[#4A2E2E] leading-[1.3] transition-colors duration-200 group-hover:text-[#7D3339]"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {post.title}
                  </h3>
                  <p
                    className="font-['DM_Sans'] text-[14px] text-[#6f6f6f] line-clamp-2"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {post.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-['Roboto_Mono'] text-[11px] px-2.5 py-1 rounded-full border"
                        style={{
                          color: "#4A2E2E",
                          borderColor: "rgba(74, 46, 46, 0.2)",
                          fontFamily: "'Roboto Mono', monospace",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
