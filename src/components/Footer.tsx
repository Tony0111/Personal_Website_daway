"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div className="w-full max-w-[1500px] mx-auto flex flex-col items-start justify-end" style={{ borderTop: "1px solid #e9e9e9", padding: "40px 0px 20px", gap: "80px" }}>
      {/* 导航链接区域 */}
      <div className="w-full h-[40px] flex items-center justify-between">
        <div className="flex items-center gap-[27px]">
          <a
            href="/"
            onClick={(e) => {
              if (window.location.pathname === "/") {
                e.preventDefault();
                window.location.href = "/";
              }
            }}
            className="font-['DM_Sans'] text-[14px] font-bold tracking-[-0.02em] leading-[140%] text-black cursor-pointer"
          >
            Home
          </a>
          <Link href="/portfolio" className="font-['DM_Sans'] text-[14px] font-bold tracking-[-0.02em] leading-[140%] text-black">
            Portfolio
          </Link>
          <Link href="/blog" className="font-['DM_Sans'] text-[14px] font-bold tracking-[-0.02em] leading-[140%] text-black">
            Blog
          </Link>
        </div>
      </div>

      {/* 底部版权区域 */}
      <div className="w-full flex items-end gap-[40px] text-left">
        {/* Logo 图标 */}
        <Image
          src="/images/logo.svg"
          alt="logo"
          width={32}
          height={70}
          className="object-cover"
        />

        {/* 年份 */}
        <div className="flex-1 flex items-center">
          <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%] text-[#485c11]">
            2026
          </span>
        </div>

        {/* All Rights Reserved */}
        <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%] text-[#485c11]">
          All Rights Reserved
        </span>
      </div>
    </div>
  );
}
