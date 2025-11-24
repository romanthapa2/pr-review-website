// import { Button } from "@mui/material";
// import Image from "next/image";

// export default function Home() {
//   return (
//     <>
//       <div className="flex flex-col items-center justify-center  h-screen  gap-6">
//         <h1 className="font-bold text-6xl">
//           Cut Code Review Time <br />& Bugs in Half. Instantly.
//         </h1>

//         <h4 className="text-xl">
//           Reviews for AI-powered teams who move fast <br /> (but don’t break things)
//         </h4>

//         <Button variant="contained">Get a free trail</Button>

//         <h5 className="text-xl">
//           14-day free trial | No credit card needed | 2-click signup with GitHub/GitLab.
//         </h5>
//       </div>

//       {/* AI Code Reviews */}
//       <div className="h-fit w-full">
//         <h2 className="text-center mb-10 text-4xl">AI Code Reviews</h2>
//         {/* first line */}
//         <div className="flex justify-center gap-6 ">
//           <div className="flex h-1/2 w-1/2 bg-gray-800 p-10 rounded-3xl">
//             <div className="">
//               <h2 className="font-bold text-2xl mb-3">Your reviews. Your way.</h2>
//               <p>
//                 Code reviews that auto-learn from user feedback and have full context across your workflow
//                 through MCP and native integrations.
//               </p>
//             </div>

//             <Image
//               src="/feature_1_lg_d8aec9575e.webp"
//               alt="Code Review Example"
//               width={400}
//               height={100}
//               className="rounded-3xl"
//             />
//           </div>
//           <div className="h-1/2 w-1/4 p-10 bg-gray-800 rounded-3xl">
//             <Image
//               src="/features_fast_f06991c2c8.webp"
//               alt="Code Review Example"
//               width={400}
//               height={300}
//               className="rounded-3xl"
//             />

//             <h2 className="font-bold text-2xl mb-3">Catch fast. Fix fast.</h2>
//             <p>
//               Full codebase-aware reviews and one-click fixes that follow your coding guidelines and integrate
//               seamlessly with coding agents.
//             </p>
//           </div>
//         </div>

//         {/* second line */}
//         <div className="flex justify-center gap-6 mt-5">
//           <div className="h-1/2 w-1/4 p-10 bg-gray-800 rounded-3xl">
//             <h2 className="text-2xl font-bold mb-3">Simple PR summaries.</h2>

//             <p>See the list of changed files and a one-line description.</p>

//             <Image src="/feature_2_lg_a28843d9af.webp" alt="PR Summary Example" width={600} height={400} />
//           </div>

//           <div className="flex h-1/2 w-1/2 bg-gray-800 p-10 gap-6 rounded-3xl ">
//             <Image
//               src="/feature_3_lg_c4c34fb24f.webp"
//               alt="PR Summary Example"
//               width={400}
//               height={350}
//               className="rounded-3xl"
//             />

//             <div className=" w-1/2">
//               <h2 className="text-2xl font-bold mb-3">Review guide for human reviewers.</h2>

//               <p>
//                 Visualize code flow, validate linked issues, find related PRs, add labels, and choose relevant
//                 reviewers.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* third line */}
//         <div className="flex justify-center gap-6 mt-5 ">
//           <div className="flex h-1/2 w-1/2 bg-gray-800 rounded-3xl p-10 gap-5">
//             <div className=" w-1/2">
//               <h2 className="text-2xl font-bold mb-3">Ship faster with agentic Chat!</h2>
//               <p>
//                 Get advice or kick off multi-step tasks with a simple chat. From generating code and unit
//                 tests to creating issues and resolving feedback, our agentic workflows help you ship faster.
//                 The more you interact, the more it learns.
//               </p>
//             </div>

//             <div className="">
//               <Image src="/chat_lg_707692e3ef.webp" alt="Code Review Example" width={400} height={400} />
//             </div>
//           </div>
//           <div className="h-1/2 w-1/4 p-10 bg-gray-800 rounded-3xl">
//             <Image src="/feature_5_lg_1c7222dff1.webp" alt="Code Review Example" width={400} height={200} />

