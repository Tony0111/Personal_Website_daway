import Link from "next/link";

const cards = [
  {
    number: "01",
    title: "打好基础",
    description: "临床医学课程 + Python 入门 + 日语从零开始。",
  },
  {
    number: "02",
    title: "探索交叉",
    description: "学习 PyTorch，接触 AI × 医学，搭建第一个个人网站。",
  },
  {
    number: "03",
    title: "持续输出",
    description: "把学到的东西写下来——博客、笔记、项目，边学边造。",
  },
];

export default function HowItWorksSection() {
  const textStyle = {
    background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, #4a2e2e 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  return (
    <div id="how-it-works" className="w-full max-w-[1500px] mx-auto flex flex-col border-t border-[#e9e9e9] pt-[80px] pb-[120px] gap-[100px]">
      {/* 顶部栏 */}
      <div className="w-full flex justify-between items-start gap-[20px] pd-4">
        {/* 左侧标题 */}
        <h2 className="font-['Crimson_Text'] text-[60px] tracking-[-0.03em] leading-[1.4]" style={textStyle}>
          Map My Learning
        </h2>

        {/* 右侧按钮 */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-[1000px] px-[32px] py-[12px] text-white font-['DM_Sans'] text-[16px] font-bold tracking-[-0.02em] leading-[140%] transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
          }}
        >
          View Blog
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>

      {/* 卡片区域 */}
      <div className="w-full flex gap-[20px] justify-center text-left">
        {cards.map((card) => (
          <div
            key={card.number}
            className="flex-1 min-w-[240px] border-t border-[#e9e9e9] flex flex-col gap-[60px] pt-[60px] pr-[30px] pb-[20px]"
          >
            {/* 序号 */}
            <div className="font-['DM_Sans'] text-[80px] tracking-[-0.04em] leading-[100%] text-[#929292]">
              {card.number}
            </div>

            {/* 小标题和描述 */}
            <div className="flex flex-col gap-5">
              <div className="font-['Crimson_Text'] text-[18px] tracking-[-0.03em] leading-[100%] text-black">
                {card.title}
              </div>
              <div className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f]">
                {card.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
