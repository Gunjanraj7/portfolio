import { About } from "@/components/home/about";
import { CaseFiles } from "@/components/home/case-files";
import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { HowIWork } from "@/components/home/how-i-work";

export default function Home() {
  return (
    <>
      <Hero />
      <CaseFiles />
      <HowIWork />
      <About />
      <Contact />
    </>
  );
}