//             <h2 className="text-2xl font-bold mb-3">More signal. Less noise.</h2>
//             <p>
//               Automatically runs popular static analyzers, linters, and security tools combined with Gen-AI's
//               advanced reasoning models. Code graph analysis enhances context for deeper code understanding,
//               delivering best-in-class signal-to-noise ratio.
//             </p>
//           </div>
//         </div>

//         {/* fourth */}

//         <div className=" flex justify-center w-4/5 gap-5 mt-5 p-6 bg-gray-800 mx-auto rounded-3xl">
//           <Image src="/feature_6_lg_b6124adf7b.webp" alt="Code Review Example" width={400} height={400} />

//           <div>
//             <h2 className="font-bold text-4xl mb-3">Ship code. Get automated reports</h2>

//             <p>
//               Autogenerated release notes, daily standup reports, and sprint reviews. <br /> Pull request
//               summaries & sequence diagrams. <br />
//               Linear & Jira issue validation.
//             </p>
//           </div>
//         </div>

//         {/* five */}

//         <div className=" flex justify-center w-4/5 gap-5 mt-5 p-8 bg-gray-800 mx-auto rounded-3xl">
//           <div>
//             <h2 className="font-bold text-4xl mb-3">Vibe check your code.</h2>

//             <p>
//               Free AI code reviews directly in your code editor. Fix bugs and defects introduced by vibe
//               coding, without breaking your flow state. <br />
//               VS Code & all forks such as Cursor, Windsurf
//               <br />
//               Review each staged or unstaged commit in IDE
//               <br />
//               Free AI code reviews (rate limits apply)
//             </p>
//           </div>

//           <Image
//             src="/Vibe_check_your_code_Value_Pillar_0abc1830ca.webp"
//             alt="Code Review Example"
//             width={400}
//             height={400}
//           />
//         </div>

//         {/* six */}
//         <div className="  justify-center w-4/5 gap-5 mt-5 p-8 bg-gray-800 mx-auto rounded-3xl">
//           <h2 className="font-bold text-3xl">How CodeRabbit works.</h2>
//           <div className="flex gap-10 mt-5">
//             <Image
//               src="/saas_2x_xl_bf380897a7.webp"
//               alt="Code Review Example"
//               width={400}
//               height={400}
//               className="rounded-3xl"
//             />

//             <div>
//               <h2 className="font-bold text-2xl mb-4">
//                 Effortless AI code reviews: Line by line improvement in code quality and security
//               </h2>
//               <p>
//                 Benefit from instant feature updates and round-the-clock support, all without the hassle of
//                 managing your own infrastructure. With CodeRabbit SaaS, you're just a few steps away from
//                 elevating your code quality. <br />
//                 Install the CodeRabbit App on your Git platform, including GitHub, GitLab, or Azure DevOps.
//                 <br />
//                 Optionally configure the review tools and task trackers like Jira & Linear.
//                 <br />
//                 Raise your next pull request.
//                 <br />
//                 CodeRabbit posts the review!
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* seven */}
//         <div className=" flex justify-center w-4/5 gap-5 mt-5 bg-gray-800 mx-auto rounded-3xl">
//           <div className="">
//             <h2 className="mt-10 text-5xl font-bold ">Get started today.</h2>

//             <h3 className="mt-3 text-xl mb-8">14-day free trial | No credit card needed</h3>

//             <Button variant="contained" size="large">
//               Get Started
//             </Button>

//             <h3 className="mt-5">2-click signup with GitHub/GitLab</h3>
//           </div>

//           <Image
//             src="/get_started_2x_xl_ad10b0a26a.webp"
//             alt="Code Review Example"
//             width={400}
//             height={400}
//           />
//         </div>
//       </div>
//     </>
//   );
// }


import Hero from "@/components/home/hero";
import FeatureGrid from "@/components/home/FeatureGrid";
import HowItWorks from "@/components/home/HowItWorks";
import GetStarted from "@/components/home/GetStarted";

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeatureGrid />
      <HowItWorks />
      <GetStarted />
    </div>
  );
}
