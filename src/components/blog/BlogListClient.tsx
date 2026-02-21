"use client";

import { useState, useMemo } from "react";
import { PostMeta, groupPostsByYearAndMonth } from "@/lib/posts";
import TimelineMonths from "./TimelineMonths";
import CardList from "./CardList";

type Category = "全部" | "深度学习" | "编程" | "医学" | "语言";

const categories: Category[] = ["全部", "深度学习", "编程", "医学", "语言"];

interface BlogListClientProps {
  posts: PostMeta[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>("全部");
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);

  // 按分类过滤
  const filteredPosts = useMemo(() => {
    return selectedCategory === "全部"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  // 按年份月份分组
  const timelineData = useMemo(() => {
    return groupPostsByYearAndMonth(filteredPosts);
  }, [filteredPosts]);

  // 年份从小到大排列（2024在左，2025在右）
  const years = timelineData.map((t) => t.year).sort((a, b) => a - b);

  // 所有文章扁平化，按时间顺序排列
  const allPosts = useMemo(() => {
    const result: PostMeta[] = [];
    timelineData.forEach((yearData) => {
      // 按日期排序
      const sortedPosts = [...yearData.months].flatMap(m => m.posts).sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      result.push(...sortedPosts);
    });
    return result;
  }, [timelineData]);

  const handleNodeClick = (postId: string) => {
    setHighlightedPostId(postId);

    // 滚动到对应卡片
    setTimeout(() => {
      const card = document.getElementById(`card-${postId}`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);

    // 1.5s 后取消高亮
    setTimeout(() => {
      setHighlightedPostId(null);
    }, 1500);
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    setHighlightedPostId(null);
  };

  return (
    <div className="w-full">
      {/* 月份节点轴（包含年份和月份固定显示） */}
      <TimelineMonths
        posts={allPosts}
        highlightedPostId={highlightedPostId}
        onNodeClick={handleNodeClick}
      />

      {/* 分类筛选栏 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto hide-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full font-['Roboto_Mono'] text-[13px] transition-all duration-200 whitespace-nowrap ${
                selectedCategory === category
                  ? "bg-[#7D3339] text-white"
                  : "bg-transparent text-[#4A2E2E] border border-[#4A2E2E]/20 hover:border-[#4A2E2E]/40"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 卡片列表 */}
      <CardList posts={filteredPosts} highlightedPostId={highlightedPostId} />
    </div>
  );
}
