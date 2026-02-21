"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="w-full max-w-[1500px] mx-auto h-[846px] overflow-hidden flex-shrink-0 flex flex-col items-center gap-[190px] text-center relative">
      {/* 标题文字 */}
      <motion.div
        className="w-[1201px] h-[280px] flex items-start justify-center flex-shrink-0 pt-[20px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1
          className="font-['Crimson_Text'] text-[160px] font-normal leading-[0.9] tracking-[-0.05em] whitespace-nowrap"
          style={{
            color: "#4a2e2e",
            background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, #4a2e2e 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          A medical student.
        </h1>
      </motion.div>

      {/* heroImage 容器（深红色背景区域） */}
      <motion.div
        className="self-stretch h-[378px] relative rounded-[30px] bg-[#7d3339] flex-shrink-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      >
        {/* iPad 外框 */}
        <motion.div
          className="absolute top-[-221px] left-1/2 -translate-x-1/2 w-[907px] h-[644px] bg-black rounded-[24px] border-x-[2px] border-t-[2px] border-white/50 shadow-[-4px_0_20px_rgba(0,0,0,0.1)] overflow-hidden"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        >
          {/* iPad 内屏幕图片 */}
          <div className="absolute top-[18px] left-[19px] right-[18px] bottom-[19px] rounded-[15px] overflow-hidden">
            <Image
              src="/images/hero.jpg"
              alt="Hero"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}
