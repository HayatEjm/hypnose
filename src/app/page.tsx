import { BreatheWithUs } from "@/components/decor/BreatheWithUs";
import { Approach } from "@/components/home/Approach";
import { Goals } from "@/components/home/Goals";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Precautions } from "@/components/home/Precautions";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Goals />
      <BreatheWithUs />
      <HowItWorks />
      <Precautions />
    </>
  );
}
