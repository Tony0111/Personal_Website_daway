"use client";

import { PostMeta } from "@/lib/posts";

interface TimelineMonthsProps {
  posts: PostMeta[];
  highlightedPostId: string | null;
  onNodeClick: (postId: string) => void;
}

function formatDateLabel(dateStr: string) {
  const date = new Date(dateStr);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${month}.${day}`;
}

function getMonthFromDate(dateStr: string): number {
  return new Date(dateStr).getMonth() + 1;
}

export default function TimelineMonths({
  posts,
  highlightedPostId,
  onNodeClick,
}: TimelineMonthsProps) {
  // 获取年份
  const years = [...new Set(posts.map(p => new Date(p.date).getFullYear()))].sort((a, b) => a - b);

  // 为每篇文章计算其在月份中的位置
  const getPostPosition = (post: PostMeta): { month: number; day: number } => {
    const date = new Date(post.date);
    return {
      month: date.getMonth() + 1,
      day: date.getDate(),
    };
  };

  if (posts.length === 0) return null;

  return (
    <div
      className="relative w-full overflow-x-auto hide-scrollbar"
      style={{
        backgroundColor: "#F8E9D8",
        scrollBehavior: "smooth",
      }}
    >
      {/* 主时间线 - 贯穿全容器 */}
      <div
        className="absolute top-[52px] left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, #FF9D41 20%, #D55D2E 56%, #7D3339 100%)",
        }}
      />

      {/* 年份和月份标签 */}
      <div className="flex min-w-max">
        {years.map((year) => (
          <div key={year} className="flex">
            {/* 年份标签 */}
            <div
              className="flex flex-col items-center justify-end h-8 px-6"
              style={{ minWidth: "180px" }}
            >
              <span
                className="font-['Crimson_Text'] text-base font-bold"
                style={{
                  color: "#7D3339",
                  fontFamily: "'Crimson Text', serif",
                }}
              >
                {year}
              </span>
            </div>

            {/* 12个月的月份标签 */}
            <div className="flex">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                <div
                  key={`${year}-${month}`}
                  className="flex flex-col items-center justify-end h-8"
                  style={{ minWidth: "50px" }}
                >
                  <span
                    className="font-['Roboto_Mono'] text-[10px]"
                    style={{
                      color: "#929292",
                      fontFamily: "'Roboto Mono', monospace",
                    }}
                  >
                    {month}月
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 文章节点容器 */}
      <div className="flex min-w-max pt-6 pb-4">
        {years.map((year) => (
          <div key={year} className="flex">
            {/* 年份占位 */}
            <div style={{ minWidth: "180px" }} />

            {/* 12个月的位置 */}
            <div className="flex">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => {
                // 找出这个月的所有文章
                const monthPosts = posts.filter(
                  p => new Date(p.date).getFullYear() === year && getMonthFromDate(p.date) === month
                );

                return (
                  <div
                    key={`${year}-${month}`}
                    className="flex flex-col items-center gap-1 min-w-[50px]"
                  >
                    {monthPosts.length > 0 ? (
                      monthPosts.map((post) => {
                        const isHighlighted = highlightedPostId === post.id;
                        return (
                          <div key={post.id} className="flex flex-col items-center">
                            {/* 圆点 */}
                            <div
                              onClick={() => onNodeClick(post.id)}
                              role="button"
                              aria-label={post.title}
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  onNodeClick(post.id);
                                }
                              }}
                              className="w-2.5 h-2.5 rounded-full cursor-pointer transition-all duration-200 border"
                              style={{
                                backgroundColor: isHighlighted ? "#7D3339" : "#F8E9D8",
                                borderColor: "#7D3339",
                              }}
                            />
                            {/* 日期 */}
                            <span
                              className="font-['Roboto_Mono'] text-[9px]"
                              style={{
                                color: isHighlighted ? "#7D3339" : "#929292",
                                fontFamily: "'Roboto Mono', monospace",
                              }}
                            >
                              {formatDateLabel(post.date)}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      // 无文章时显示占位点（淡化）
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: "rgba(125, 51, 57, 0.15)",
                          marginTop: "4px",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
