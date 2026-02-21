import Image from "next/image";

const logos = [
  { src: "/pytorch.svg", alt: "PyTorch" },
  { src: "/python.svg", alt: "Python" },
  { src: "/git.svg", alt: "Git" },
  { src: "/nextdotjs.svg", alt: "Next.js" },
  { src: "/jupyter.svg", alt: "Jupyter" },
  { src: "/numpy.svg", alt: "NumPy" },
  { src: "/markdown.svg", alt: "Markdown" },
  { src: "/pandas.svg", alt: "Pandas" },
  { src: "/latex.svg", alt: "LaTeX" },
  { src: "/github.svg", alt: "GitHub" },
];

export default function LogoCloud() {
  return (
    <div className="w-full max-w-[1500px] mx-auto relative flex flex-col items-center py-[50px] gap-[30px] font-['DM_Sans'] text-[15px] text-[#6f6f6f] text-left">
      {/* techStack 标题 */}
      <div className="w-full relative leading-[140%]">Tech Stack:</div>

      {/* logoRow 容器 */}
      <div className="self-stretch flex flex-wrap justify-center content-center gap-x-[40px] gap-y-[20px]">
        {logos.map((logo) => (
          <div
            key={logo.alt}
            className="w-[154px] h-[84px] overflow-hidden flex-shrink-0 flex flex-col items-center justify-center p-5"
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={46}
              height={46}
              className="object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
