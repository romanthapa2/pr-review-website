import { Button } from "@mui/material";
import Image from "next/image";

export default function GetStarted() {
  return (
    <section className="flex justify-center w-4/5 mx-auto mt-10 bg-gray-800  rounded-3xl gap-10">
      <div className="flex flex-col justify-center p-10">
        <h2 className="text-5xl font-bold">Get started today.</h2>
        <h3 className="mt-3 text-xl mb-6">14-day free trial | No credit card needed</h3>

        <Button variant="contained" size="large">
          Get Started
        </Button>

        <h3 className="mt-5">2-click signup with GitHub/GitLab</h3>
      </div>

      <Image
        src="/get_started_2x_xl_ad10b0a26a.webp"
        alt="Get Started"
        width={400}
        height={400}
      />
    </section>
  );
}
