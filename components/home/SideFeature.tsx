import Image from "next/image";
import { FeatureCardProps } from "./FeatureCard";

export default function SideFeature({ title, text, img, reverse = false, wide = false }: FeatureCardProps & { reverse?: boolean; wide?: boolean }) {
  return (
    <div
      className='flex flex-1 bg-gray-800 p-10 rounded-3xl w-4/5 mx-auto gap-6'
    >
      <div className="flex-1">
        <h2 className="font-bold text-2xl mb-3">{title}</h2>
        <p>{text}</p>
      </div>

      <Image src={img} alt={title} width={400} height={400} className="rounded-3xl" />
    </div>
  );
}
