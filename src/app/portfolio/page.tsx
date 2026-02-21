import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
  {
    id: 1,
    category: "深度学习",
    title: "医学影像分割项目",
    description:
      "基于 PyTorch 实现 U-Net 模型，用于医学影像的自动分割任务。学习了卷积神经网络的原理，完成了数据预处理、模型训练与评估的完整流程。",
    tags: ["Python", "PyTorch", "U-Net", "医学影像"],
    status: "进行中",
  },
  {
    id: 2,
    category: "Web 开发",
    title: "个人网站",
    description:
      "使用 Next.js + Tailwind CSS 从零搭建的个人网站，包含作品展示、博客和联系方式。实践了响应式设计、组件化开发和部署流程。",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    status: "已完成",
  },
  {
    id: 3,
    category: "学术写作",
    title: "医学文献综述",
    description:
      "使用 LaTeX 撰写关于深度学习在医学影像领域应用的文献综述，整理了近年来的主要研究进展和方法论。",
    tags: ["LaTeX", "文献阅读", "学术写作"],
    status: "已完成",
  },
  {
    id: 4,
    category: "深度学习",
    title: "论文复现练习",
    description:
      "复现经典深度学习论文中的模型架构，包括 ResNet、Vision Transformer 等，加深对模型设计思想的理解。",
    tags: ["Python", "PyTorch", "论文复现"],
    status: "进行中",
  },
];

export default function PortfolioPage() {
  return (
    <div
      className="min-h-screen w-full"
      style={{ backgroundColor: "#F8E9D8" }}
    >
      <ScrollReveal>
      {/* 顶部区域 */}
      <div className="w-full max-w-[1200px] mx-auto px-6 pt-[120px] pb-[60px]">
        {/* 页面标题 */}
        <div className="flex flex-col items-center text-center gap-[24px] mb-[80px]">
          <div
            className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]"
            style={{ color: "#4A2E2E" }}
          >
            Portfolio
          </div>
          <h1 className="font-['Crimson_Text'] text-[48px] tracking-[-0.04em] leading-[105%] text-black">
            我 的 作 品 集
          </h1>
          <p className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f] max-w-[500px]">
            这里记录了我在编程学习和学术探索过程中完成的项目与练习。
          </p>
        </div>
        {/* 项目卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-[20px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
                padding: "2px",
              }}
            >
              <div className="w-full h-full bg-[#F8E9D8] rounded-[18px] p-[40px] flex flex-col gap-[20px]">
                {/* 分类和状态 */}
                <div className="flex items-center justify-between">
                  <span
                    className="font-['Roboto_Mono'] text-[11px] tracking-[-0.01em] leading-[140%]"
                    style={{ color: "#4A2E2E" }}
                  >
                    {project.category}
                  </span>
                  <span
                    className={`font-['Roboto_Mono'] text-[11px] px-3 py-1 rounded-full ${
                      project.status === "已完成"
                        ? "bg-[#4A2E2E]/10 text-[#4A2E2E]"
                        : "bg-[#d55d2e]/10 text-[#d55d2e]"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                {/* 项目标题 */}
                <h2 className="font-['DM_Sans'] text-[22px] font-bold tracking-[-0.04em] leading-[120%] text-black">
                  {project.title}
                </h2>
                {/* 项目描述 */}
                <p className="font-['DM_Sans'] text-[14px] leading-[160%] text-[#6f6f6f]">
                  {project.description}
                </p>
                {/* 技术标签 */}
                <div className="flex flex-wrap gap-[8px] mt-auto pt-[12px]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-['Roboto_Mono'] text-[11px] px-3 py-1.5 rounded-full border border-[#4A2E2E]/20"
                      style={{ color: "#4A2E2E" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </div>
  );
}
