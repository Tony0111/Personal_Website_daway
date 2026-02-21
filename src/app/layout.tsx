import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import FloatingCapsule from "@/components/FloatingCapsule";
import ScrollReveal from "@/components/ScrollReveal";
import Footer from "@/components/Footer";
import "./globals.css";
import "katex/dist/katex.min.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "我的个人网站",
  description: "医学生 / 深度学习爱好者",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${dmSans.variable} antialiased`} style={{ backgroundColor: "#F8E9D8" }}>
        <Navigation />
        <FloatingCapsule />
        <main>{children}</main>
        <ScrollReveal>
          <Footer />
        </ScrollReveal>
      </body>
    </html>
  );
}
