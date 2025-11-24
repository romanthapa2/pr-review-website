import Image from "next/image";

export default function HowItWorks() {
  return (
    <section className="w-4/5 mx-auto mt-10 bg-gray-800 p-10 rounded-3xl">
      <h2 className="text-3xl font-bold">How CodeRabbit works.</h2>

      <div className="flex gap-10 mt-6">
        <Image
          src="/saas_2x_xl_bf380897a7.webp"
          alt="How CodeRabbit works"
          width={400}
          height={400}
          className="rounded-3xl"
        />

        <div>
          <h3 className="text-2xl font-bold mb-5">
            Effortless AI code reviews: Line by line improvement in code quality and security
          </h3>

          <p>
            Install the CodeRabbit app on your Git platform and raise a pull request.  
            CodeRabbit handles the rest with auto reviews and instant updates.
          </p>
        </div>
      </div>
    </section>
  );
}
