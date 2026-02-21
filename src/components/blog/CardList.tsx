"use client";

import { useRef } from "react";
import Link from "next/link";
import { PostMeta } from "@/lib/posts";

interface CardListProps {
  posts: PostMeta[];
  highlightedPostId: string | null;
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

export default function CardList({ posts, highlightedPostId }: CardListProps) {
  const cardRefs = useRef<{ [key: string]: HTMLDivElement }>({});

  // 按时间倒序排列
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedPosts.map((post) => {
        const isHighlighted = highlightedPostId === post.id;

        return (
          <div
            key={post.id}
            ref={(el) => {
              if (el) cardRefs.current[post.id] = el;
            }}
            id={`card-${post.id}`}
            className="transition-all duration-300"
            style={{
              boxShadow: isHighlighted
                ? "0 0 0 2px #7D3339"
                : "0 0 0 0 transparent",
              borderRadius: "16px",
            }}
          >
            <Link href={`/blog/${post.id}`} className="block group">
              {/* 渐变边框容器 */}
              <div
                className="rounded-[16px] overflow-hidden transition-transform duration-300 ease-out hover:-translate-y-1"
                style={{
                  background:
                    "linear-gradient(90deg, #7D3339 20%, #D55D2E 56%, #FF9D41 100%)",
                  padding: "2px",
                }}
              >
                {/* 内部背景 */}
                <div
                  className="bg-[#F8E9D8] rounded-[14px] overflow-hidden"
                  style={{
                    backgroundColor: isHighlighted
                      ? "rgba(125, 51, 57, 0.05)"
                      : "#F8E9D8",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  {/* 封面图区域 */}
                  <div
                    className="relative h-[180px] w-full"
                    style={{
                      background: post.coverImage
                        ? `url(${post.coverImage}) center/cover`
                        : `linear-gradient(90deg, #7D3339 20%, #D55D2E 56%, #FF9D41 100%)`,
                    }}
                  >
                    {/* 底部暗色渐变遮罩 */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-[60px]"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.3), transparent)",
                      }}
                    />
                  </div>

                  {/* 内容区域 */}
                  <div className="p-6 flex flex-col gap-3">
                    {/* 第一行：分类 + 日期 */}
                    <div className="flex justify-between items-center">
                      <span
                        className="font-['Roboto_Mono'] text-[11px]"
                        style={{
                          color: "#D55D2E",
                          fontFamily: "'Roboto Mono', monospace",
                        }}
                      >
                        {post.category}
                      </span>
                      <span
                        className="font-['Roboto_Mono'] text-[12px] text-[#929292]"
                        style={{ fontFamily: "'Roboto Mono', monospace" }}
                      >
                        {formatDate(post.date)}
                      </span>
                    </div>

                    {/* 第二行：标题 */}
                    <h3
                      className="font-['DM_Sans'] text-[18px] font-bold text-[#4A2E2E] leading-[1.3] line-clamp-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {post.title}
                    </h3>

                    {/* 第三行：摘要 */}
                    <p
                      className="font-['DM_Sans'] text-[13px] text-[#6f6f6f] line-clamp-2"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {post.summary}
                    </p>

                    {/* 第四行：标签 */}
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
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
