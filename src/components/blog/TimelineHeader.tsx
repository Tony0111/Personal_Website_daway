"use client";

interface TimelineHeaderProps {
  years: number[];
}

export default function TimelineHeader({ years }: TimelineHeaderProps) {
  if (years.length === 0) return null;

  return (
    <div
      className="relative h-20 w-full"
      style={{ backgroundColor: "#F8E9D8" }}
    >
      {/* 主时间线 - 贯穿全容器 */}
      <div
        className="absolute top-10 left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, #FF9D41 20%, #D55D2E 56%, #7D3339 100%)",
        }}
      />

      {/* 年份标签和竖线 */}
      <div className="flex h-full w-full">
        {years.map((year, index) => {
          // 计算每个年份应该占据的宽度
          const width = `${100 / years.length}%`;
          return (
            <div
              key={year}
              className="flex flex-col items-center justify-start pt-2 relative"
              style={{ width }}
            >
              {/* 年份标签 */}
              <span
                className="font-['Crimson_Text'] text-2xl font-bold whitespace-nowrap"
                style={{
                  color: "#7D3339",
                  fontFamily: "'Crimson Text', serif",
                }}
              >
                {year}
              </span>

              {/* 竖线 - 连接到主时间线 */}
              <div
                className="w-0.5 h-6 mt-1"
                style={{ backgroundColor: "rgba(125, 51, 57, 0.4)" }}
              />

              {/* 下方连接到月份轴的连接线 */}
              <div
                className="absolute top-10 w-0.5"
                style={{
                  height: "calc(100% - 40px)",
                  backgroundColor: "rgba(125, 51, 57, 0.15)",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
