import Image from "next/image";

const cards = [
  {
    icon: "/guitarpro.svg",
    title: "医学进行时",
    description:
      "西安交通大学临床医学在读。日语 N2 已过，N1 备考中。在医学院背书的间隙，也在学着写代码、调模型。",
  },
  {
    icon: "/linux.svg",
    title: "AI × 医学",
    description:
      "自学 PyTorch 与深度学习，探索 AI 在临床中的可能性。目前在租来的 4090 上练手，目标是有一天能跑真正的医学数据。",
  },
  {
    icon: "/nextdotjs.svg",
    title: "全栈练手中",
    description:
      "你现在看到的这个网站，就是我用 Next.js 从零搭建的。先设计，再实现——不会就查，查完就写，写完就上线。",
  },
  {
    icon: "/audacity.svg",
    title: "路上的风景",
    description:
      '听 The Beatles，读鲁迅和《资本论》，偶尔翻翻曹雪芹和毛选。"_达_"是一个人在走路的样子——方向大致确定，脚步还没停。',
  },
];

export default function BenefitsSection() {
  return (
    <div id="benefits" className="w-full max-w-[1500px] mx-auto relative flex flex-col items-start pb-[120px] font-['Roboto_Mono'] text-[12px] text-black text-left">
      {/* headlineAndIcons 容器 */}
      <div className="w-full flex flex-col items-start pt-[80px] pb-[60px] gap-[50px]" style={{ borderTop: "0.5px solid #e9e9e9" }}>
        {/* text 区域 */}
        <div className="w-full flex flex-col items-start gap-[50px] pr-[400px]">
          {/* "About me:" 文字 */}
          <div className="w-[575.6px] font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%] text-[#4A2E2E]">
            About me:
          </div>

          {/* "Hi! 我是在路上的达：" 容器 */}
          <div className="w-[799px] h-[56px] font-['Crimson_Text'] text-[40px] tracking-[-0.04em] leading-[105%] text-[#4A2E2E] whitespace-pre-wrap">
            {' H i !  我 是 在 路 上 的 达：'}
          </div>

          {/* 描述文字 */}
          <div className="w-full font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f]">
            西安交通大学临床医学本科生，热爱技术，喜欢折腾。
          </div>
        </div>

        {/* iconsModule 四卡片容器 */}
        <div className="w-full flex flex-wrap items-start content-start pt-[40px] gap-[20px]">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex-1 min-w-[265px] border-t border-[#e9e9e9] flex flex-col items-start pt-[40px] pr-[20px] pb-[40px] gap-[24px]"
            >
              {/* 图标 */}
              <Image
                src={card.icon}
                alt={card.title}
                width={24}
                height={24}
                className="object-contain"
              />

              {/* 文字容器 */}
              <div className="w-full flex flex-col items-start gap-[20px]">
                {/* 卡片标题 */}
                <div className="w-full font-['Crimson_Text'] text-[18px] tracking-[-0.03em] leading-[100%] text-black">
                  {card.title}
                </div>

                {/* 卡片描述 */}
                <div className="w-full font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f]">
                  {card.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* heroImage 底部大图 */}
      <div className="w-full h-[620px] rounded-[30px] overflow-hidden flex-shrink-0 relative">
        <Image
          src="/images/漫步银河.png"
          alt="漫步银河"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
}
