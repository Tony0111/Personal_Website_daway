import Image from "next/image";

export default function TestimonialSection() {
  const textStyle = {
    background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, #4a2e2e 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  };

  return (
    <div className="w-full max-w-[1500px] mx-auto flex items-start gap-[20px] pb-[120px] h-[789.4px]">
      {/* 左侧图片 */}
      <div className="w-[590px] h-[669px] relative rounded-[30px] overflow-hidden flex-shrink-0">
        <Image
          src="/images/少有人走的路.jpg"
          alt="少有人走的路"
          fill
          className="object-cover"
        />
      </div>

      {/* 右侧引用区域 */}
      <div className="flex-1 self-stretch flex flex-col justify-center pl-[50px] gap-[50px]" style={{ borderTop: "1px solid #e9e9e9" }}>
        {/* 引用文字 */}
        <div className="h-[168px] inline-block">
          <p
            className="font-['Crimson_Text'] text-[40px] tracking-[-0.04em] leading-[105%]"
            style={textStyle}
          >
            我想，希望本是无所谓有，无<br />
            所谓无的。这正如地上的路；其实地上本没有路，走的人多了，也便有了路。
          </p>
        </div>

        {/* 署名区域 */}
        <div className="flex flex-col gap-2 text-left">
          <span
            className="font-['DM_Sans'] text-[15px] leading-[140%]"
            style={textStyle}
          >
            鲁迅
          </span>
          <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%] text-[#6f6f6f]">
            《故乡》
          </span>
        </div>
      </div>
    </div>
  );
}
