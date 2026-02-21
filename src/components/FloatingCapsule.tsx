"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "#benefits" },
  { label: "Portfolio", href: "#specs" },
  { label: "Blog", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

const capsuleVariants = {
  nav: {
    width: "auto",
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 20,
    paddingBottom: 20,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
      mass: 0.8,
    },
  },
  home: {
    width: 48,
    paddingLeft: 3,
    paddingRight: 3,
    paddingTop: 15,
    paddingBottom: 15,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
      mass: 0.8,
    },
  },
};

const navContentVariants = {
  initial: { opacity: 0, scale: 0.8, filter: "blur(4px)" },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { type: "spring", stiffness: 300, damping: 25, delay: 0.1 },
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    filter: "blur(4px)",
    transition: { duration: 0.15 },
  },
};

const homeContentVariants = {
  initial: { opacity: 0, scale: 0.5, rotate: -90 },
  animate: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 300, damping: 20, delay: 0.15 },
  },
  exit: {
    opacity: 0,
    scale: 0.5,
    rotate: 90,
    transition: { duration: 0.15 },
  },
};

export default function FloatingCapsule() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <motion.div
      className="fixed top-[15px] left-1/2 z-[100] flex items-center justify-center rounded-[100px] backdrop-blur-[30px] bg-white/40 overflow-hidden"
      style={{ x: "-50%" }}
      variants={capsuleVariants}
      animate={isHome ? "nav" : "home"}
      initial={false}
    >
      <AnimatePresence mode="wait">
        {isHome ? (
          <motion.div
            key="nav"
            className="flex items-center gap-[27px] text-center whitespace-nowrap"
            variants={navContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-['DM_Sans'] font-bold text-[14px] text-black tracking-[-0.02em] leading-[140%] cursor-pointer hover:opacity-70 transition-opacity no-underline"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="home"
            variants={homeContentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Link
              href="/"
              className="flex items-center justify-center w-[48px] h-[20px] no-underline group"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-70 group-hover:opacity-100 transition-opacity"
              >
                <path
                  d="M3 9.5L12 3L21 9.5V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9.5Z"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 22V12H15V22"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
