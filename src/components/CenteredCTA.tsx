import Image from "next/image";
import Link from "next/link";

export default function CenteredCTA() {
  return (
    <div id="contact" className="w-full max-w-[1500px] mx-auto flex flex-col items-center text-center" style={{ borderTop: "0.5px solid #e9e9e9", padding: "120px 300px", gap: "40px" }}>
      {/* 主标题 */}
      <h2 className="font-['Crimson_Text'] text-[60px] tracking-[-0.03em] leading-[110%] text-black">
        Connect with me
      </h2>

      {/* 副标题 */}
      <p className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f]">
        Don't be a stranger — say hi!
      </p>

      {/* 按钮 */}
      <Link
        href="/contact"
        className="rounded-[1000px] flex items-center justify-center gap-[2px] cursor-pointer"
        style={{
          background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
          padding: "14px 256px",
        }}
      >
        <span className="font-['DM_Sans'] text-[14px] font-bold tracking-[-0.02em] leading-[140%] text-white">
          Learn More
        </span>
        <Image
          src="/images/arrow.svg"
          alt=""
          width={7}
          height={20}
          className="object-contain"
        />
      </Link>
    </div>
  );
}
