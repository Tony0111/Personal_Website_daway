"use client";

import Link from "next/link";

export default function Navigation() {
  return (
    <div
      className="w-full h-[91px]"
      style={{
        background: "linear-gradient(90deg, #7D3339 19.71%, #D55D2E 55.77%, #FF9D41 100%)",
      }}
    >
      <div className="max-w-[1500px] mx-auto h-full flex items-center justify-between px-3">
        {/* 左侧：Logo */}
        <Link
          href="/"
          className="text-black font-['DM_Sans'] font-light text-[30px] leading-[120%] tracking-[-0.05em] whitespace-pre-wrap"
        >
          _达_
        </Link>

        {/* 右侧：Contact 按钮 */}
        <a
          href="/contact"
          onClick={(e) => {
            if (window.location.pathname === "/contact") {
              e.preventDefault();
              window.location.href = "/contact";
            }
          }}
          className="flex items-center gap-[2px] px-[22px] py-[14px] rounded-[1000px] transition-opacity hover:opacity-90 cursor-pointer"
          style={{
            background: "linear-gradient(90deg, #7D3339 19.71%, #D55D2E 55.77%, #FF9D41 100%)",
          }}
        >
          <span className="font-['DM_Sans'] text-white text-[14px] font-bold leading-[140%] tracking-[-0.02em] text-center">
            Contact
          </span>
          <svg
            width="6"
            height="7"
            viewBox="0 0 6 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.01037 4.9934V1.05184L5.64939 1.09142L0.735155 6.01131L0 5.27615L4.91423 0.361923L4.96513 1.00094H1.0066V0L6 0.0113101V4.9934H5.01037Z"
              fill="white"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
