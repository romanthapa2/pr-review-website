import { Button } from "@mui/material";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center h-screen gap-6 text-center">
      <h1 className="font-bold text-6xl leading-tight">
        Cut Code Review Time <br /> & Bugs in Half. Instantly.
      </h1>

      <h4 className="text-xl">
        Reviews for AI-powered teams who move fast <br /> (but don’t break things)
      </h4>

      <Button variant="contained">Get a free trial</Button>

      <h5 className="text-xl">
        14-day free trial | No credit card needed | 2-click signup with GitHub/GitLab
      </h5>
    </section>
  );
}
