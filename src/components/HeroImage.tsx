import Image from "next/image";

export default function HeroImage() {
  return (
    <div className="w-full flex flex-col items-center pb-10">
      <Image
        src="/images/光柱星空.png"
        alt=""
        width={1200}
        height={664}
        sizes="100vw"
        className="w-full h-auto max-w-[1500px] max-h-[830.36px] rounded-[30px] object-cover overflow-hidden"
      />
    </div>
  );
}
