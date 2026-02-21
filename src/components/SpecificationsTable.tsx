const medicalSkills = [
  "临床医学（大二在读）",
  "部分基础医学课程",
  "基本实验技能",
  "医学文献阅读",
  "临床思维训练",
];

const programmingSkills = [
  "Python",
  "PyTorch / Deep Learning",
  "Next.js / React",
  "Latex",
  "Git / GitHub",
];

const languageSkills = ["中文（母语）", "英语", "日语"];

export default function SpecificationsTable() {
  const textStyle = {
    color: "#4A2E2E",
  };

  return (
    <div id="specs" className="w-full max-w-[1500px] mx-auto overflow-hidden flex flex-col pb-[120px] gap-[20px] text-center font-['Roboto_Mono'] text-[12px] text-black">
      {/* 文字区域 */}
      <div className="w-full flex flex-col items-center justify-center py-[80px] px-[240px] gap-[40px]" style={{ borderTop: "1px solid #929292" }}>
        {/* 标签 */}
        <div className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]" style={textStyle}>
          Skills:
        </div>

        {/* 标题 */}
        <div className="font-['Crimson_Text'] text-[40px] tracking-[-0.04em] leading-[105%] text-black">
          我 正 在 学 什 么 ？
        </div>

        {/* 描述 */}
        <div className="font-['DM_Sans'] text-[15px] leading-[140%] text-[#6f6f6f]">
          医学是主线，编程和语言是我给自己加的支线任务。
        </div>
      </div>

      {/* 表格区域 */}
      <div className="w-full flex rounded-[20px] overflow-x-auto">
        {/* 医学列 */}
        <div
          className="flex-1 min-w-[200px] rounded-[20px]"
          style={{
            background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
            padding: "3px",
          }}
        >
          <div className="w-full h-full bg-[#F8E9D8] rounded-[17px]">
            {/* 列头 */}
            <div className="h-[96px] border-b border-[#929292] flex items-center justify-center px-[30px] py-[40px]">
              <span className="font-['DM_Sans'] text-[25.71px] font-medium tracking-[-0.08em] leading-[120%]" style={textStyle}>
                医 学
              </span>
            </div>
            {/* 列内容 */}
            {medicalSkills.map((skill, index) => (
              <div
                key={index}
                className="border-b border-[#e9e9e9] px-[30px] py-[32px]"
                style={index === medicalSkills.length - 1 ? { borderBottom: "none" } : {}}
              >
                <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]" style={textStyle}>
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 编程列 */}
        <div
          className="flex-1 min-w-[200px] rounded-[20px] ml-0"
          style={{
            background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
            padding: "3px",
          }}
        >
          <div className="w-full h-full bg-[#F8E9D8] rounded-[17px]">
            {/* 列头 */}
            <div className="h-[96px] border-b border-[#929292] flex items-center justify-center px-[30px] py-[40px]">
              <span className="font-['DM_Sans'] text-[25.71px] font-medium tracking-[-0.08em] leading-[120%]" style={textStyle}>
                编 程
              </span>
            </div>
            {/* 列内容 */}
            {programmingSkills.map((skill, index) => (
              <div
                key={index}
                className="border-b border-[#e9e9e9] px-[30px] py-[32px]"
                style={index === programmingSkills.length - 1 ? { borderBottom: "none" } : {}}
              >
                <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]" style={textStyle}>
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 语言列 */}
        <div
          className="flex-1 min-w-[200px] rounded-[20px] ml-0"
          style={{
            background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
            padding: "3px",
          }}
        >
          <div className="w-full h-full bg-[#F8E9D8] rounded-[17px]">
            {/* 列头 */}
            <div className="h-[96px] border-b border-[#929292] flex items-center justify-center px-[30px] py-[40px]">
              <span className="font-['DM_Sans'] text-[25.71px] font-medium tracking-[-0.08em] leading-[120%]" style={textStyle}>
                语 言
              </span>
            </div>
            {/* 列内容 */}
            {languageSkills.map((skill, index) => (
              <div
                key={index}
                className="border-b border-[#e9e9e9] px-[30px] py-[32px]"
                style={index === languageSkills.length - 1 ? { borderBottom: "none" } : {}}
              >
                <span className="font-['Roboto_Mono'] text-[12px] tracking-[-0.01em] leading-[140%]" style={textStyle}>
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 查看更多按钮 */}
      <div className="w-full flex justify-center mt-[20px]">
        <a
          href="/portfolio"
          className="inline-flex items-center gap-2 px-15 py-4 rounded-full font-['DM_Sans'] font-bold text-[14px] text-white tracking-[-0.02em] leading-[140%] transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(90deg, #7d3339 19.71%, #d55d2e 55.77%, #ff9d41)",
          }}
        >
          See My Creations
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </div>
  );
}
