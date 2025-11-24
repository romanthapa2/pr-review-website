import Image from "next/image";

export interface FeatureCardProps{
    title:string,
    text:string,
    img:string
}

export default function FeatureCard({ title, text, img }:FeatureCardProps) {
  return (
    <div className="flex-1 max-w-[360px] bg-gray-800 p-10 rounded-3xl">
      <Image src={img} alt={title} width={400} height={300} className="rounded-3xl mb-4" />
      <h2 className="font-bold text-2xl mb-3">{title}</h2>
      <p>{text}</p>
    </div>
  );
}
