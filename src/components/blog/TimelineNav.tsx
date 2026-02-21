"use client";

import { useRef, useEffect, useMemo, useState } from "react";
import { PostMeta, getUniqueMonths, getPostsByCategory } from "@/lib/posts";

interface TimelineNavProps {
  posts: PostMeta[];
  selectedCategory: string;
  onNodeClick: (month: string, postId: string) => void;
}

export default function TimelineNav({
  posts,
  selectedCategory,
  onNodeClick,
}: TimelineNavProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);

  // 根据分类过滤并获取月份
  const filteredMonths = useMemo(() => {
    const filteredPosts =
      selectedCategory === "全部"
        ? posts
        : getPostsByCategory(selectedCategory, posts);
    return getUniqueMonths(filteredPosts);
  }, [posts, selectedCategory]);

  // 分类切换时重置选中状态和时间轴位置
  useEffect(() => {
    setSelectedMonth(null);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = 0;
    }
  }, [selectedCategory]);

  const handleNodeClick = (month: string) => {
    setSelectedMonth(month);

    // 找到该月份的第一篇文章
    const filteredPosts =
      selectedCategory === "全部"
        ? posts
        : getPostsByCategory(selectedCategory, posts);
    const postsInMonth = filteredPosts
      .filter((post) => {
        const d = new Date(post.date);
        const year = d.getFullYear().toString().slice(-2);
        const monthStr = String(d.getMonth() + 1).padStart(2, "0");
        return `${year}.${monthStr}` === month;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (postsInMonth.length > 0) {
      onNodeClick(month, postsInMonth[0].id);
    }
  };

  return (
    <div
      className="w-full h-[120px] overflow-hidden"
      style={{ backgroundColor: "#F8E9D8" }}
    >
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-6 px-6 py-8 overflow-x-auto scroll-smooth hide-scrollbar"
        style={{ scrollBehavior: "smooth" }}
      >
        {filteredMonths.map((month, index) => (
          <TimelineNode
            key={month}
            month={month}
            isSelected={selectedMonth === month}
            isFirst={index === 0}
            onClick={() => handleNodeClick(month)}
          />
        ))}
      </div>
    </div>
  );
}

// 单个月份节点组件
interface TimelineNodeProps {
  month: string;
  isSelected: boolean;
  isFirst: boolean;
  onClick: () => void;
}

function TimelineNode({ month, isSelected, isFirst, onClick }: TimelineNodeProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col items-center gap-0 shrink-0">
      {/* 竖线 */}
      {!isFirst && (
        <div
          className="w-0.5 h-4"
          style={{ backgroundColor: "rgba(125, 51, 57, 0.3)" }}
        />
      )}

      {/* 圆点节点 */}
      <div
        ref={nodeRef}
        onClick={onClick}
        role="button"
        aria-label={`${month} 月份文章`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onClick();
          }
        }}
        className="w-3 h-3 rounded-full cursor-pointer transition-all duration-200"
        style={{
          backgroundColor: isSelected ? "#7D3339" : "#F8E9D8",
          borderWidth: "2px",
          borderColor: "#7D3339",
        }}
      />

      {/* 水平连接线 */}
      <div
        className="absolute w-[calc(100%+24px)] h-px -z-10"
        style={{
          backgroundColor: "rgba(125, 51, 57, 0.3)",
          top: "50%",
        }}
      />

      {/* 月份标签 */}
      <span
        className="font-['Roboto_Mono'] text-[12px] whitespace-nowrap mt-2 transition-all duration-200"
        style={{
          color: isSelected ? "#7D3339" : "#929292",
          fontWeight: isSelected ? 600 : 400,
          fontFamily: "'Roboto Mono', monospace",
        }}
      >
        {month}
      </span>
    </div>
  );
}
