import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export default function ContactPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#F8E9D8" }}>
      <div className="w-full max-w-[1500px] mx-auto px-6 py-[120px] flex flex-col items-center">
        {/* 标题区域 */}
        <ScrollReveal>
          <h1 className="font-['Crimson_Text'] text-[60px] tracking-[-0.03em] leading-[110%] text-black text-center">
            Get in Touch
          </h1>
          <p className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f] mt-6 text-center">
            Feel free to reach out through any of the following channels.
          </p>
        </ScrollReveal>
        {/* 联系方式卡片区域 */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full max-w-[900px]">

            {/* Email 卡片 */}
          <a
            href="mailto:hello@example.com"
            className="flex flex-col items-center text-center p-10 rounded-[20px] border border-[#e9e9e9] hover:border-[#d55d2e] transition-colors cursor-pointer group"
          >
            <div className="w-[56px] h-[56px] rounded-full bg-[#faf5f0] flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#d55d2e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 6L12 13L2 6" stroke="#d55d2e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-['DM_Sans'] text-[16px] font-bold tracking-[-0.02em] text-black mb-2">
              Email
            </h3>
            <p className="font-['DM_Sans'] text-[14px] leading-[140%] text-[#6f6f6f] group-hover:text-[#d55d2e] transition-colors">
              hello@example.com
            </p>
          </a>
          {/* WeChat 卡片 */}
          <div className="flex flex-col items-center text-center p-10 rounded-[20px] border border-[#e9e9e9]">
            <div className="w-[56px] h-[56px] rounded-full bg-[#faf5f0] flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 3C5.13 3 2 5.69 2 9C2 10.8 2.97 12.41 4.5 13.5L3.5 16L6.4 14.65C7.21 14.88 8.08 15 9 15C12.87 15 16 12.31 16 9C16 5.69 12.87 3 9 3Z" stroke="#d55d2e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 9.5C16 9.33 15.99 9.17 15.97 9C19.28 9.2 22 11.58 22 14.5C22 16.08 21.17 17.49 19.85 18.45L20.65 20.65L18.05 19.45C17.35 19.65 16.6 19.75 15.8 19.75C12.83 19.75 10.36 17.89 9.75 15.4" stroke="#d55d2e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-['DM_Sans'] text-[16px] font-bold tracking-[-0.02em] text-black mb-2">
              WeChat
            </h3>
            <p className="font-['DM_Sans'] text-[14px] leading-[140%] text-[#6f6f6f] mb-4">
              Scan to add me
            </p>
            {/* 微信二维码占位 - 后续替换为真实二维码图片 */}
            <div className="w-[120px] h-[120px] rounded-[12px] bg-[#f5f5f5] border border-[#e9e9e9] flex items-center justify-center">
              <span className="font-['DM_Sans'] text-[12px] text-[#999]">QR Code</span>
            </div>
          </div>
          {/* GitHub 卡片 */}
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center text-center p-10 rounded-[20px] border border-[#e9e9e9] hover:border-[#d55d2e] transition-colors cursor-pointer group"
          >
            <div className="w-[56px] h-[56px] rounded-full bg-[#faf5f0] flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.650001 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.650001 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55C9.611 15.89 9.35726 16.2954 9.19531 16.7399C9.03335 17.1844 8.96681 17.6581 9 18.13V22" stroke="#d55d2e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-['DM_Sans'] text-[16px] font-bold tracking-[-0.02em] text-black mb-2">
              GitHub
            </h3>
            <p className="font-['DM_Sans'] text-[14px] leading-[140%] text-[#6f6f6f] group-hover:text-[#d55d2e] transition-colors">
              @yourusername
            </p>
          </a>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
